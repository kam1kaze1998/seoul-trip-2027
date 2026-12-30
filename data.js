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
          detail: '飞机上黑笔手填纸质入境卡；到达厅先换 ₩100,000 现金，便利店买 2 张 T-money 并各充 ₩30,000；橙色柜台选最早发往 City Hall / Fraser Place Namdaemun 的大巴（6005 / 6701 / 6015）。',
          notice: {
            level: 'warn',
            text: '6005 在 5 号门外 5B（Fraser Place Namdaemun 下走 1–2 分钟最近）；6701 在 3B/4A（广场酒店下走 5 分钟，班次稳）；6015 在 5B（南大门市场下走 5 分钟）。'
          },
          nextTransport: '🚌 机场大巴约 75–85 分钟（₩17,000–18,000/人）或 Uber 约 65 分钟'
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
          navMode: 'walk',
          category: '韩服造型',
          detailLabel: '做什么',
          detail: '09:05 从酒店打 Uber 5 分钟直达；周六 09:15 第一批进店（如西花韩服 / 宫女狐等）新款最全、编发发饰零排队。推荐选【2 小时套餐】刚好拍完不挨冻，穿韩服入宫免门票（男朋友不穿则购票 ₩3,000，同穿情侣款可双双免票），羽绒服大衣免费寄存店内。',
          notice: {
            level: 'warn',
            text: '冬日保暖秘诀：里面穿浅色低领发热内衣 + 厚打底裤/光腿神器 + 贴暖宝宝，店里务必加租【毛绒小马甲/毛领披肩】，绝美出片又防风！部分店铺押证需带【护照原件】。'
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
          nextTransport: '🚶 换回常服后步行 10 分钟或打 Uber 3 分钟到安国'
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
          nextTransport: '🚕 打 Uber 向南约 10 分钟直达明洞'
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
          navMode: 'walk',
          category: '特色体验',
          detailLabel: '做什么',
          detail: '安排在上南山之前：在明洞站 9/10 号口旁室内暖气里从容体验约 40 分钟真枪实弹，告别南山下山赶 18:45 末班入场的焦虑；若不想玩，也可灵活在明洞咖啡馆 / 乐天百货吹暖气歇脚 45 分钟再上山。',
          notice: {
            level: 'danger',
            text: '两人必带【护照原件】！营业时间约 11:00–19:30，午后入场人更少更从容。'
          },
          nextTransport: '🚶 步行 5–6 分钟至明洞站 1 号口，转 01A / 01B 绿巴上山（免排缆车长队）'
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
          detail: '约 16:35 抵达山顶，刚好卡准 17:15–17:30 日落 + 17:45 万家灯火，之后搭 01A 绿巴 10 分钟或乘缆车（₩12,000）从容下山直接吃烤肉。',
          notice: {
            level: 'warn',
            text: '山顶零下寒风刺骨，务必戴好帽子手套并提前贴好暖宝宝！'
          },
          nextTransport: '🚌 乘 01A 绿巴约 10 分钟回到明洞'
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
      title: '西线变美 · 延南慢逛 · 汉江室内拉面日落 · 现代百货',
      color: '#0284C7',
      stops: [
        {
          id: 'd3-1',
          order: 1,
          time: '10:30–12:00',
          name: '弘大 · 双人个人形象与色彩诊断',
          enName: 'Hongik Univ. Station Exit 3 (Personal Color)',
          koName: '홍대입구역 3번출구 (퍼스널컬러)',
          koAddr: '서울특별시 마포구 양화로 188',
          enAddr: '188, Yanghwa-ro, Mapo-gu, Seoul',
          lat: 37.55639,
          lng: 126.92306,
          navMode: 'public',
          category: '色彩诊断',
          detailLabel: '做什么',
          detail: '10:00 从市厅站 7 号口乘地铁 2 号线 5 站 11 分钟直达；两人一起测四季色卡、专属穿搭与妆容配色（约 90 分钟）。',
          notice: {
            level: 'warn',
            text: '建议素颜或极淡妆前往、不戴美瞳，测色结果更准确。'
          },
          nextTransport: '🚶 3 号口出来即无缝步入延南洞'
        },
        {
          id: 'd3-2',
          order: 2,
          time: '12:00–14:30',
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
          detail: '预留 2.5 小时慢吃午餐、逛独立香氛和韩国设计师买手店，顺路走 15 分钟感受弘大街头氛围。',
          nextTransport: '🚕 打 Uber 约 8 分钟直达望远市场'
        },
        {
          id: 'd3-3',
          order: 3,
          time: '14:40–15:30',
          name: '望远市场扫街买小吃',
          enName: 'Mangwon Market',
          koName: '망원시장',
          koAddr: '서울특별시 마포구 포은로8길 14',
          enAddr: '14, Poeun-ro 8-gil, Mapo-gu, Seoul',
          lat: 37.55717,
          lng: 126.90582,
          navMode: 'walk',
          category: '传统市场',
          detailLabel: '推荐美食',
          detail: '打包 QS 现炸鸡丁、手工可乐饼、红糖糖饼、冬季大颗新鲜草莓，带去汉江室内野餐。',
          notice: {
            level: 'warn',
            text: '传统市场小吃摊大多只收韩元现金，记得备好零钱！'
          },
          nextTransport: '🚕 打 Uber 过江约 12 分钟'
        },
        {
          id: 'd3-4',
          order: 4,
          time: '15:45–17:30',
          name: '汝矣岛汉江公园 · 室内拉面 & 星巴克日落',
          enName: 'Yeouido Hangang Park (Yeouinaru Exit 2)',
          koName: '여의도한강공원 (여의나루역 2번출구)',
          koAddr: '서울특별시 영등포구 여의동로 330',
          enAddr: '330, Yeouidong-ro, Yeongdeungpo-gu, Seoul',
          lat: 37.52706,
          lng: 126.93281,
          navMode: 'walk',
          category: '汉江日落',
          detailLabel: '做什么',
          detail: '在汝矣渡口站 2 号口旁码头大楼 CU 用自动煮面机煮汉江拉面，端上楼【室内暖气玻璃窗座】配望远炸鸡吃；江边木栈道拍 15 分钟大片后，钻进邮轮主题全景落地窗「星巴克汝矣岛汉江公园店」暖呼呼看 17:15–17:30 汉江日落！',
          notice: {
            level: 'warn',
            text: '冬日江边风大，室外拍照即可勿久待，享受室内暖气看日落最舒服。'
          },
          nextTransport: '🚶 步行 10 分钟或打 Uber 3 分钟'
        },
        {
          id: 'd3-5',
          order: 5,
          time: '17:40–19:45',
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
          detail: '周日营业至 20:30（餐饮至 22:00，完美避开周一店休）；打卡 5 楼 Sounds Forest 空中森林花园、B2 层逛韩国潮牌；19:45 打 Uber 回酒店，顺路外带 BHC 或桥村炸鸡当夜宵，暖呼呼收尾完美一天。',
          nextTransport: '🚕 打 Uber 回酒店，顺路外带炸鸡'
        }
      ]
    },

    {
      id: 'd4',
      label: 'D4 1/4',
      shortDate: '1/4 周一',
      title: '圣水洞 · 狎鸥亭 · COEX 星空图书馆 · 明洞补货',
      color: '#D97706',
      stops: [
        {
          id: 'd4-1',
          order: 1,
          time: '10:30–14:00',
          name: '圣水洞深度慢逛 & 马铃薯排骨汤（3.5h）',
          enName: 'Seongsu-dong Yeonmujang-gil',
          koName: '성수동 연무장길 (디올 성수 · 소문난성수감자탕)',
          koAddr: '서울특별시 성동구 연무장5길 7',
          enAddr: '7, Yeonmujang 5-gil, Seongdong-gu, Seoul',
          lat: 37.54139,
          lng: 127.05528,
          navMode: 'public',
          category: '潮流街区',
          detailLabel: '做什么',
          detail: '10:05 从市厅站 7 号口乘 2 号线 18 分钟直达圣水站；周一人少多留半小时从容细逛 Dior 圣水、Tamburins、Musinsa Empty、Matin Kim、Point of View、fwee / Dasique 彩妆旗舰店、自然岛盐面包；12:30 吃 24 小时营业的「祖传三代马铃薯排骨汤」。',
          nextTransport: '🚕 打 Uber 跨圣水大桥 10–15 分钟'
        },
        {
          id: 'd4-2',
          order: 2,
          time: '14:20–16:30',
          name: '狎鸥亭罗德奥 & 岛山公园（Haus Dosan，2.2h）',
          enName: 'Haus Dosan (Apgujeong Rodeo & Dosan Park)',
          koName: '하우스 도산 (압구정 로데오 · 도산공원)',
          koAddr: '서울특별시 강남구 압구정로46길 50',
          enAddr: '50, Apgujeong-ro 46-gil, Gangnam-gu, Seoul',
          lat: 37.52556,
          lng: 127.03667,
          navMode: 'walk',
          category: '江南静奢',
          detailLabel: '做什么',
          detail: '感受江南老钱静奢与圣水工业风的反差，细逛 Haus Dosan（Gentle Monster 艺术装置 + Tamburins + 地下一层 Nudake 抹茶熔岩可颂下午茶）及岛山公园 500m 买手圈。',
          nextTransport: '🚕 打 Uber 约 8–10 分钟直达 COEX（或直接回明洞）'
        },
        {
          id: 'd4-3',
          order: 3,
          time: '16:45–17:55',
          name: '江南 COEX 星空图书馆（室内冬日灯光 · 弹性）',
          enName: 'Starfield Library (COEX Mall B1)',
          koName: '별마당 도서관 (스타필드 코엑스몰)',
          koAddr: '서울특별시 강남구 영동대로 513 지하1층',
          enAddr: 'B1, 513, Yeongdong-daero, Gangnam-gu, Seoul',
          lat: 37.50971,
          lng: 127.05978,
          navMode: 'walk',
          category: '室内地标',
          detailLabel: '做什么',
          detail: '17:15 天黑降温时正好躲进 22°C 室内打卡 13 米巨型书墙与新年灯光装置（免费超好拍），顺路逛 COEX Mall 暖呼呼歇脚；如果逛累了也可以灵活跳过，直接回明洞提前吃晚餐！',
          nextTransport: '🚕 打 Uber 约 25 分钟回明洞（或 2 号线三成站直达乙支路入口）'
        },
        {
          id: 'd4-4',
          order: 4,
          time: '18:30–19:45',
          name: '明洞乌达里家酱蟹（或明洞自由晚餐）',
          enName: 'Odarijip Myeongdong (Soy Marinated Crab)',
          koName: '오다리집 명동본점 (간장게장)',
          koAddr: '서울특별시 중구 명동8나길 28',
          enAddr: '28, Myeongdong 8na-gil, Jung-gu, Seoul',
          lat: 37.56153,
          lng: 126.98514,
          navMode: 'walk',
          category: '人气晚餐',
          detailLabel: '推荐美食',
          detail: '18:30 错峰开吃避开晚高峰排队：招牌 2 人份鲜甜酱蟹套餐配紫菜米饭，现在无忌口限制，想额外点辣味炖鸡 / 泡菜锅或逛明洞小吃也完全自由！',
          nextTransport: '🚶 步行 3 分钟到旗舰店扫货'
        },
        {
          id: 'd4-5',
          order: 5,
          time: '19:50–20:50',
          name: 'Olive Young 明洞旗舰店 & 伴手礼补货（1h）',
          enName: 'Olive Young Myeongdong Town Flagship',
          koName: '올리브영 명동타운',
          koAddr: '서울특별시 중구 명동길 53',
          enAddr: '53, Myeongdong-gil, Jung-gu, Seoul',
          lat: 37.56395,
          lng: 126.98516,
          navMode: 'walk',
          category: '退税补货',
          detailLabel: '做什么',
          detail: '留足 1 小时从容买齐面膜、彩妆与伴手礼；出示护照原件单笔满 ₩15,000 现场即时退税，21:00 步行 7–8 分钟回酒店不慌不忙打包行李早睡（明早 07:35 退房）。',
          nextTransport: '🚶 步行 7–8 分钟回酒店打包行李'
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
      { id: 'chk-3', text: '手机装好并登录：Naver Map、Uber、CatchTable（餐厅排号）、Papago 翻译' },
      { id: 'chk-4', text: '确认两项行前预约：1/2 09:15 景福宫韩服租借（留新款+编发）+ 1/3 10:30 弘大双人个人色彩诊断' },
      { id: 'chk-5', text: '准备 Visa / Mastercard 信用卡 + 少许现金（落地先换 ₩100,000 供望远市场、大巴与 T-money）' },
      { id: 'chk-6', text: '首尔冬季防寒装备：防风羽绒服、保暖帽、手套、围巾、足量暖宝宝（南山 & 汉江风大）' },
      { id: 'chk-7', text: '韩标双圆孔转换插头（220V）+ 充电宝（必须随身登机，不可托运）' },
      { id: 'chk-8', text: '韩服拍照保暖内搭：浅色低领发热内衣、厚打底裤/光腿神器、足量暖宝宝 + 保湿霜润唇膏' }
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
        ko: '감사합니다!',
        pron: 'Gam-sa-ham-ni-da!',
        zh: '非常感谢！'
      }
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
      }
    ]
  }
};
