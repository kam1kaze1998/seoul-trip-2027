(() => {
  'use strict';

  const DATA = window.TRIP_DATA;
  if (!DATA) {
    console.error('TRIP_DATA is missing.');
    return;
  }

  const STORAGE_KEYS = {
    checkedStops: 'seoul2027_checked_stops_v1',
    checkedChecklist: 'seoul2027_checked_checklist_v1'
  };

  // Flatten stop index for fast lookup
  const allStops = [];
  const stopById = new Map();
  const dayById = new Map();

  DATA.days.forEach((day) => {
    dayById.set(day.id, day);
    day.stops.forEach((stop) => {
      const enriched = {
        ...stop,
        dayId: day.id,
        dayLabel: day.label,
        dayShortDate: day.shortDate,
        dayColor: day.color
      };
      allStops.push(enriched);
      stopById.set(stop.id, enriched);
    });
  });

  // App State
  const state = {
    activeDay: 'all',
    selectedStopId: null,
    basemap: 'osm', // 'osm' | 'esri'
    mapSizeMode: 'default', // 'default' | 'map-large' | 'list-focus'
    checkedStops: loadIdSet(STORAGE_KEYS.checkedStops),
    checkedChecklist: loadIdSet(STORAGE_KEYS.checkedChecklist),
    gpsWatchId: null,
    userPos: null, // { lat, lng, accuracy }
    gpsHasCentered: false,
    bigCardTarget: null
  };

  // DOM References
  const el = {
    workspace: document.getElementById('workspace'),
    dayTabs: document.getElementById('day-tabs'),
    listSection: document.getElementById('list-section'),
    listHeader: document.getElementById('list-header'),
    cardsContainer: document.getElementById('cards-container'),
    btnKit: document.getElementById('btn-kit'),
    btnGps: document.getElementById('btn-gps'),
    gpsLabel: document.getElementById('gps-label'),
    btnFit: document.getElementById('btn-fit'),
    btnHotel: document.getElementById('btn-hotel'),
    btnBasemap: document.getElementById('btn-basemap'),
    btnMapSize: document.getElementById('btn-map-size'),
    bigcardDialog: document.getElementById('bigcard-dialog'),
    bigcardTag: document.getElementById('bigcard-tag'),
    bigcardPolite: document.getElementById('bigcard-polite'),
    bigcardHeading: document.getElementById('bigcard-heading'),
    bigcardKoSub: document.getElementById('bigcard-ko-sub'),
    bigcardMeta: document.getElementById('bigcard-meta'),
    bigcardCopyBtn: document.getElementById('bigcard-copy-btn'),
    bigcardNavRow: document.getElementById('bigcard-nav-row'),
    bigcardNaverBtn: document.getElementById('bigcard-naver-btn'),
    bigcardUberBtn: document.getElementById('bigcard-uber-btn'),
    kitDialog: document.getElementById('kit-dialog'),
    kitHotel: document.getElementById('kit-content-hotel'),
    kitChecklist: document.getElementById('kit-content-checklist'),
    kitPhrases: document.getElementById('kit-content-phrases'),
    kitHelp: document.getElementById('kit-content-help'),
    toast: document.getElementById('toast')
  };

  // Leaflet State
  let map = null;
  let osmLayer = null;
  let esriLayer = null;
  let routeGroup = null;
  let markerGroup = null;
  let hotelMarker = null;
  let userMarker = null;
  let userAccuracyCircle = null;
  const stopMarkers = new Map();

  let toastTimer = null;
  let resizeTimer = null;

  // ===========================
  // Utilities
  // ===========================
  function loadIdSet(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveIdSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, duration = 2600) {
    if (!el.toast) return;
    el.toast.textContent = message;
    if (typeof el.toast.showPopover === 'function') {
      try {
        if (el.toast.matches(':popover-open')) el.toast.hidePopover();
        el.toast.showPopover();
      } catch {
        el.toast.classList.add('is-visible');
      }
    } else {
      el.toast.classList.add('is-visible');
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (typeof el.toast.hidePopover === 'function') {
        try {
          if (el.toast.matches(':popover-open')) el.toast.hidePopover();
        } catch {
          // ignore
        }
      }
      el.toast.classList.remove('is-visible');
    }, duration);
  }

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371000;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistance(meters) {
    if (!Number.isFinite(meters)) return '';
    if (meters < 1000) {
      return `距你 ${Math.max(1, Math.round(meters))} m`;
    }
    return `距你 ${(meters / 1000).toFixed(1)} km`;
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch {
      // Fallback below
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('复制失败，请手动长按复制');
    } finally {
      textarea.remove();
    }
  }

  // ===========================
  // Cross-Platform Deep Links
  // ===========================
  function openNaverNav(place) {
    const lat = Number(place.lat);
    const lng = Number(place.lng);
    const mode = place.navMode === 'public' ? 'public' : 'walk';
    const dname = encodeURIComponent(place.koName || place.name);
    const appName = encodeURIComponent(DATA.meta.appName || 'seoul.slowtrip.2027');
    const webFallback = `https://map.naver.com/p/search/${dname}`;

    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS =
      /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isAndroid) {
      const intentUrl = `intent://route/${mode}?dlat=${lat}&dlng=${lng}&dname=${dname}&appname=${appName}#Intent;scheme=nmap;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.nhn.android.nmap;end`;
      window.location.href = intentUrl;
      return;
    }

    if (isIOS) {
      const schemeUrl = `nmap://route/${mode}?dlat=${lat}&dlng=${lng}&dname=${dname}&appname=${appName}`;
      let leftPage = false;
      const onVisibility = () => {
        if (document.hidden) leftPage = true;
      };
      const onPageHide = () => {
        leftPage = true;
      };
      document.addEventListener('visibilitychange', onVisibility, { once: true });
      window.addEventListener('pagehide', onPageHide, { once: true });

      window.location.href = schemeUrl;

      setTimeout(() => {
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('pagehide', onPageHide);
        if (!leftPage && !document.hidden) {
          window.open(webFallback, '_blank', 'noopener,noreferrer');
        }
      }, 1500);
      return;
    }

    window.open(webFallback, '_blank', 'noopener,noreferrer');
  }

  function openUberRide(place) {
    const lat = Number(place.lat);
    const lng = Number(place.lng);
    const nickname = encodeURIComponent(place.enName || place.koName || place.name);
    const addr = encodeURIComponent(place.enAddr || place.koAddr || '');
    const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${lat}&dropoff[longitude]=${lng}&dropoff[nickname]=${nickname}&dropoff[formatted_address]=${addr}`;
    window.open(uberUrl, '_blank', 'noopener,noreferrer');
  }

  // ===========================
  // Map Setup & Rendering
  // ===========================
  function initMap() {
    if (typeof window.L === 'undefined') {
      const mapEl = document.getElementById('map');
      if (mapEl) {
        mapEl.innerHTML = '<div style="padding:24px;text-align:center;color:#4E5560;font-size:14px;">地图引擎加载失败，请检查网络后刷新页面。行程卡片与急救锦囊仍可离线使用。</div>';
      }
      return;
    }

    map = L.map('map', {
      center: [DATA.hotel.lat, DATA.hotel.lng],
      zoom: 13,
      zoomControl: false,
      tapTolerance: 15
    });

    // Place zoom controls at bottomleft so top-left pins stay clear
    L.control.zoom({ position: 'bottomleft' }).addTo(map);

    // Default OSM basemap (No CARTO!)
    osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    });

    // Alternate Esri World Street Map — mandatory maxNativeZoom: 13 to avoid blank Seoul tiles
    esriLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxNativeZoom: 13,
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri'
      }
    );

    osmLayer.addTo(map);

    routeGroup = L.layerGroup().addTo(map);
    markerGroup = L.layerGroup().addTo(map);

    // Permanent Hotel Marker
    const hotelIcon = L.divIcon({
      className: 'custom-pin-wrap',
      html: '<div class="hotel-pin" title="下榻酒店：明洞第一住宿酒店">🏠</div>',
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16]
    });

    hotelMarker = L.marker([DATA.hotel.lat, DATA.hotel.lng], {
      icon: hotelIcon,
      zIndexOffset: 750
    }).addTo(map);

    const popupOptions = {
      minWidth: 232,
      maxWidth: 276,
      autoPanPaddingTopLeft: [16, 18],
      autoPanPaddingBottomRight: [96, 24]
    };

    hotelMarker.bindPopup(buildPopupHtml(DATA.hotel, true), popupOptions);
  }

  function buildPopupHtml(place, isHotel = false) {
    const kicker = isHotel
      ? '🏠 下榻酒店 · 世宗大路66号'
      : `${escapeHtml(place.dayLabel)} · 第 ${place.order} 站 · ${escapeHtml(place.time)}`;
    const idAttr = isHotel ? 'hotel' : escapeHtml(place.id);

    return `
      <div>
        <div class="popup-kicker">${kicker}</div>
        <div class="popup-title">${escapeHtml(place.name)}</div>
        <div class="popup-ko">${escapeHtml(place.koName)}</div>
        <div class="popup-actions">
          <button type="button" class="popup-btn popup-btn-naver" data-popup-action="naver" data-target-id="${idAttr}">Naver</button>
          <button type="button" class="popup-btn popup-btn-uber" data-popup-action="uber" data-target-id="${idAttr}">Uber</button>
          <button type="button" class="popup-btn" data-popup-action="card" data-target-id="${idAttr}">大字卡</button>
        </div>
      </div>
    `;
  }

  function createStopIcon(stop, isActive, isChecked) {
    // Slightly offset D1 hotel check-in pin so it sits cleanly beside the permanent 🏠 hotel marker
    let anchor = [14, 14];
    if (stop.isHotelStop) {
      anchor = [-7, 14];
    } else if (state.activeDay === 'all' && stop.id === 'd5-2') {
      // Offset D5 airport departures beside D1 airport arrivals in Overview mode
      anchor = [-7, 14];
    }

    const classes = [
      'stop-pin',
      isActive ? 'is-active' : '',
      isChecked ? 'is-checked' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return L.divIcon({
      className: 'custom-pin-wrap',
      html: `<div class="${classes}" style="--pin-color:${stop.dayColor}">${stop.order}</div>`,
      iconSize: [28, 28],
      iconAnchor: anchor,
      popupAnchor: [14 - anchor[0], -14]
    });
  }

  function renderMapLayers() {
    if (!map || !routeGroup || !markerGroup) return;

    routeGroup.clearLayers();
    markerGroup.clearLayers();
    stopMarkers.clear();

    const visibleDays = state.activeDay === 'all'
      ? DATA.days
      : DATA.days.filter((d) => d.id === state.activeDay);

    visibleDays.forEach((day) => {
      const latLngs = day.stops.map((s) => [s.lat, s.lng]);
      if (latLngs.length >= 2) {
        L.polyline(latLngs, {
          color: day.color,
          weight: state.activeDay === 'all' ? 3 : 3.5,
          opacity: state.activeDay === 'all' ? 0.78 : 0.9,
          dashArray: '6, 8',
          lineCap: 'round'
        }).addTo(routeGroup);
      }

      day.stops.forEach((rawStop) => {
        const stop = stopById.get(rawStop.id);
        const isActive = state.selectedStopId === stop.id;
        const isChecked = state.checkedStops.has(stop.id);

        const marker = L.marker([stop.lat, stop.lng], {
          icon: createStopIcon(stop, isActive, isChecked),
          zIndexOffset: isActive ? 900 : 300 + stop.order
        }).addTo(markerGroup);

        marker.bindPopup(buildPopupHtml(stop, false), {
          minWidth: 232,
          maxWidth: 276,
          autoPanPaddingTopLeft: [16, 18],
          autoPanPaddingBottomRight: [96, 24]
        });

        marker.on('click', () => {
          selectStop(stop.id, { flyToMap: false, scrollCard: true, openPopup: false });
        });

        stopMarkers.set(stop.id, marker);
      });
    });
  }

  function fitCurrentView(animate = true) {
    if (!map) return;

    // Mandatory: always invalidate size before fitBounds
    map.invalidateSize();

    const coords = [];
    if (state.activeDay === 'all') {
      // Overview: only Seoul urban stops (lng > 126.75) + Hotel so Incheon Airport does not shrink Seoul
      coords.push([DATA.hotel.lat, DATA.hotel.lng]);
      allStops.forEach((stop) => {
        if (stop.lng > DATA.meta.seoulLngThreshold) {
          coords.push([stop.lat, stop.lng]);
        }
      });
    } else {
      const day = dayById.get(state.activeDay);
      if (day) {
        day.stops.forEach((stop) => {
          coords.push([stop.lat, stop.lng]);
        });
      }
    }

    if (coords.length === 0) return;

    const bounds = L.latLngBounds(coords);
    map.fitBounds(bounds, {
      paddingTopLeft: [28, 28],
      paddingBottomRight: [92, 34],
      maxZoom: 15,
      animate
    });
  }

  function updateMarkerIcon(stopId) {
    const marker = stopMarkers.get(stopId);
    const stop = stopById.get(stopId);
    if (!marker || !stop) return;
    const isActive = state.selectedStopId === stopId;
    const isChecked = state.checkedStops.has(stopId);
    marker.setIcon(createStopIcon(stop, isActive, isChecked));
    marker.setZIndexOffset(isActive ? 900 : 300 + stop.order);
  }

  function toggleBasemap() {
    if (!map) return;
    if (state.basemap === 'osm') {
      map.removeLayer(osmLayer);
      esriLayer.addTo(map);
      state.basemap = 'esri';
      el.btnBasemap.classList.add('is-alt');
      showToast('已切换底图：Esri World Street Map');
    } else {
      map.removeLayer(esriLayer);
      osmLayer.addTo(map);
      state.basemap = 'osm';
      el.btnBasemap.classList.remove('is-alt');
      showToast('已切换底图：OpenStreetMap');
    }
  }

  function cycleMobileMapSize() {
    const order = ['default', 'map-large', 'list-focus'];
    const labels = {
      default: '⤢ 大地图',
      'map-large': '▤ 专注列表',
      'list-focus': '⊟ 默认分屏'
    };
    const nextIdx = (order.indexOf(state.mapSizeMode) + 1) % order.length;
    state.mapSizeMode = order[nextIdx];

    el.workspace.classList.remove('mode-map-large', 'mode-list-focus');
    if (state.mapSizeMode === 'map-large') {
      el.workspace.classList.add('mode-map-large');
    } else if (state.mapSizeMode === 'list-focus') {
      el.workspace.classList.add('mode-list-focus');
    }

    el.btnMapSize.textContent = labels[state.mapSizeMode];

    setTimeout(() => {
      fitCurrentView(false);
    }, 260);
  }

  // ===========================
  // List & Header Rendering
  // ===========================
  function renderDayHeader() {
    const visibleStops = getVisibleStops();
    const checkedCount = visibleStops.filter((s) => state.checkedStops.has(s.id)).length;
    const totalCount = visibleStops.length;
    const pct = totalCount ? Math.round((checkedCount / totalCount) * 100) : 0;

    if (state.activeDay === 'all') {
      el.listHeader.innerHTML = `
        <div class="list-header-top" style="--day-color:#171A1F">
          <div>
            <div class="list-day-badge"><span class="list-day-dot"></span>全览 · 5 天完整路线</div>
            <h2 class="list-day-title">${escapeHtml(DATA.meta.summary)}</h2>
            <p class="list-day-sub">${escapeHtml(DATA.meta.dates)} · 默认聚焦首尔市区站点</p>
          </div>
          <div class="progress-pill">已打卡 ${checkedCount}/${totalCount}</div>
        </div>
        <div class="progress-track" style="--day-color:#059669" aria-label="打卡进度 ${pct}%">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      `;
    } else {
      const day = dayById.get(state.activeDay);
      el.listHeader.innerHTML = `
        <div class="list-header-top" style="--day-color:${day.color}">
          <div>
            <div class="list-day-badge"><span class="list-day-dot"></span>${escapeHtml(day.label)} · ${escapeHtml(day.shortDate)}</div>
            <h2 class="list-day-title">${escapeHtml(day.title)}</h2>
          </div>
          <div class="progress-pill">已打卡 ${checkedCount}/${totalCount}</div>
        </div>
        <div class="progress-track" style="--day-color:${day.color}" aria-label="当日打卡进度 ${pct}%">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      `;
    }
  }

  function getVisibleStops() {
    if (state.activeDay === 'all') return allStops;
    return allStops.filter((s) => s.dayId === state.activeDay);
  }

  function buildTransitGuideHtml(stop) {
    const tg = stop.transitGuide;
    if (!tg) return '';

    const chipsHtml = (tg.chips || [])
      .map((chip, idx) => {
        const fg = chip.fg ? `;--line-fg:${chip.fg}` : '';
        const arrow = idx > 0 ? '<span class="line-arrow" aria-hidden="true">→</span>' : '';
        return `${arrow}<span class="line-chip" style="--line-bg:${escapeHtml(chip.color)}${fg}">${escapeHtml(chip.label)}</span>`;
      })
      .join('');

    const stepsHtml = (tg.steps || [])
      .map((step, idx) => {
        const signHtml = step.sign
          ? `<div class="transit-sign">👀 认准牌子：${escapeHtml(step.sign)}</div>`
          : '';
        return `
          <li class="transit-step">
            <span class="transit-step-num">${idx + 1}</span>
            <div class="transit-step-text">
              <div>${escapeHtml(step.text)}</div>
              ${signHtml}
            </div>
          </li>
        `;
      })
      .join('');

    const helperButtons = tg.boardStop
      ? `
        <div class="transit-helper-row">
          <button type="button" class="transit-helper-btn" data-action="walk-board" data-stop-id="${escapeHtml(stop.id)}">🚶 导航到上车站口</button>
          <button type="button" class="transit-helper-btn" data-action="board-card" data-stop-id="${escapeHtml(stop.id)}">🗣️ 上车站问路卡</button>
        </div>
      `
      : '';

    return `
      <details class="transit-guide" data-transit-box>
        <summary class="transit-summary">
          <div class="transit-summary-main">
            <span class="transit-kicker">${escapeHtml(tg.kicker || '🚇 零韩语怎么坐车来这里')}</span>
            <div class="transit-chips">${chipsHtml}</div>
          </div>
          <span class="transit-meta">${escapeHtml(tg.summary)} <span class="transit-chevron" aria-hidden="true">▾</span></span>
        </summary>
        <div class="transit-body">
          <ol class="transit-steps">${stepsHtml}</ol>
          ${helperButtons}
        </div>
      </details>
    `;
  }

  function buildStopCardHtml(stop) {
    const isSelected = state.selectedStopId === stop.id;
    const isChecked = state.checkedStops.has(stop.id);
    const distText = state.userPos
      ? formatDistance(haversineMeters(state.userPos.lat, state.userPos.lng, stop.lat, stop.lng))
      : '';

    let noticeHtml = '';
    if (stop.notice && stop.notice.text) {
      const level = stop.notice.level || 'warn';
      const icon = level === 'danger' ? '🚨' : level === 'info' ? '💡' : '⚠️';
      noticeHtml = `
        <div class="stop-notice stop-notice-${level}">
          <span aria-hidden="true">${icon}</span>
          <span>${escapeHtml(stop.notice.text)}</span>
        </div>
      `;
    }

    const transitHtml = buildTransitGuideHtml(stop);

    const nextHtml = stop.nextTransport
      ? `<div class="stop-next">下一站：${escapeHtml(stop.nextTransport)}</div>`
      : '';

    return `
      <article
        class="stop-card${isSelected ? ' is-selected' : ''}${isChecked ? ' is-checked' : ''}"
        data-stop-id="${escapeHtml(stop.id)}"
        style="--card-accent:${stop.dayColor}"
      >
        <div class="stop-card-top">
          <div class="stop-meta-left">
            <span class="stop-order">${stop.order}</span>
            <span class="stop-time">${escapeHtml(stop.time)}</span>
            ${distText ? `<span class="stop-dist-badge" data-dist-for="${escapeHtml(stop.id)}">${escapeHtml(distText)}</span>` : `<span class="stop-dist-badge" data-dist-for="${escapeHtml(stop.id)}" hidden></span>`}
          </div>
          <button
            type="button"
            class="check-btn${isChecked ? ' is-checked' : ''}"
            data-action="toggle-check"
            data-stop-id="${escapeHtml(stop.id)}"
            aria-pressed="${isChecked ? 'true' : 'false'}"
          >${isChecked ? '✓ 已打卡' : '○ 打卡'}</button>
        </div>

        <h3 class="stop-title">${escapeHtml(stop.name)}</h3>
        <div class="stop-names">
          <span class="stop-ko-name">${escapeHtml(stop.koName)}</span>
          <span> · ${escapeHtml(stop.koAddr)}</span>
        </div>

        <p class="stop-detail">
          <span class="stop-detail-label">${escapeHtml(stop.detailLabel || '做什么')}</span>${escapeHtml(stop.detail)}
        </p>

        ${noticeHtml}
        ${transitHtml}
        ${nextHtml}

        <div class="stop-actions">
          <button type="button" class="action-btn btn-naver" data-action="naver" data-stop-id="${escapeHtml(stop.id)}">🗺️ Naver 导航</button>
          <button type="button" class="action-btn btn-uber" data-action="uber" data-stop-id="${escapeHtml(stop.id)}">🚕 Uber 叫车</button>
          <button type="button" class="action-btn btn-card" data-action="card" data-stop-id="${escapeHtml(stop.id)}">🗣️ 问路大字卡</button>
        </div>
      </article>
    `;
  }

  function renderCards() {
    renderDayHeader();

    if (state.activeDay === 'all') {
      const html = DATA.days
        .map((day) => {
          const cards = day.stops
            .map((s) => buildStopCardHtml(stopById.get(s.id)))
            .join('');
          return `
            <div class="day-group-heading">
              <span class="day-group-pill" style="background:${day.color}">${escapeHtml(day.label)}</span>
              <span class="day-group-title">${escapeHtml(day.shortDate)} · ${escapeHtml(day.title)}</span>
            </div>
            ${cards}
          `;
        })
        .join('');
      el.cardsContainer.innerHTML = html;
    } else {
      const stops = getVisibleStops();
      el.cardsContainer.innerHTML = stops.map(buildStopCardHtml).join('');
    }
  }

  function refreshDistanceBadges() {
    if (!state.userPos) return;
    const badges = el.cardsContainer.querySelectorAll('[data-dist-for]');
    badges.forEach((badge) => {
      const stop = stopById.get(badge.getAttribute('data-dist-for'));
      if (!stop) return;
      const meters = haversineMeters(state.userPos.lat, state.userPos.lng, stop.lat, stop.lng);
      badge.textContent = formatDistance(meters);
      badge.hidden = false;
    });
  }

  // ===========================
  // Selection & Day Switching
  // ===========================
  function setActiveDay(dayId, clickedBtn = null) {
    state.activeDay = dayId;
    state.selectedStopId = null;

    const buttons = el.dayTabs.querySelectorAll('.day-tab');
    let activeBtn = clickedBtn;
    buttons.forEach((btn) => {
      const match = btn.dataset.day === dayId;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
      if (match) {
        activeBtn = btn;
        const color = btn.dataset.color || '#171A1F';
        btn.style.setProperty('--tab-active-bg', color);
      }
    });

    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    renderMapLayers();
    renderCards();
    if (el.listSection) {
      el.listSection.scrollTop = 0;
    }
    fitCurrentView(true);
  }

  function selectStop(stopId, { flyToMap = true, scrollCard = false, openPopup = true } = {}) {
    const prevId = state.selectedStopId;
    state.selectedStopId = stopId;

    if (prevId && prevId !== stopId) {
      updateMarkerIcon(prevId);
      const prevCard = el.cardsContainer.querySelector(`[data-stop-id="${CSS.escape(prevId)}"].stop-card`);
      if (prevCard) prevCard.classList.remove('is-selected');
    }

    updateMarkerIcon(stopId);

    const card = el.cardsContainer.querySelector(`[data-stop-id="${CSS.escape(stopId)}"].stop-card`);
    if (card) {
      card.classList.add('is-selected');
      if (scrollCard) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    const stop = stopById.get(stopId);
    const marker = stopMarkers.get(stopId);
    if (stop && map && flyToMap) {
      const targetZoom = stop.lng <= DATA.meta.seoulLngThreshold ? 14 : Math.max(map.getZoom(), 15);
      const alreadyClose =
        map.getCenter().distanceTo(L.latLng(stop.lat, stop.lng)) < 35 &&
        map.getZoom() >= targetZoom;
      if (alreadyClose) {
        if (marker && openPopup) marker.openPopup();
      } else {
        map.flyTo([stop.lat, stop.lng], targetZoom, { duration: 0.65 });
        if (marker && openPopup) {
          map.once('moveend', () => {
            if (state.selectedStopId === stopId) {
              marker.openPopup();
            }
          });
        }
      }
    } else if (marker && openPopup) {
      marker.openPopup();
    }
  }

  function toggleStopCheck(stopId) {
    if (state.checkedStops.has(stopId)) {
      state.checkedStops.delete(stopId);
    } else {
      state.checkedStops.add(stopId);
      showToast('已打卡 ✓');
    }
    saveIdSet(STORAGE_KEYS.checkedStops, state.checkedStops);

    // Update card & marker in place without losing scroll position
    const isChecked = state.checkedStops.has(stopId);
    const card = el.cardsContainer.querySelector(`[data-stop-id="${CSS.escape(stopId)}"].stop-card`);
    if (card) {
      card.classList.toggle('is-checked', isChecked);
      const btn = card.querySelector('[data-action="toggle-check"]');
      if (btn) {
        btn.classList.toggle('is-checked', isChecked);
        btn.setAttribute('aria-pressed', isChecked ? 'true' : 'false');
        btn.textContent = isChecked ? '✓ 已打卡' : '○ 打卡';
      }
    }
    updateMarkerIcon(stopId);
    renderDayHeader();
  }

  // ===========================
  // Live GPS Tracking
  // ===========================
  function stopGps() {
    if (state.gpsWatchId !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(state.gpsWatchId);
    }
    state.gpsWatchId = null;
    state.gpsHasCentered = false;
    el.btnGps.classList.remove('is-active', 'is-locating');
    el.btnGps.setAttribute('aria-pressed', 'false');
    el.gpsLabel.textContent = '定位我';
  }

  function toggleGps() {
    if (window.location.protocol === 'file:') {
      showToast('当前为本地文件打开，部署到 HTTPS（如 GitHub Pages）后即可启用手机实时定位', 4000);
      return;
    }

    if (!('geolocation' in navigator)) {
      showToast('当前浏览器不支持地理定位');
      return;
    }

    if (state.gpsWatchId !== null) {
      stopGps();
      showToast('已停止实时定位');
      return;
    }

    el.btnGps.classList.add('is-locating');
    el.btnGps.setAttribute('aria-pressed', 'true');
    el.gpsLabel.textContent = '定位中…';

    state.gpsWatchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude: lat, longitude: lng, accuracy } = position.coords;
        state.userPos = { lat, lng, accuracy };

        el.btnGps.classList.remove('is-locating');
        el.btnGps.classList.add('is-active');
        el.gpsLabel.textContent = '定位中';

        if (map) {
          if (!userMarker) {
            const gpsIcon = L.divIcon({
              className: 'custom-pin-wrap',
              html: '<div class="gps-pin"><span class="gps-pin-pulse"></span><span class="gps-pin-core"></span></div>',
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            });
            userMarker = L.marker([lat, lng], {
              icon: gpsIcon,
              zIndexOffset: 1000,
              interactive: false
            }).addTo(map);
          } else {
            userMarker.setLatLng([lat, lng]);
          }

          const clampedAccuracy = Math.min(Math.max(accuracy || 20, 10), 250);
          if (!userAccuracyCircle) {
            userAccuracyCircle = L.circle([lat, lng], {
              radius: clampedAccuracy,
              color: '#2563EB',
              weight: 1.5,
              fillColor: '#3B82F6',
              fillOpacity: 0.14,
              interactive: false
            }).addTo(map);
          } else {
            userAccuracyCircle.setLatLng([lat, lng]);
            userAccuracyCircle.setRadius(clampedAccuracy);
          }

          if (!state.gpsHasCentered) {
            state.gpsHasCentered = true;
            const distToSeoul = haversineMeters(lat, lng, DATA.hotel.lat, DATA.hotel.lng);
            if (distToSeoul < 120000) {
              map.flyTo([lat, lng], Math.max(map.getZoom(), 15), { duration: 0.7 });
              showToast('已定位到你的当前位置');
            } else {
              showToast(`定位成功（距首尔约 ${Math.round(distToSeoul / 1000)} km），卡片距离已更新`, 3200);
            }
          }
        }

        refreshDistanceBadges();
      },
      (err) => {
        stopGps();
        if (err.code === err.PERMISSION_DENIED) {
          showToast('定位权限被拒绝，请在手机浏览器设置中允许位置访问', 3500);
        } else if (err.code === err.TIMEOUT) {
          showToast('定位超时，请移至室外开阔处重试');
        } else {
          showToast('暂时无法获取位置信息');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000
      }
    );
  }

  // ===========================
  // Fullscreen Big Card Modal
  // ===========================
  function openPlaceBigCard(place, tagText, customPolite = null) {
    state.bigCardTarget = { type: 'place', data: place };

    el.bigcardTag.textContent = tagText || '问路大字卡';
    el.bigcardPolite.hidden = false;
    const politeKoEl = el.bigcardPolite.querySelector('.bigcard-polite-ko');
    const politeZhEl = el.bigcardPolite.querySelector('.bigcard-polite-zh');
    if (politeKoEl) politeKoEl.textContent = customPolite ? customPolite.ko : '안녕하세요, 여기로 가주세요.';
    if (politeZhEl) politeZhEl.textContent = customPolite ? customPolite.zh : '你好，请带我去这里。';

    el.bigcardHeading.textContent = place.koName;
    el.bigcardKoSub.textContent = place.koAddr;
    el.bigcardMeta.innerHTML = `
      <strong>${escapeHtml(place.name)}</strong>
      <div>${escapeHtml(place.enName || '')}${place.enAddr ? ` · ${escapeHtml(place.enAddr)}` : ''}</div>
    `;
    el.bigcardCopyBtn.textContent = '📋 复制韩文地址';
    el.bigcardNavRow.hidden = false;

    if (!el.bigcardDialog.open) {
      el.bigcardDialog.showModal();
    }
  }

  function openPhraseBigCard(phrase) {
    state.bigCardTarget = { type: 'phrase', data: phrase };

    el.bigcardTag.textContent = '🗣️ 万能韩语大字卡';
    el.bigcardPolite.hidden = true;
    el.bigcardHeading.textContent = phrase.ko;
    el.bigcardKoSub.textContent = phrase.pron;
    el.bigcardMeta.innerHTML = `<strong>${escapeHtml(phrase.zh)}</strong>`;
    el.bigcardCopyBtn.textContent = '📋 复制这句韩语';
    el.bigcardNavRow.hidden = true;

    if (!el.bigcardDialog.open) {
      el.bigcardDialog.showModal();
    }
  }

  // ===========================
  // 4-Tab Emergency Kit Modal
  // ===========================
  function renderKitContent() {
    const { hotel, kit } = DATA;

    // Tab 1: Hotel & Airport + Policies
    el.kitHotel.innerHTML = `
      <div class="kit-card">
        <div class="kit-card-title">
          <span>🏠 下榻酒店（中英韩三语）</span>
        </div>
        <div class="kit-addr-block">
          <div class="kit-addr-ko">${escapeHtml(hotel.koName)}</div>
          <div>${escapeHtml(hotel.koAddr)}</div>
          <div class="kit-addr-en">${escapeHtml(hotel.enName)} · ${escapeHtml(hotel.enAddr)}</div>
          <div class="kit-addr-en">${escapeHtml(hotel.note)}</div>
        </div>
        <div class="kit-btn-grid">
          <button type="button" class="kit-btn" data-kit-action="copy-hotel-en">📋 复制英文地址</button>
          <button type="button" class="kit-btn kit-btn-primary" data-kit-action="open-hotel-card">🗣️ 酒店大字卡</button>
          <button type="button" class="action-btn btn-naver" data-kit-action="naver-hotel">🗺️ Naver 回酒店</button>
          <button type="button" class="action-btn btn-uber" data-kit-action="uber-hotel">🚕 Uber 回酒店</button>
        </div>
      </div>

      <div class="kit-card">
        <div class="kit-card-title">
          <span>🚌 仁川 T1 往返机场大巴指南</span>
        </div>
        ${kit.airportBuses.map((bus) => `
          <div class="bus-item">
            <div class="bus-head">
              <span class="bus-line">${escapeHtml(bus.line)}</span>
              <span class="bus-badge">${escapeHtml(bus.badge)}</span>
            </div>
            <div class="bus-meta">
              <div><strong>上车站台：</strong>${escapeHtml(bus.platform)} · <strong>票价：</strong>${escapeHtml(bus.fare)}</div>
              <div><strong>酒店附近下车点：</strong>${escapeHtml(bus.stop)}（${escapeHtml(bus.walk)}）</div>
              <div>${escapeHtml(bus.note)}</div>
            </div>
          </div>
        `).join('')}
      </div>

      ${kit.policies.map((pol) => `
        <div class="stop-notice stop-notice-${pol.level}" style="margin-top:0">
          <span aria-hidden="true">${pol.level === 'danger' ? '🚨' : '⚠️'}</span>
          <div>
            <div style="font-weight:800;margin-bottom:2px">${escapeHtml(pol.title)}</div>
            <div>${escapeHtml(pol.body)}</div>
          </div>
        </div>
      `).join('')}
    `;

    // Tab 2: Pre-trip Checklist + Dermatology WhatsApp Template
    renderKitChecklist();

    // Tab 3: Korean Phrases
    el.kitPhrases.innerHTML = `
      <p style="font-size:12.5px;color:#4E5560;margin:0 2px;">点击任意一句即可弹出【全屏高对比大字卡】，直接递给司机或店员看。</p>
      <div class="phrase-list">
        ${kit.phrases.map((p, idx) => `
          <button type="button" class="phrase-btn" data-phrase-index="${idx}">
            <div>
              <div class="phrase-ko">${escapeHtml(p.ko)}</div>
              <div class="phrase-pron">${escapeHtml(p.pron)}</div>
              <div class="phrase-zh">${escapeHtml(p.zh)}</div>
            </div>
            <span class="phrase-expand">大字卡</span>
          </button>
        `).join('')}
      </div>
    `;

    // Tab 4: Help & Etiquette + Zero-Korean Transit Cheat Sheet
    const transitTipsHtml = (kit.transitCheatSheet && kit.transitCheatSheet.length)
      ? `
        <div class="kit-cheat-card">
          <div class="kit-card-title" style="margin-bottom:0;color:#0369A1;">🚇 零韩语坐首尔地铁 / 公交 30 秒速成</div>
          <ol class="kit-cheat-list">
            ${kit.transitCheatSheet.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}
          </ol>
        </div>
      `
      : '';

    el.kitHelp.innerHTML = `
      ${transitTipsHtml}

      <div class="dial-grid">
        ${kit.emergencyNumbers.map((item) => `
          <a href="tel:${escapeHtml(item.number)}" class="dial-card${item.primary ? ' is-primary' : ''}">
            <div>
              <div class="dial-number">${escapeHtml(item.number)}</div>
              <div class="dial-label">${escapeHtml(item.label)}</div>
              <div class="dial-desc">${escapeHtml(item.desc)}</div>
            </div>
            <span class="dial-pill">📞 拨打</span>
          </a>
        `).join('')}
      </div>

      <div class="kit-card" style="padding:12px 14px;">
        <div class="kit-card-title" style="margin-bottom:10px;">🇰🇷 韩国旅行实用规矩与避坑</div>
        <div class="etiquette-list">
          ${kit.etiquette.map((rule) => `
            <div class="etiquette-item">
              <span class="etiquette-icon" aria-hidden="true">${rule.icon}</span>
              <div>
                <div class="etiquette-title">${escapeHtml(rule.title)}</div>
                <div class="etiquette-body">${escapeHtml(rule.body)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderKitChecklist() {
    const {
      checklist,
      bookingTemplateTitle,
      bookingTemplate,
      bookingTemplateBtnLabel
    } = DATA.kit;
    const doneCount = checklist.filter((c) => state.checkedChecklist.has(c.id)).length;

    el.kitChecklist.innerHTML = `
      <div class="kit-card">
        <div class="kit-card-title">
          <span>✅ 出发前必查清单</span>
          <span class="progress-pill">已备齐 ${doneCount}/${checklist.length}</span>
        </div>
        <div class="checklist-list">
          ${checklist.map((item) => {
            const done = state.checkedChecklist.has(item.id);
            return `
              <label class="checklist-item${done ? ' is-done' : ''}">
                <input type="checkbox" data-checklist-id="${escapeHtml(item.id)}" ${done ? 'checked' : ''}>
                <span>${escapeHtml(item.text)}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="kit-card">
        <div class="kit-card-title">
          <span>💬 ${escapeHtml(bookingTemplateTitle)}</span>
        </div>
        <div class="template-box">${escapeHtml(bookingTemplate)}</div>
        <button type="button" class="kit-btn kit-btn-primary" style="width:100%;margin-top:10px;" data-kit-action="copy-booking-template">${escapeHtml(bookingTemplateBtnLabel || '📋 一键复制英文预约模板')}</button>
      </div>
    `;
  }

  function initKitTabs() {
    const tablist = el.kitDialog.querySelector('[role="tablist"]');
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = Array.from(el.kitDialog.querySelectorAll('[role="tabpanel"]'));

    function activateTab(selectedTab, focusTab = false) {
      tabs.forEach((tab) => {
        const isSelected = tab === selectedTab;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.tabIndex = isSelected ? 0 : -1;
      });

      const targetPanelId = selectedTab.dataset.panel;
      panels.forEach((panel) => {
        const isMatch = panel.id === targetPanelId;
        if (isMatch) {
          panel.hidden = false;
          panel.tabIndex = 0;
        } else {
          panel.setAttribute('hidden', 'until-found');
          panel.removeAttribute('tabindex');
        }
      });

      selectedTab.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      if (focusTab) selectedTab.focus();
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateTab(tab, false));
    });

    // Keyboard navigation (Left/Right/Home/End)
    tablist.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;

      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;

      e.preventDefault();
      activateTab(tabs[nextIdx], true);
    });

    // Sync tab selection when find-in-page matches hidden="until-found" panel
    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const tab = tabs.find((t) => t.dataset.panel === panel.id);
        if (tab) activateTab(tab, false);
      });
    });
  }

  // Fallback light-dismiss for Safari / browsers without native <dialog closedby="any">
  function setupDialogLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    });
  }

  // ===========================
  // Event Wiring
  // ===========================
  function bindEvents() {
    // Day tabs
    el.dayTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.day-tab');
      if (!btn) return;
      setActiveDay(btn.dataset.day, btn);
    });

    // Header actions
    el.btnKit.addEventListener('click', () => {
      if (!el.kitDialog.open) {
        el.kitDialog.showModal();
      }
    });

    el.btnGps.addEventListener('click', toggleGps);

    // Floating map controls
    el.btnFit.addEventListener('click', () => fitCurrentView(true));

    el.btnHotel.addEventListener('click', () => {
      if (!map) return;
      const hotelLatLng = L.latLng(DATA.hotel.lat, DATA.hotel.lng);
      const alreadyClose =
        map.getCenter().distanceTo(hotelLatLng) < 35 && map.getZoom() >= 16;
      if (alreadyClose) {
        if (hotelMarker) hotelMarker.openPopup();
      } else {
        map.flyTo(hotelLatLng, 16, { duration: 0.7 });
        if (hotelMarker) {
          map.once('moveend', () => hotelMarker.openPopup());
        }
      }
    });

    el.btnBasemap.addEventListener('click', toggleBasemap);
    el.btnMapSize.addEventListener('click', cycleMobileMapSize);

    // Cards list click delegation
    el.cardsContainer.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const action = actionBtn.dataset.action;
        const stopId = actionBtn.dataset.stopId;
        const stop = stopById.get(stopId);
        if (!stop) return;

        if (action === 'toggle-check') {
          toggleStopCheck(stopId);
        } else if (action === 'naver') {
          openNaverNav(stop);
        } else if (action === 'uber') {
          openUberRide(stop);
        } else if (action === 'card') {
          openPlaceBigCard(stop, `${stop.dayLabel} · 第 ${stop.order} 站`);
        } else if (action === 'walk-board') {
          if (stop.transitGuide && stop.transitGuide.boardStop) {
            openNaverNav({ ...stop.transitGuide.boardStop, navMode: 'walk' });
          }
        } else if (action === 'board-card') {
          if (stop.transitGuide && stop.transitGuide.boardStop) {
            openPlaceBigCard(
              { ...stop.transitGuide.boardStop, navMode: 'walk' },
              `🚇 寻找上车站口 · ${stop.dayLabel}`,
              { ko: '실례합니다, 이 역/정류장이 어디예요?', zh: '打扰一下，请问这个地铁站/公交站在哪里？' }
            );
          }
        }
        return;
      }

      // Do not trigger map flyTo when user toggles or reads the expandable transit stepper
      if (e.target.closest('[data-transit-box]')) {
        return;
      }

      const card = e.target.closest('.stop-card');
      if (card) {
        selectStop(card.dataset.stopId, { flyToMap: true, scrollCard: false, openPopup: true });
      }
    });

    // Leaflet popup quick-action delegation
    document.getElementById('map').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-popup-action]');
      if (!btn) return;
      e.stopPropagation();
      const action = btn.dataset.popupAction;
      const targetId = btn.dataset.targetId;
      const place = targetId === 'hotel' ? DATA.hotel : stopById.get(targetId);
      if (!place) return;

      if (action === 'naver') openNaverNav(place);
      else if (action === 'uber') openUberRide(place);
      else if (action === 'card') {
        const tag = targetId === 'hotel' ? '🏠 酒店问路大字卡' : `${place.dayLabel} · 第 ${place.order} 站`;
        openPlaceBigCard(place, tag);
      }
    });

    // Close dialog buttons
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById(btn.dataset.closeDialog);
        if (dlg && dlg.open) dlg.close();
      });
    });

    // Big card modal actions
    el.bigcardCopyBtn.addEventListener('click', () => {
      if (!state.bigCardTarget) return;
      if (state.bigCardTarget.type === 'place') {
        const { koName, koAddr } = state.bigCardTarget.data;
        copyText(`${koName}\n${koAddr}`, '已复制韩文地名与地址');
      } else {
        copyText(state.bigCardTarget.data.ko, '已复制这句韩语');
      }
    });

    el.bigcardNaverBtn.addEventListener('click', () => {
      if (state.bigCardTarget && state.bigCardTarget.type === 'place') {
        openNaverNav(state.bigCardTarget.data);
      }
    });

    el.bigcardUberBtn.addEventListener('click', () => {
      if (state.bigCardTarget && state.bigCardTarget.type === 'place') {
        openUberRide(state.bigCardTarget.data);
      }
    });

    // Kit modal actions delegation
    el.kitDialog.addEventListener('click', (e) => {
      const phraseBtn = e.target.closest('[data-phrase-index]');
      if (phraseBtn) {
        const phrase = DATA.kit.phrases[Number(phraseBtn.dataset.phraseIndex)];
        if (phrase) {
          openPhraseBigCard(phrase);
        }
        return;
      }

      const kitActionBtn = e.target.closest('[data-kit-action]');
      if (!kitActionBtn) return;
      const action = kitActionBtn.dataset.kitAction;

      if (action === 'copy-hotel-en') {
        copyText(`${DATA.hotel.enName}, ${DATA.hotel.enAddr}`, '已复制酒店英文地址');
      } else if (action === 'open-hotel-card') {
        openPlaceBigCard(DATA.hotel, '🏠 下榻酒店问路大字卡');
      } else if (action === 'naver-hotel') {
        openNaverNav(DATA.hotel);
      } else if (action === 'uber-hotel') {
        openUberRide(DATA.hotel);
      } else if (action === 'copy-booking-template') {
        copyText(DATA.kit.bookingTemplate, '已复制英文预约模板');
      }
    });

    el.kitDialog.addEventListener('change', (e) => {
      const checkbox = e.target.closest('input[data-checklist-id]');
      if (!checkbox) return;
      const id = checkbox.dataset.checklistId;
      if (checkbox.checked) state.checkedChecklist.add(id);
      else state.checkedChecklist.delete(id);
      saveIdSet(STORAGE_KEYS.checkedChecklist, state.checkedChecklist);
      renderKitChecklist();
    });

    // Debounced window resize: invalidateSize + refit
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!map) return;
        fitCurrentView(false);
      }, 180);
    });
  }

  // ===========================
  // PWA Service Worker Registration
  // ===========================
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Silently ignore SW registration issues on unsupported local setups
        });
      });
    }
  }

  // ===========================
  // Boot
  // ===========================
  function init() {
    initMap();
    renderKitContent();
    initKitTabs();
    setupDialogLightDismissFallback();
    bindEvents();

    // Initial render in Overview mode
    renderMapLayers();
    renderCards();
    requestAnimationFrame(() => {
      fitCurrentView(false);
    });

    registerServiceWorker();
  }

  init();
})();
