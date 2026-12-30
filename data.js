window.TRIP_DATA = {
  meta: {
    title: '首尔慢游 2027',
    fullTitle: '首尔慢游 2027 · 专属地图导航攻略',
    subtitle: '1/1–1/5 · 世宗大路66号',
    dates: '2027.01.01 (周五) – 2027.01.05 (周二)',
    summary: '仁川 T1 往返 · 情侣 2 人慢游 · 不赶路零回头路',
    seoulLngThreshold: 126.75,
    appName: 'seoul.slowtrip.2027'
  },

  hotel: {
    id: 'hotel-firststay',
    name: '明洞第一住宿酒店（世宗大路66号）',
    shortName: '明洞第一住宿酒店',
    enName: 'Hotel Firststay Myeongdong',
    koName: '호텔 퍼스트스테이 명동',
    koAddr: '서울특별시 중구 세종대로 66',
    enAddr: '66, Sejong-daero, Jung-gu, Seoul',
    lat: 37.56205,
    lng: 126.97670,
    navMode: 'walk',
    note: '距市厅站 1/2 号线 7 号口步行 3–4 分钟，楼下即北仓洞美食街，向北走 8 分钟到清溪广场。'
  },

  days: [
    {
      id: 'd1',
      label: 'D1 1/1',
      shortDate: '1/1 周五 · 元旦',
      title: 'T1 丝滑落地 · 北仓洞晚餐 · 清溪川灯笼节',
      color: '#6366F1',
      stops: [
        {
          id: 'd1-1',
          order: 1,
          time: '17:15–18:30',
          name: '仁川国际机场 T1 到达层',
          enName: 'Incheon International Airport Terminal 1',
          koName: '인천국제공항 제1여객터미널',
          koAddr: '인천광역시 중구 공항로 272',
          enAddr: '272, Gonghang-ro, Jung-gu, Incheon',
          lat: 37.45876,
          lng: 126.44196,
          navMode: 'public',
          category: '机场落地',
          detailLabel: '做什么',
          detail: '飞机上黑笔手填纸质入境卡；到达厅先换 ₩100,000 现金，便利店买 2 张 T-money 并各充 ₩35,000（覆盖 5 天地铁公交+返程大巴）；橙色柜台选最早发往 City Hall / Fraser Place Namdaemun 的大巴（6005 / 6701 / 6015）。',
          notice: {
            level: 'warn',
            text: '6005 在 5 号门外 5B（Fraser Place Namdaemun 下走 1–2 分钟最近）；6701 在 3B/4A（广场酒店下走 5 分钟，班次稳）；6015 在 5B（南大门市场下走 5 分钟）。'
          },
          nextTransport: '🚌 优先机场大巴约 75–85 分钟（₩17,000–18,000/人，比 Uber 省一半以上）'
        },
        {
          id: 'd1-2',
          order: 2,
          time: '19:30–20:00',
          name: '酒店办理入住（世宗大路66号）',
          enName: 'Hotel Firststay Myeongdong',
          koName: '호텔 퍼스트스테이 명동 (세종대로 66)',
          koAddr: '서울특별시 중구 세종대로 66',
          enAddr: '66, Sejong-daero, Jung-gu, Seoul',
          lat: 37.56205,
          lng: 126.97670,
          navMode: 'walk',
          isHotelStop: true,
          category: '酒店入住',
          detailLabel: '做什么',
          detail: '凭护照原件办理入住，放好行李并换上防风保暖外套与帽子手套。',
          transitGuide: {
            kicker: '🚌 零韩语从仁川 T1 坐大巴到酒店',
            summary: '75–85分 · ₩17,000',
            chips: [
              { label: '6005 (5B口)', color: '#EA580C' },
              { label: '6701 (3B/4A)', color: '#0284C7' }
            ],
            steps: [
              {
                text: '仁川 T1 到达层找橙色【Bus Ticketing / 리무진】柜台或自助机（右上角可切中文），买 6005（首选，下车最近）或 6701 路车票。'
              },
              {
                text: '按票面走出到达门，找室外站台大柱子上的数字排队，把大行李交给司机放车底（收好行李牌）。',
                sign: '6005/6015 → 5号门外 5B  |  6701 → 3B / 4A'
              },
              {
                text: '车内有中/英文报站：6005 在 Fraser Place Namdaemun 下车走 1–2 分钟；6701 在 The Plaza Hotel（广场酒店）下车走 5 分钟即达！',
                sign: '下车站：Fraser Place Namdaemun / 더플라자호텔'
              }
            ]
          },
          nextTransport: '🚶 下楼步行 2 分钟即达北仓洞美食街'
        },
        {
          id: 'd1-3',
          order: 3,
          time: '20:00–20:55',
          name: '北仓洞美食街（或明洞）热乎晚餐',
          enName: 'Bukchang-dong Food Street',
          koName: '북창동 먹자골목',
          koAddr: '서울특별시 중구 북창동',
          enAddr: 'Bukchang-dong, Jung-gu, Seoul',
          lat: 37.56230,
          lng: 126.97780,
          navMode: 'walk',
          category: '热乎晚餐',
          detailLabel: '推荐美食',
          detail: '北仓洞嫩豆腐海鲜锅、高丽参鸡汤，或步行 7 分钟吃明洞饺子。',
          notice: {
            level: 'info',
            text: '餐具与纸巾通常在桌侧抽屉里，需要服务按桌边呼叫铃，韩国无需给小费。'
          },
          nextTransport: '🚶 沿世宗大路向北走 8 分钟'
        },
        {
          id: 'd1-4',
          order: 4,
          time: '21:00–21:45',
          name: '清溪川 · 首尔灯笼节夜景散步',
          enName: 'Cheonggye Plaza (Seoul Lantern Festival)',
          koName: '청계광장 (서울빛초롱축제)',
          koAddr: '서울특별시 종로구 서린동 14-1',
          enAddr: '14-1, Seorin-dong, Jongno-gu, Seoul',
          lat: 37.56922,
          lng: 126.97948,
          navMode: 'walk',
          category: '元旦夜景',
          detailLabel: '做什么',
          detail: '清溪广场至三一桥段看免费花灯（1 月每晚 18:00–23:00 亮灯），散步约 30 分钟后步行 8 分钟回酒店早睡养精蓄锐。',
          nextTransport: '🚶 步行 8 分钟回酒店休息'
        }
      ]
    },

    {
      id: 'd2',
      label: 'D2 1/2',
      shortDate: '1/2 周六',
      title: '景福宫韩服大片 · 北村慢逛 · 实弹射击 · 南山日落烤肉',
      color: '#D94854',
      stops: [
        {
          id: 'd2-1',
          order: 1,
          time: '09:15–10:00',
          name: '景福宫站 4 号口 · 女朋友韩服租借 & 编发造型',
          enName: 'Gyeongbokgung Station Exit 4 (Hanbok Rental Street)',
          koName: '경복궁역 4번출구 (한복대여 거리)',
          koAddr: '서울특별시 종로구 사직로 130 (경복궁역 4번출구)',
          enAddr: '130, Sajik-ro, Jongno-gu, Seoul',
          lat: 37.57577,
          lng: 126.97359,
          navMode: 'public',
          category: '韩服造型',
          detailLabel: '做什么',
          detail: '08:50 从酒店出发乘地铁零迷路直达景福宫站 4 号口；周六 09:15 第一批进店（如西花韩服 / 宫女狐等）新款最全、编发发饰零排队。推荐选【2 小时套餐】刚好拍完不挨冻，穿韩服入宫免门票（男朋友不穿则购票 ₩3,000，同穿情侣款可双双免票），羽绒服大衣免费寄存店内。',
          notice: {
            level: 'warn',
            text: '冬日保暖秘诀：里面穿浅色低领发热内衣 + 厚打底裤/光腿神器 + 贴暖宝宝，店里务必加租【毛绒小马甲/毛领披肩】，绝美出片又防风！部分店铺押证需带【护照原件】。'
          },
          transitGuide: {
            kicker: '🚇 零韩语从酒店坐地铁来这里（不认韩字也能走）',
            summary: '18分 · ₩1,400',
            chips: [
              { label: '2号线 201→203', color: '#00A84D' },
              { label: '3号线 330→327', color: '#EF7C1C' }
            ],
            boardStop: {
              name: '市厅站 7 号口（地铁 2 号线入口）',
              enName: 'City Hall Station Exit 7 (Line 2)',
              koName: '시청역 7번출구 (2호선)',
              koAddr: '서울특별시 중구 서소문로 지하 127 (시청역 7번출구)',
              enAddr: 'City Hall Station Exit 7, Jung-gu, Seoul',
              lat: 37.56350,
              lng: 126.97740
            },
            steps: [
              {
                text: '酒店步行 3 分钟进【市厅站 7 号口 (201 City Hall)】，刷 T-money 找绿色圆圈 2 号线。'
              },
              {
                text: '坐 2 站（201 → 202 → 203），车门上方大屏变成【203 乙支路三街 (Euljiro 3-ga)】下车。',
                sign: '站台方向：을지로입구 / 을지로3가 (Euljiro 1-ga 方向，站号增大)'
              },
              {
                text: '站内跟着橙色圆圈 3 号线指示换乘，坐 3 站（330 → 329 → 328 → 327）。',
                sign: '站台方向：종로3가 / 경복궁 (Gyeongbokgung 方向，站号减小)'
              },
              {
                text: '听中文报站或看屏幕到【327 景福宫 (Gyeongbokgung)】下车，走【4 号出口 (Exit 4)】上来即是韩服街！（如不想换乘也可点 Naver 导航坐 7016 / 1711 绿巴向北 3 站直达）'
              }
            ]
          },
          nextTransport: '🚶 穿戴美美的步行 3 分钟直达光化门 & 景福宫'
        },
        {
          id: 'd2-2',
          order: 2,
          time: '10:00–11:55',
          name: '光化门换岗 & 景福宫韩服大片拍摄（含换回常服）',
          enName: 'Gwanghwamun & Gyeongbokgung Palace',
          koName: '광화문 · 경복궁',
          koAddr: '서울특별시 종로구 사직로 161',
          enAddr: '161, Sajik-ro, Jongno-gu, Seoul',
          lat: 37.57988,
          lng: 126.97680,
          navMode: 'walk',
          category: '韩服旅拍',
          detailLabel: '拍照机位',
          detail: '10:00 先看 10 分钟光化门免费守门将换岗；10:15 进宫给女朋友拍大片：推荐【勤政殿回廊（对称纵深）→ 庆会楼（湖景倒影）→ 慈庆殿花墙 / 交泰殿（暖色砖墙超衬韩服）→ 香远亭】；约 11:40 出宫步行 3 分钟回店换回羽绒服，轻装去吃热午饭！',
          nextTransport: '🚶 换回常服后步行 10 分钟到安国（或乘 171 / 272 路公交 2 站 ₩1,400）'
        },
        {
          id: 'd2-3',
          order: 3,
          time: '12:05–13:35',
          name: '安国 / 三清洞暖胃午餐与韩屋咖啡',
          enName: 'Anguk & Samcheong-dong',
          koName: '안국역 · 삼청동',
          koAddr: '서울특별시 종로구 율곡로 53',
          enAddr: '53, Yulgok-ro, Jongno-gu, Seoul',
          lat: 37.57644,
          lng: 126.98543,
          navMode: 'walk',
          category: '午餐咖啡',
          detailLabel: '推荐美食',
          detail: '拍完韩服立刻喝滚烫参鸡汤回血！推荐北村百年土种参鸡汤、安国韩定食 / 刀削面，再从容去 Cafe Onion 安国店或 Artist Bakery 盐面包（可提前用 CatchTable 排号），在室内暖呼呼坐着歇脚。',
          nextTransport: '🚶 步行 6–8 分钟进入北村'
        },
        {
          id: 'd2-4',
          order: 4,
          time: '13:40–15:00',
          name: '北村韩屋村 & 三清洞街区慢逛',
          enName: 'Bukchon Hanok Village & Samcheong-dong',
          koName: '북촌한옥마을 · 삼청동',
          koAddr: '서울특별시 종로구 계동길 37',
          enAddr: '37, Gyedong-gil, Jongno-gu, Seoul',
          lat: 37.58239,
          lng: 126.98587,
          navMode: 'walk',
          category: '韩屋漫步',
          detailLabel: '做什么',
          detail: '打卡北村路 11 街韩屋与南山塔同框机位，随后顺三清洞下坡悠闲逛韩屋小店、独立香氛或传统茶屋，全程顺路不走回头路。',
          notice: {
            level: 'danger',
            text: '核心住宅红区仅限 10:00–17:00 游览，超时可罚 ₩100,000，切记轻声细语勿扰居民！'
          },
          nextTransport: '🚇 从安国站 (328) 乘橙色 3 号线转蓝色 4 号线到明洞站 (424)（展开下一站看保姆指引）'
        },
        {
          id: 'd2-5',
          order: 5,
          time: '15:15–16:00',
          name: '明洞实弹射击场（室内热身 · 免赶末班）',
          enName: 'Myeongdong Live Shooting Range',
          koName: '명동실탄사격장',
          koAddr: '서울특별시 중구 명동8가길 27 선샤인빌딩 3층',
          enAddr: '3F Sunshine Bldg, 27, Myeongdong 8ga-gil, Jung-gu, Seoul',
          lat: 37.55998,
          lng: 126.98583,
          navMode: 'public',
          category: '特色体验',
          detailLabel: '做什么',
          detail: '安排在上南山之前：在明洞站 9/10 号口旁室内暖气里从容体验约 40 分钟真枪实弹，告别南山下山赶 18:45 末班入场的焦虑；若不想玩，也可灵活在明洞咖啡馆 / 乐天百货吹暖气歇脚 45 分钟再上山。',
          notice: {
            level: 'danger',
            text: '两人必带【护照原件】！营业时间约 11:00–19:30，午后入场人更少更从容。'
          },
          transitGuide: {
            kicker: '🚇 零韩语从北村/安国坐地铁来这里',
            summary: '15分 · ₩1,400',
            chips: [
              { label: '3号线 328→331', color: '#EF7C1C' },
              { label: '4号线 423→424', color: '#00A5DE' }
            ],
            boardStop: {
              name: '安国站（地铁 3 号线入口）',
              enName: 'Anguk Station (Line 3)',
              koName: '안국역 (3호선)',
              koAddr: '서울특별시 종로구 율곡로 지하 62 (안국역)',
              enAddr: 'Anguk Station, Jongno-gu, Seoul',
              lat: 37.57644,
              lng: 126.98543
            },
            steps: [
              {
                text: '点下方导航步行至【安国站 (328 Anguk)】，进橙色圆圈 3 号线。'
              },
              {
                text: '坐 3 站（328 → 329 → 330 → 331），屏幕到【331 忠武路 (Chungmuro)】下车。',
                sign: '站台方向：종로3가 / 충무로 (Chungmuro 方向，站号增大)'
              },
              {
                text: '站内跟天蓝色圆圈 4 号线换乘，仅坐 1 站（423 → 424）到【424 明洞 (Myeong-dong)】下车。',
                sign: '站台方向：명동 / 서울역 (Myeong-dong / Seoul Sta. 方向)'
              },
              {
                text: '走【9 号或 10 号出口 (Exit 9/10)】步行 3 分钟即达 Sunshine 大厦 3 楼！'
              }
            ]
          },
          nextTransport: '🚶 走 4 分钟至南山艺场巴士站搭 01A 绿巴直达山顶（展开下一站看精确上车点）'
        },
        {
          id: 'd2-6',
          order: 6,
          time: '16:15–17:50',
          name: '南山首尔塔（日落 + 万家灯火）',
          enName: 'N Seoul Tower',
          koName: 'N서울타워 (남산타워)',
          koAddr: '서울특별시 용산구 남산공원길 105',
          enAddr: '105, Namsangongwon-gil, Yongsan-gu, Seoul',
          lat: 37.55122,
          lng: 126.98828,
          navMode: 'public',
          category: '日落夜景',
          detailLabel: '做什么',
          detail: '约 16:35 抵达山顶，刚好卡准 17:15–17:30 日落 + 17:45 万家灯火，之后优先搭 01A 绿巴 10 分钟下山（₩1,400/人）直接吃烤肉。',
          notice: {
            level: 'warn',
            text: '山顶零下寒风刺骨，务必戴好帽子手套并提前贴好暖宝宝！01A/01B 绿巴不收现金，必须刷 T-money 卡。'
          },
          transitGuide: {
            kicker: '🚌 零韩语坐 01A / 01B 环山巴士直达山顶',
            summary: '18分 · ₩1,400',
            chips: [
              { label: '01A / 01B 环山巴', color: '#16A34A' }
            ],
            boardStop: {
              name: '南山艺场公交换乘站（01A 起点站）',
              enName: 'Namsan Yejang Bus Transfer Hub',
              koName: '남산예장버스환승주차장 (01A 출발)',
              koAddr: '서울특별시 중구 퇴계로26길 8 인근 (명동역 1번출구 도보 4분)',
              enAddr: 'Namsan Yejang Bus Transfer Parking Lot (4 min walk from Myeongdong Exit 1)',
              lat: 37.55870,
              lng: 126.98930
            },
            steps: [
              {
                text: '点下方【导航到上车站口】，从明洞站 1 号口走 4 分钟到【南山艺场公交换乘站】（始发站，绝不会坐反方向！）。',
                sign: '站牌找数字：01A（每6-9分一班）或 01B'
              },
              {
                text: '前门上车刷 T-money（不收现金），一路开到山顶【남산서울타워 (N Seoul Tower)】跟全车人一起下车即可！'
              },
              {
                text: '下山回到同一个巴士站台搭 01A 绿巴（约 10 分钟），听报站到明洞 / 南大门下车走几分钟即到烤肉店。'
              }
            ]
          },
          nextTransport: '🚌 原站台乘 01A 绿巴约 10 分钟回到明洞（₩1,400/人）'
        },
        {
          id: 'd2-7',
          order: 7,
          time: '18:10–20:00',
          name: '明洞王妃家烤肉 & 明洞步行街',
          enName: 'Wangbijib Myeongdong Main Branch',
          koName: '왕비집 명동본점',
          koAddr: '서울특별시 중구 명동8가길 26',
          enAddr: '26, Myeongdong 8ga-gil, Jung-gu, Seoul',
          lat: 37.56171,
          lng: 126.98645,
          navMode: 'walk',
          category: '韩牛烤肉',
          detailLabel: '推荐美食',
          detail: '下山直接开吃 2 人份热乎韩牛排骨 + 济州黑猪五花回血（全程店员代烤超省心），饭后慢逛明洞步行街，步行 7–8 分钟回酒店早点休息。',
          nextTransport: '🚶 步行 7–8 分钟回酒店'
        }
      ]
    },

    {
      id: 'd3',
      label: 'D3 1/3',
      shortDate: '1/3 周日',
      title: '顶配形象全套改造 · 延南慢逛 · 汉江拉面日落 · 现代百货',
      color: '#0284C7',
      stops: [
        {
          id: 'd3-1',
          order: 1,
          time: '10:00–13:00',
          name: '弘大 · Monque Colorlab 顶配形象设计（色卡+穿搭+妆发）',
          enName: 'Monque Colorlab Hongdae Flagship',
          koName: '몽끄컬러랩 홍대플래그십 (퍼스널컬러·골격·메이크업)',
          koAddr: '서울특별시 마포구 잔다리로 30-28',
          enAddr: '30-28, Jandari-ro, Mapo-gu, Seoul',
          lat: 37.55240,
          lng: 126.91980,
          navMode: 'public',
          category: '顶配形象设计',
          detailLabel: '做什么',
          detail: '09:35 从市厅站 7 号口乘地铁 2 号线 5 站 11 分钟直达弘大入口站 9 号口（₩1,400/人），步行 9 分钟到店。小红书高赞一站式顶配（150–220 分钟，支持 1v2 双人 + 中文翻译，人均约 ₩230,000–300,000，周末 +₩10,000）：仪器测肤 + 色布四季色卡 + 现场实操全妆 30 分钟&化妆包体检 + 骨骼测量现场试穿整套穿搭鞋服 + 脸型发型发色指导，带走纸质+PDF 终极说明书！备选：弘大 3 号口 Color Gasanda；若想当场剪韩系发型，步行 7 分钟即达有中文发型师的 SOONSIKI Hair 弘大店（剪发约 ₩50,000 无推销）。',
          notice: {
            level: 'warn',
            text: '务必全素颜、不戴美瞳，带上平时常用口红眼影做化妆包体检！需提前 2–4 周通过 Naver / KakaoTalk / IG(@colorlab_official) 预约中文档期。'
          },
          transitGuide: {
            kicker: '🚇 零韩语从酒店直达弘大（零换乘超简单）',
            summary: '11分 · ₩1,400',
            chips: [
              { label: '2号线 201→239 零换乘', color: '#00A84D' }
            ],
            boardStop: {
              name: '市厅站 7 号口（地铁 2 号线入口）',
              enName: 'City Hall Station Exit 7 (Line 2)',
              koName: '시청역 7번출구 (2호선)',
              koAddr: '서울특별시 중구 서소문로 지하 127 (시청역 7번출구)',
              enAddr: 'City Hall Station Exit 7, Jung-gu, Seoul',
              lat: 37.56350,
              lng: 126.97740
            },
            steps: [
              {
                text: '09:35 从酒店走 3 分钟进【市厅站 7 号口 (201 City Hall)】，认准绿色圆圈 2 号线。'
              },
              {
                text: '进站一定看头顶方向牌（绝不坐反！下一站是 243 忠正路，不是 202 乙支路入口）。',
                sign: '站台方向：충정로 / 신촌 / 홍대입구 (Chungjeongno / Hongik Univ. 方向)'
              },
              {
                text: '一车直达坐 5 站（201 → 243 → 242 → 241 → 240 → 239），听中文报站或看屏幕到【239 弘大入口 (Hongik Univ.)】下车。'
              },
              {
                text: '走【9 号出口 (Exit 9)】出地面后，点下方绿色【Naver 导航】步行 9 分钟直达 Monque Colorlab！'
              }
            ]
          },
          nextTransport: '🚶 顶着刚化好的本命韩妆步行 10 分钟穿过弘大步入延南洞'
        },
        {
          id: 'd3-2',
          order: 2,
          time: '13:05–14:40',
          name: '延南洞林荫道 & 弘大精华段',
          enName: 'Yeonnam-dong Gyeongui Line Forest Park',
          koName: '연남동 경의선숲길',
          koAddr: '서울특별시 마포구 연남동',
          enAddr: 'Yeonnam-dong, Mapo-gu, Seoul',
          lat: 37.56250,
          lng: 126.92194,
          navMode: 'walk',
          category: '街区慢逛',
          detailLabel: '做什么',
          detail: '带着刚出炉的本命色卡和韩妆，慢吃午餐、拍街拍大片、逛独立香氛和韩国设计师买手店（顺便按色卡挑穿搭！）。',
          nextTransport: '🚇 回弘大入口站 (239) 乘 2 转 6 号线仅 2 站到望远站 (621)（展开下一站看保姆指引）'
        },
        {
          id: 'd3-3',
          order: 3,
          time: '14:50–15:35',
          name: '望远市场扫街买小吃',
          enName: 'Mangwon Market',
          koName: '망원시장',
          koAddr: '서울특별시 마포구 포은로8길 14',
          enAddr: '14, Poeun-ro 8-gil, Mapo-gu, Seoul',
          lat: 37.55717,
          lng: 126.90582,
          navMode: 'public',
          category: '传统市场',
          detailLabel: '推荐美食',
          detail: '打包 QS 现炸鸡丁、手工可乐饼、红糖糖饼、冬季大颗新鲜草莓，带去汉江室内野餐。',
          notice: {
            level: 'warn',
            text: '传统市场小吃摊大多只收韩元现金，记得备好零钱！'
          },
          transitGuide: {
            kicker: '🚇 零韩语从延南/弘大坐地铁来望远（比公交更好找）',
            summary: '12分 · ₩1,400',
            chips: [
              { label: '2号线 239→238', color: '#00A84D' },
              { label: '6号线 622→621', color: '#CD7C2F' }
            ],
            boardStop: {
              name: '弘大入口站（地铁 2 号线）',
              enName: 'Hongik Univ. Station (Line 2)',
              koName: '홍대입구역 (2호선)',
              koAddr: '서울특별시 마포구 양화로 지하 160 (홍대입구역)',
              enAddr: 'Hongik Univ. Station, Mapo-gu, Seoul',
              lat: 37.55639,
              lng: 126.92306
            },
            steps: [
              {
                text: '从延南洞走回【弘大入口站 (239 Hongik Univ.)】进绿色 2 号线。'
              },
              {
                text: '仅坐 1 站（239 → 238）到【238 合井 (Hapjeong)】下车。',
                sign: '站台方向：합정 / 당산 (Hapjeong 方向，站号减小)'
              },
              {
                text: '站内跟着棕色圆圈 6 号线换乘，仅坐 1 站（622 → 621）到【621 望远 (Mangwon)】下车。',
                sign: '站台方向：망원 / 월드컵경기장 (Mangwon 方向，站号减小)'
              },
              {
                text: '走【2 号出口 (Exit 2)】直走 6 分钟即到望远市场入口！（也可打开 Naver 坐麻浦 09 绿巴直达）'
              }
            ]
          },
          nextTransport: '🚇 省钱：望远站 (621) 乘 6 转 5 号线至汝矣渡口 (527)；拎小吃怕冷也可打 Uber 12 分钟'
        },
        {
          id: 'd3-4',
          order: 4,
          time: '15:55–17:35',
          name: '汝矣岛汉江公园 · 室内拉面 & 星巴克日落',
          enName: 'Yeouido Hangang Park (Yeouinaru Exit 2)',
          koName: '여의도한강공원 (여의나루역 2번출구)',
          koAddr: '서울특별시 영등포구 여의동로 330',
          enAddr: '330, Yeouidong-ro, Yeongdeungpo-gu, Seoul',
          lat: 37.52706,
          lng: 126.93281,
          navMode: 'public',
          category: '汉江日落',
          detailLabel: '做什么',
          detail: '在汝矣渡口站 2 号口旁码头大楼 CU 用自动煮面机煮汉江拉面，端上楼【室内暖气玻璃窗座】配望远炸鸡吃；江边木栈道拍 15 分钟大片后，钻进邮轮主题全景落地窗「星巴克汝矣岛汉江公园店」暖呼呼看 17:15–17:30 汉江日落！',
          notice: {
            level: 'warn',
            text: '冬日江边风大，室外拍照即可勿久待，享受室内暖气看日落最舒服。'
          },
          transitGuide: {
            kicker: '🚇 零韩语从望远市场过汉江来这里',
            summary: '25分 · ₩1,400',
            chips: [
              { label: '6号线 621→626', color: '#CD7C2F' },
              { label: '5号线 529→527', color: '#996CAC' }
            ],
            boardStop: {
              name: '望远站 2 号口（地铁 6 号线）',
              enName: 'Mangwon Station Exit 2 (Line 6)',
              koName: '망원역 2번출구 (6호선)',
              koAddr: '서울특별시 마포구 월드컵로 지하 79 (망원역)',
              enAddr: 'Mangwon Station, Mapo-gu, Seoul',
              lat: 37.55576,
              lng: 126.90772
            },
            steps: [
              {
                text: '买完小吃走 6 分钟回【望远站 (621 Mangwon)】，进棕色圆圈 6 号线。'
              },
              {
                text: '坐 5 站（621 → 622 → 623 → 624 → 625 → 626）到【626 孔德 (Gongdeok)】下车。',
                sign: '站台方向：합정 / 공덕 (Hapjeong / Gongdeok 方向，站号增大)'
              },
              {
                text: '站内跟紫色圆圈 5 号线换乘，坐 2 站（529 → 528 → 527）过汉江到【527 汝矣渡口 (Yeouinaru)】下车。',
                sign: '站台方向：마포 / 여의나루 / 방화 (Yeouinaru 方向，站号减小)'
              },
              {
                text: '走【2 号出口 (Exit 2)】上地面就是汉江公园和 CU 自动煮面机！（若手里提太多小吃怕凉，也可改点下方 Uber 12 分钟过江约 ₩12,000）'
              }
            ]
          },
          nextTransport: '🚶 步行 10 分钟直达现代首尔百货（₩0）'
        },
        {
          id: 'd3-5',
          order: 5,
          time: '17:45–19:45',
          name: '汝矣岛 · The Hyundai Seoul 现代首尔百货',
          enName: 'The Hyundai Seoul',
          koName: '더현대 서울',
          koAddr: '서울특별시 영등포구 여의대로 108',
          enAddr: '108, Yeoui-daero, Yeongdeungpo-gu, Seoul',
          lat: 37.52596,
          lng: 126.92842,
          navMode: 'walk',
          category: '室内地标',
          detailLabel: '做什么',
          detail: '周日营业至 20:30（餐饮至 22:00，完美避开周一店休）；打卡 5 楼 Sounds Forest 空中森林花园、B2 层按刚测的四季色卡逛韩国潮牌；回酒店后可楼下外带 BHC 或桥村炸鸡当夜宵。',
          transitGuide: {
            kicker: '🚇 零韩语逛完怎么坐地铁回酒店（市厅站）',
            summary: '22分 · ₩1,400',
            chips: [
              { label: '5号线 527→531', color: '#996CAC' },
              { label: '2号线 243→201', color: '#00A84D' }
            ],
            boardStop: {
              name: '汝矣渡口站（地铁 5 号线）',
              enName: 'Yeouinaru Station (Line 5)',
              koName: '여의나루역 (5호선)',
              koAddr: '서울특별시 영등포구 여의동로 지하 343 (여의나루역)',
              enAddr: 'Yeouinaru Station, Yeongdeungpo-gu, Seoul',
              lat: 37.52706,
              lng: 126.93281
            },
            steps: [
              {
                text: '从百货步行 7 分钟回【汝矣渡口站 (527 Yeouinaru)】（或走地下通道到 526 汝矣岛站）进紫色 5 号线。'
              },
              {
                text: '从 527 坐 4 站（527 → 528 → 529 → 530 → 531）到【531 忠正路 (Chungjeongno)】下车。',
                sign: '站台方向：마포 / 공덕 / 충정로 (Gongdeok / Chungjeongno 方向，站号增大)'
              },
              {
                text: '换乘绿色圆圈 2 号线，仅坐 1 站（243 → 201）到【201 市厅 (City Hall)】下车，走【7 号出口 (Exit 7)】步行 3 分钟回酒店！',
                sign: '站台方向：시청 / 을지로입구 (City Hall 方向)'
              }
            ]
          },
          nextTransport: '🚇 乘 5 号线转 2 号线 22 分钟直达市厅站 7 号口（展开上方指引看精确站号，省 ₩15,000）'
        }
      ]
    },

    {
      id: 'd4',
      label: 'D4 1/4',
      shortDate: '1/4 周一',
      title: '圣水洞 · 狎鸥亭 · COEX · 明洞补货 · 高空汗蒸卸疲惫',
      color: '#D97706',
      stops: [
        {
          id: 'd4-1',
          order: 1,
          time: '10:30–13:45',
          name: '圣水洞深度慢逛 & 马铃薯排骨汤（3.25h）',
          enName: 'Seongsu-dong Yeonmujang-gil',
          koName: '성수동 연무장길 (디올 성수 · 소문난성수감자탕)',
          koAddr: '서울특별시 성동구 연무장5길 7',
          enAddr: '7, Yeonmujang 5-gil, Seongdong-gu, Seoul',
          lat: 37.54139,
          lng: 127.05528,
          navMode: 'public',
          category: '潮流街区',
          detailLabel: '做什么',
          detail: '10:05 从市厅站 7 号口乘地铁 2 号线 18 分钟直达圣水站（₩1,400/人）；周一人少细逛 Dior 圣水、Tamburins、Musinsa Empty、Matin Kim、Point of View、fwee / Dasique 彩妆旗舰店、自然岛盐面包；12:30 吃 24 小时营业的「祖传三代马铃薯排骨汤」。',
          transitGuide: {
            kicker: '🚇 零韩语从酒店直达圣水洞（零换乘）',
            summary: '18分 · ₩1,400',
            chips: [
              { label: '2号线 201→211 零换乘', color: '#00A84D' }
            ],
            boardStop: {
              name: '市厅站 7 号口（地铁 2 号线入口）',
              enName: 'City Hall Station Exit 7 (Line 2)',
              koName: '시청역 7번출구 (2호선)',
              koAddr: '서울특별시 중구 서소문로 지하 127 (시청역 7번출구)',
              enAddr: 'City Hall Station Exit 7, Jung-gu, Seoul',
              lat: 37.56350,
              lng: 126.97740
            },
            steps: [
              {
                text: '10:05 酒店走 3 分钟进【市厅站 7 号口 (201 City Hall)】，找绿色圆圈 2 号线。'
              },
              {
                text: '抬头看方向牌，认准往东方向（下一站是 202 乙支路入口，和昨天去弘大的方向正好相反！）。',
                sign: '站台方向：을지로입구 / 왕십리 / 성수 (Euljiro 1-ga / Seongsu 方向，站号增大)'
              },
              {
                text: '一车直达坐 10 站（201 → ... → 211），屏幕到【211 圣水 (Seongsu)】下车，走【3 号或 4 号出口 (Exit 3/4)】即进入延武场街核心区！'
              }
            ]
          },
          nextTransport: '🚇 步行至首尔林站 (K211) 乘黄色水仁·盆唐线仅 1 站过江（展开下一站看保姆指引）'
        },
        {
          id: 'd4-2',
          order: 2,
          time: '14:05–16:10',
          name: '狎鸥亭罗德奥 & 岛山公园（Haus Dosan，2h）',
          enName: 'Haus Dosan (Apgujeong Rodeo & Dosan Park)',
          koName: '하우스 도산 (압구정 로데오 · 도산공원)',
          koAddr: '서울특별시 강남구 압구정로46길 50',
          enAddr: '50, Apgujeong-ro 46-gil, Gangnam-gu, Seoul',
          lat: 37.52556,
          lng: 127.03667,
          navMode: 'public',
          category: '江南静奢',
          detailLabel: '做什么',
          detail: '感受江南老钱静奢与圣水工业风的反差，细逛 Haus Dosan（Gentle Monster 艺术装置 + Tamburins + 地下一层 Nudake 抹茶熔岩可颂下午茶）及岛山公园 500m 买手圈。',
          transitGuide: {
            kicker: '🚇 零韩语从圣水洞 1 站过汉江来狎鸥亭',
            summary: '仅1站 · ₩1,400',
            chips: [
              { label: '水仁盆唐线 K211→K212', color: '#EAB308', fg: '#171A1F' }
            ],
            boardStop: {
              name: '首尔林站（水仁·盆唐线入口）',
              enName: 'Seoul Forest Station (Suin-Bundang Line)',
              koName: '서울숲역 (수인분당선)',
              koAddr: '서울특별시 성동구 왕십리로 지하 77 (서울숲역)',
              enAddr: 'Seoul Forest Station, Seongdong-gu, Seoul',
              lat: 37.54360,
              lng: 127.04470
            },
            steps: [
              {
                text: '逛完圣水点下方【导航到上车站口】，向西南步行约 10 分钟到【首尔林站 (K211 Seoul Forest)】，进黄色圆标水仁·盆唐线。'
              },
              {
                text: '认准往江南方向，仅坐 1 站（K211 → K212，3 分钟过汉江，比跨桥打车还快！）。',
                sign: '站台方向：압구정로데오 / 수원·인천 (Apgujeongrodeo 方向，站号增大)'
              },
              {
                text: '屏幕到【K212 狎鸥亭罗德奥 (Apgujeongrodeo)】下车，走【5 号出口 (Exit 5)】步行 7 分钟即达 Haus Dosan！'
              }
            ]
          },
          nextTransport: '🚇 狎鸥亭罗德奥 (K212) 乘黄线转 2 号线至三成站 (219)（展开下一站看保姆指引）'
        },
        {
          id: 'd4-3',
          order: 3,
          time: '16:25–17:25',
          name: '江南 COEX 星空图书馆（室内冬日灯光 · 弹性）',
          enName: 'Starfield Library (COEX Mall B1)',
          koName: '별마당 도서관 (스타필드 코엑스몰)',
          koAddr: '서울특별시 강남구 영동대로 513 지하1층',
          enAddr: 'B1, 513, Yeongdong-daero, Gangnam-gu, Seoul',
          lat: 37.50971,
          lng: 127.05978,
          navMode: 'public',
          category: '室内地标',
          detailLabel: '做什么',
          detail: '天黑降温时躲进 22°C 室内打卡 13 米巨型书墙与新年灯光装置（免费超好拍），逛 COEX Mall 暖呼呼歇脚；如果走累了也可以灵活跳过，直接乘地铁提前回明洞！',
          transitGuide: {
            kicker: '🚇 零韩语从狎鸥亭坐地铁到 COEX（全程地下直通）',
            summary: '14分 · ₩1,400',
            chips: [
              { label: '水仁盆唐线 K212→K215', color: '#EAB308', fg: '#171A1F' },
              { label: '2号线 220→219', color: '#00A84D' }
            ],
            boardStop: {
              name: '狎鸥亭罗德奥站（水仁·盆唐线）',
              enName: 'Apgujeongrodeo Station (Suin-Bundang Line)',
              koName: '압구정로데오역 (수인분당선)',
              koAddr: '서울특별시 강남구 압구정로 지하 402 (압구정로데오역)',
              enAddr: 'Apgujeongrodeo Station, Gangnam-gu, Seoul',
              lat: 37.52763,
              lng: 127.04063
            },
            steps: [
              {
                text: '走回【狎鸥亭罗德奥站 (K212)】，进黄色水仁·盆唐线。'
              },
              {
                text: '坐 3 站（K212 → K213 → K214 → K215）到【K215 宣陵 (Seolleung)】下车。',
                sign: '站台方向：강남구청 / 선릉 (Seolleung / Suwon 方向，站号增大)'
              },
              {
                text: '换乘绿色圆圈 2 号线，仅坐 1 站（220 → 219）到【219 三成 (Samseong)】下车。',
                sign: '站台方向：삼성 / 종합운동장 (Samseong / Jamsil 方向，站号减小)'
              },
              {
                text: '走【5 号或 6 号口地下通道 (Starfield COEX Mall 指示牌)】，不出地面直接进室内商场，按头顶 Starfield Library 牌子走即见星空书墙！'
              }
            ]
          },
          nextTransport: '🚇 从 COEX 地下进三成站 (219) 乘 2 号线一车直达乙支路入口 (202)（展开下一站看防坐反指引）'
        },
        {
          id: 'd4-4',
          order: 4,
          time: '18:00–19:15',
          name: '明洞乌达里家酱蟹（或明洞自由晚餐）',
          enName: 'Odarijip Myeongdong (Soy Marinated Crab)',
          koName: '오다리집 명동본점 (간장게장)',
          koAddr: '서울특별시 중구 명동8나길 28',
          enAddr: '28, Myeongdong 8na-gil, Jung-gu, Seoul',
          lat: 37.56153,
          lng: 126.98514,
          navMode: 'public',
          category: '人气晚餐',
          detailLabel: '推荐美食',
          detail: '18:00 错峰开吃避开晚高峰排队：招牌 2 人份鲜甜酱蟹套餐配紫菜米饭，无忌口限制，想额外点辣味炖鸡 / 泡菜锅或逛明洞小吃也完全自由！',
          transitGuide: {
            kicker: '🚇 零韩语从 COEX 一车直达明洞（关键防坐反！）',
            summary: '32分 · ₩1,500',
            chips: [
              { label: '2号线 219→202 零换乘', color: '#00A84D' }
            ],
            boardStop: {
              name: '三成站（COEX 地下直通 2 号线）',
              enName: 'Samseong Station (Line 2)',
              koName: '삼성역 (2호선)',
              koAddr: '서울특별시 강남구 테헤란로 지하 538 (삼성역)',
              enAddr: 'Samseong Station, Gangnam-gu, Seoul',
              lat: 37.50887,
              lng: 127.06319
            },
            steps: [
              {
                text: '从 COEX 地下通道直接刷卡进【三成站 (219 Samseong)】绿色 2 号线。'
              },
              {
                text: '一定认准往蚕室/圣水方向上车（站号递减，比往江南绕圈少坐 8 站！）。',
                sign: '站台方向：종합운동장 / 잠실 / 성수 (Jamsil / Seongsu 方向，站号减小)'
              },
              {
                text: '一车零换乘坐 17 站，听中文报站或看屏幕到【202 乙支路入口 (Euljiro 1-ga)】下车，走【5 号或 6 号出口 (Exit 5/6)】步行 5 分钟即达乌达里家！'
              }
            ]
          },
          nextTransport: '🚶 步行 3 分钟到旗舰店扫货'
        },
        {
          id: 'd4-5',
          order: 5,
          time: '19:20–20:10',
          name: 'Olive Young 明洞旗舰店 & 伴手礼补货',
          enName: 'Olive Young Myeongdong Town Flagship',
          koName: '올리브영 명동타운',
          koAddr: '서울특별시 중구 명동길 53',
          enAddr: '53, Myeongdong-gil, Jung-gu, Seoul',
          lat: 37.56395,
          lng: 126.98516,
          navMode: 'walk',
          category: '退税补货',
          detailLabel: '做什么',
          detail: '照着 Day 3 色彩诊断的清单买齐彩妆面膜（带护照单笔满 ₩15,000 现场即时退税），买完步行 7 分钟先回酒店放下购物袋，只拿面膜和洗护小样轻装去汗蒸！',
          nextTransport: '🚇 回酒店放袋子 → 市厅站 (132) 乘蓝色 1 号线 5 站直达东庙前 (127)（展开下一站看保姆指引）'
        },
        {
          id: 'd4-6',
          order: 6,
          time: '20:30–22:15',
          name: 'SPAREX 东庙高空汗蒸幕（12–13F 夜景 · 离酒店 10 分钟）',
          enName: 'SPAREX Dongmyo (12–13F High-Floor Hanok Sauna)',
          koName: '스파렉스 동묘점 (12~13층 한옥 찜질방)',
          koAddr: '서울특별시 종로구 지봉로 19 시즌빌딩 12~13층',
          enAddr: '12–13F CIZN Bldg, 19, Jibong-ro, Jongno-gu, Seoul',
          lat: 37.57180,
          lng: 127.01520,
          navMode: 'public',
          category: '高空汗蒸',
          detailLabel: '做什么',
          detail: '避开老旧闷热地下室！位于 12–13 楼高空新翻新韩屋风汗蒸幕，可俯瞰首尔夜景，24h 营业（成人约 ₩15,000–18,000，周一晚清净、有中文阿姨）。泡汤淋浴后换汗蒸服情侣汇合，蒸黄土房 / 盐房 / 冰房 / 传统火炉房，敲烤鸡蛋喝冰甜米露、敷张刚买的面膜，一键清零 4 天暴走疲惫！',
          notice: {
            level: 'info',
            text: '洗浴汤池男女分浴需全裸入池，先冲洗再下池，公共汗蒸区穿馆内汗蒸服情侣汇合；自备洗护小样更顺手，女区吹风机可能需 ₩200 硬币，买零食请随身带卡/现金。'
          },
          transitGuide: {
            kicker: '🚇 零韩语往返酒店与高空汗蒸（仅 10 分钟零换乘）',
            summary: '10分 · ₩1,400',
            chips: [
              { label: '1号线 132↔127 零换乘', color: '#0052A4' }
            ],
            boardStop: {
              name: '市厅站 7 号口（地铁 1 号线入口）',
              enName: 'City Hall Station Exit 7 (Line 1)',
              koName: '시청역 7번출구 (1호선)',
              koAddr: '서울특별시 중구 세종대로 지하 101 (시청역 7번출구)',
              enAddr: 'City Hall Station Exit 7, Jung-gu, Seoul',
              lat: 37.56350,
              lng: 126.97740
            },
            steps: [
              {
                text: '酒店放下购物袋后走 3 分钟进【市厅站 7 号口 (132 City Hall)】，找深蓝色圆圈 1 号线。'
              },
              {
                text: '去程坐 5 站（132 → 131 → 130 → 129 → 128 → 127），看屏幕数字递减到【127 东庙前 (Dongmyo)】下车。',
                sign: '去程方向：종각 / 동대문 / 청량리 (Jonggak / Dongdaemun 方向，站号减小)'
              },
              {
                text: '走【6 号出口 (Exit 6)】出门正前方即是 CIZN 大楼，乘电梯直上 12–13 楼！'
              },
              {
                text: '蒸完返程：原站进深蓝 1 号线坐 5 站回【132 市厅 (City Hall)】走 7 号口秒回酒店睡觉！',
                sign: '返程方向：동대문 / 서울역 / 인천 (Seoul Station / Incheon 方向，站号增大)'
              }
            ]
          },
          nextTransport: '🚇 东庙前 (127) 乘深蓝 1 号线往首尔站方向 5 站回市厅 (132) 秒回酒店'
        }
      ]
    },

    {
      id: 'd5',
      label: 'D5 1/5',
      shortDate: '1/5 周二',
      title: '从容退房 · 赴仁川 T1 退税候机 · 12:20 起飞',
      color: '#059669',
      stops: [
        {
          id: 'd5-1',
          order: 1,
          time: '07:35–08:00',
          name: '广场酒店大巴站（搭 08:00 6701 路）',
          enName: 'The Plaza Hotel Airport Bus Stop (6701)',
          koName: '더플라자호텔 공항버스 정류장 (6701번)',
          koAddr: '서울특별시 중구 소공로 119',
          enAddr: '119, Sogong-ro, Jung-gu, Seoul',
          lat: 37.56539,
          lng: 126.97777,
          navMode: 'walk',
          category: '机场大巴',
          detailLabel: '做什么',
          detail: '07:35 退房，步行 5–6 分钟搭 08:00 发车的 6701 路（₩18,000/人，约 75 分钟直达 T1）；也可查 6005 路（步行 1 分钟），或 08:15 酒店门口直接打 Uber（约 60 分钟）。',
          notice: {
            level: 'danger',
            text: '务必备好 ₩36,000 现金，或确保两张 T-money 卡内各留 ≥ ₩18,000！'
          },
          nextTransport: '🚌 6701 路约 75 分钟直达仁川 T1 出发层'
        },
        {
          id: 'd5-2',
          order: 2,
          time: '09:15–12:20',
          name: '仁川国际机场 T1 出发层（12:20 起飞）',
          enName: 'Incheon International Airport Terminal 1 Departures',
          koName: '인천국제공항 제1여객터미널 출국장',
          koAddr: '인천광역시 중구 공항로 272',
          enAddr: '272, Gonghang-ro, Jung-gu, Incheon',
          lat: 37.45876,
          lng: 126.44196,
          navMode: 'public',
          category: '退税起飞',
          detailLabel: '做什么',
          detail: '托运前先在 Tax Refund 自助机扫护照与退税单 → 值机托运并过安检 → 进入禁区【T1 28 号登机口附近】领退税款 & 取免税店商品 → 12:20 顺利起飞回家！',
          transitGuide: {
            kicker: '🚌 零韩语从酒店搭 6701 路去仁川 T1',
            summary: '75分 · ₩18,000',
            chips: [
              { label: '6701 机场大巴直达', color: '#059669' }
            ],
            boardStop: {
              name: '广场酒店机场大巴站（6701 路）',
              enName: 'The Plaza Hotel Airport Bus Stop (6701)',
              koName: '더플라자호텔 공항버스 정류장 (6701번)',
              koAddr: '서울특별시 중구 소공로 119',
              enAddr: '119, Sogong-ro, Jung-gu, Seoul',
              lat: 37.56539,
              lng: 126.97777
            },
            steps: [
              {
                text: '07:35 退房后点下方【导航到上车站口】，步行 5–6 分钟到【广场酒店正门大巴站 (The Plaza Hotel)】，找写有 6701 的机场大巴站牌排队。',
                sign: '站牌找数字：6701（08:00 班次 · 仁川机场方向）'
              },
              {
                text: '把大箱子给司机放行李舱（收好行李牌），上车刷 T-money（每人卡内留 ≥ ₩18,000）或投 ₩36,000 现金。'
              },
              {
                text: '约 75 分钟直达仁川机场，听中文/英文报站【Terminal 1 / 제1여객터미널】下车（别坐过站去 T2！）。',
                sign: '下车站：Incheon Airport Terminal 1 (T1 出发层)'
              }
            ]
          },
          notice: {
            level: 'warn',
            text: '超过 100ml 的液体护肤品及大量面膜必须全部办理托运，充电宝务必随身携带！'
          }
        }
      ]
    }
  ],

  kit: {
    airportBuses: [
      {
        line: '6005 路',
        badge: '下车最近',
        platform: 'T1 5 号门外 5B 站台',
        stop: 'Fraser Place Namdaemun（辉盛坊南大门）',
        walk: '下车步行仅 1–2 分钟直达酒店',
        fare: '约 ₩17,000 / 人',
        note: '首选最省力路线，拖行李几乎零步行。'
      },
      {
        line: '6701 路',
        badge: '返程主力',
        platform: 'T1 3B / 4A 站台',
        stop: '广场酒店站（The Plaza Hotel / 더플라자호텔）',
        walk: '步行约 5 分钟到酒店；班次很稳',
        fare: '约 ₩18,000 / 人',
        note: '1 月 5 日返程主力：建议 07:35 退房搭 08:00 发车班次，约 75 分钟直达 T1 出发层。'
      },
      {
        line: '6015 路',
        badge: '高频备选',
        platform: 'T1 5 号门外 5B 站台',
        stop: '南大门市场站（Namdaemun Market）',
        walk: '下车步行约 5 分钟到酒店',
        fare: '约 ₩17,000 / 人',
        note: '发车频率高，如 6005 / 6701 刚走可直接搭这班。'
      }
    ],

    policies: [
      {
        level: 'danger',
        title: '电子入境卡维护（2026/12/14 – 2027/1/6）',
        body: '本次行程全程处于系统维护期，请在飞机上向空乘领取【纸质入境卡】用黑色水笔手填；地址填 66, Sejong-daero, Jung-gu, Seoul 即可。'
      },
      {
        level: 'warn',
        title: '韩国购物退税指南（满 ₩15,000 即退）',
        body: 'Olive Young、现代首尔百货、圣水及明洞买手店单笔满 ₩15,000，出示【护照原件】即可现场即时退税，或在 1/5 仁川机场 T1 托运前扫退税自助机并于 28 号登机口附近领款。'
      }
    ],

    checklist: [
      { id: 'chk-1', text: '护照原件（有效期 ≥ 6 个月）+ 机票酒店预订单截图 + 黑色水笔（机上填纸质入境卡）' },
      { id: 'chk-2', text: '韩国漫游流量包 / eSIM 提前开通并截图保存激活信息，落地秒联网' },
      { id: 'chk-3', text: '手机装好并登录：Naver Map（左上角≡→⚙️设置→Language切为【简体中文】）、Uber、CatchTable、Papago' },
      { id: 'chk-4', text: '确认两项提前预约：1/2 09:15 景福宫韩服租借 + 1/3 10:00 弘大 Monque Colorlab 双人顶配形象设计（含中文翻译）' },
      { id: 'chk-5', text: '准备 Visa / Mastercard 信用卡 + 少许现金（落地换 ₩100,000，2 张 T-money 各充 ₩35,000 覆盖全程地铁公交与大巴）' },
      { id: 'chk-6', text: '首尔冬季防寒装备：防风羽绒服、保暖帽、手套、围巾、足量暖宝宝（南山 & 汉江风大）' },
      { id: 'chk-7', text: '韩标双圆孔转换插头（220V）+ 充电宝（必须随身登机，不可托运）' },
      { id: 'chk-8', text: '韩服保暖内搭（浅色低领发热内衣、厚打底裤）+ 常用彩妆（带去形象诊断体检）+ 汗蒸用洗护小样' }
    ],

    bookingTemplateTitle: '景福宫韩服租借（女朋友）· 英文预约模板',
    bookingTemplateBtnLabel: '📋 一键复制韩服英文预约模板',
    bookingTemplate: `Hello! We would like to reserve a Hanbok rental near Gyeongbokgung Palace.

- Date & Time: Saturday, Jan 2, 2027 at 9:15 AM
- Guest: 1 female guest (with 1 companion, may add a second outfit on site)
- Package: 2-hour premium/themed Hanbok rental + basic hair styling + winter fur vest/shawl (배자/털조끼) + locker for winter coats.

Could you please confirm availability and total price? Thank you!`,

    phrases: [
      {
        ko: '안녕하세요, 여기로 가주세요.',
        pron: 'An-nyeong-ha-se-yo, yeo-gi-ro ga-ju-se-yo',
        zh: '你好，请带我去这里。（打车/问路万能句）'
      },
      {
        ko: '두 명이에요.',
        pron: 'Du myeong-i-e-yo',
        zh: '我们是两位。（进餐厅先伸两根手指说）'
      },
      {
        ko: '이거 하나 주세요.',
        pron: 'I-geo ha-na ju-se-yo',
        zh: '请给我来一份这个。（指着菜单点菜）'
      },
      {
        ko: '안 맵게 해주세요.',
        pron: 'An maep-ge hae-ju-se-yo',
        zh: '请做不辣的。（怕辣/吃清淡点超实用）'
      },
      {
        ko: '계산해 주세요.',
        pron: 'Gye-san-hae ju-se-yo',
        zh: '请结账。'
      },
      {
        ko: '택스 리펀드 가능해요?',
        pron: 'Taek-seu ri-peon-deu ga-neung-hae-yo?',
        zh: '请问可以退税吗？（记得出示护照原件）'
      },
      {
        ko: '카드 결제 되나요?',
        pron: 'Ka-deu gyeol-je doe-na-yo?',
        zh: '请问可以刷卡吗？'
      },
      {
        ko: '이 지하철역 출구 어디예요?',
        pron: 'I ji-ha-cheol-yeok chul-gu eo-di-ye-yo?',
        zh: '请问这个地铁站入口 / 出口在哪里？（找不到地铁口救命句）'
      },
      {
        ko: '감사합니다!',
        pron: 'Gam-sa-ham-ni-da!',
        zh: '非常感谢！'
      }
    ],

    transitCheatSheet: [
      '先设中文：打开 Naver Map → 左上角 ≡ → 设置 ⚙️ → Language 选【简体中文】，点本攻略卡片的「Naver 导航」即可直接看全中文实时到站倒计时与换乘车厢号！',
      '认色标 + 3 位站号：首尔地铁每条线都有专属颜色圆圈（蓝1/绿2/橙3/浅蓝4/紫5/棕6/黄盆唐），每站都有 3 位数字（如 132→127），完全不识韩字也能照数字下车。',
      '防坐反铁律：进站台前抬头核对本攻略黑黄框里的「下一站英文 + 站号增减方向」，确认一致再上车。',
      '听中文报站：1/2/3/4/5 号线等主干线均有普通话语音报站，车门上方电子屏轮播中文、英文与 3 位站号。',
      '公交车防过站：前门上车刷 T-money，打开 Naver 实时位置，快到站前按扶手红灯【STOP (하차벨)】，下车一定在后门再刷一次卡！'
    ],

    emergencyNumbers: [
      {
        number: '1330',
        label: '韩国旅游热线（24h 免费中英翻译）',
        desc: '迷路、打车沟通困难、消费纠纷、失物招领随时拨打，按语音提示选中文。',
        primary: true
      },
      {
        number: '112',
        label: '韩国报警电话',
        desc: '紧急治安事件或财物被盗求助（支持多语种转接）。',
        primary: false
      },
      {
        number: '119',
        label: '韩国急救 / 火警',
        desc: '突发身体不适、外伤或火情紧急呼叫救护车。',
        primary: false
      }
    ],

    etiquette: [
      {
        icon: '🚌',
        title: '公交地铁上下车都要刷卡',
        body: '用 T-money 搭地铁和公交，下车前门/后门务必再刷一次，否则按最长里程扣款且失去 30 分钟免费换乘优惠。'
      },
      {
        icon: '💺',
        title: '不坐爱心专座与孕妇座',
        body: '地铁车厢两端的老弱病残专座，以及粉红色孕妇专座，即使整节车厢空着也请不要落座。'
      },
      {
        icon: '🥢',
        title: '餐具在桌侧抽屉 · 饮水自助',
        body: '韩餐厅的勺子、筷子和餐巾纸大多藏在桌子侧面抽屉里；冰水常在门边饮水机自助取用，结账通常在门口柜台。'
      },
      {
        icon: '💸',
        title: '无小费文化',
        body: '餐厅、烤肉店、出租车与酒店均不收小费，按账单金额刷卡或付现即可。'
      },
      {
        icon: '🛂',
        title: '护照原件务必每天随身带',
        body: '明洞实弹射击场、景福宫韩服租借押证、Olive Young 与百货现场即时退税均必须核验【护照原件】，手机照片无效。'
      },
      {
        icon: '🏘️',
        title: '北村韩屋村红区宵禁（10:00–17:00）',
        body: '北村核心居住红区严格执行限时参观，超时可处 ₩100,000 罚款；拍照时请保持轻声细语，不拍民宅门内。'
      },
      {
        icon: '♨️',
        title: '韩国汗蒸幕礼仪（SPAREX 东庙）',
        body: '男女分浴且汤池必须全裸、先淋浴冲洗再下池；泡完换馆内汗蒸服到公共汗蒸大厅与伴侣汇合吃鸡蛋喝米露。'
      }
    ]
  }
};
