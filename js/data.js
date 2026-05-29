var MATCH_DATA = {
  pl: {
    name: "英超联赛",
    nameEn: "Premier League",
    emblemClass: "pl",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    accent: "#3d195b",
    matchdays: [{
      label: "第36轮", date: "2026-05-02", matches: [
        { home: "曼城", homeFlag: "🔵", away: "阿森纳", awayFlag: "🔴", score: "2-1", status: "played", venue: "伊蒂哈德球场", time: "17:30" },
        { home: "利物浦", homeFlag: "🔴", away: "热刺", awayFlag: "⚪", score: "3-0", status: "played", venue: "安菲尔德", time: "15:00" },
        { home: "切尔西", homeFlag: "🔵", away: "纽卡斯尔联", awayFlag: "⚫", score: "1-1", status: "played", venue: "斯坦福桥", time: "15:00" },
        { home: "曼联", homeFlag: "🔴", away: "阿斯顿维拉", awayFlag: "🟤", score: "2-2", status: "played", venue: "老特拉福德", time: "12:30" },
        { home: "布莱顿", homeFlag: "🔵", away: "西汉姆联", awayFlag: "🟣", score: "0-1", status: "played", venue: "美国运通社区球场", time: "15:00" },
        { home: "水晶宫", homeFlag: "🔵", away: "伯恩茅斯", awayFlag: "🔴", score: "2-0", status: "played", venue: "塞尔赫斯特公园", time: "15:00" }
      ]
    }, {
      label: "第37轮", date: "2026-05-10", matches: [
        { home: "阿森纳", homeFlag: "🔴", away: "切尔西", awayFlag: "🔵", score: "3-2", status: "played", venue: "酋长球场", time: "16:30" },
        { home: "热刺", homeFlag: "⚪", away: "曼城", awayFlag: "🔵", score: "1-3", status: "played", venue: "托特纳姆热刺球场", time: "14:00" },
        { home: "纽卡斯尔联", homeFlag: "⚫", away: "利物浦", awayFlag: "🔴", score: "0-2", status: "played", venue: "圣詹姆斯公园", time: "14:00" },
        { home: "阿斯顿维拉", homeFlag: "🟤", away: "曼联", awayFlag: "🔴", score: "2-1", status: "played", venue: "维拉公园", time: "14:00" },
        { home: "西汉姆联", homeFlag: "🟣", away: "布莱顿", awayFlag: "🔵", score: "—", status: "upcoming", venue: "伦敦奥林匹克体育场", time: "11:30" },
        { home: "伯恩茅斯", homeFlag: "🔴", away: "水晶宫", awayFlag: "🔵", score: "—", status: "upcoming", venue: "活力球场", time: "14:00" }
      ]
    }, {
      label: "第38轮", date: "2026-05-17", matches: [
        { home: "曼城", homeFlag: "🔵", away: "布莱顿", awayFlag: "🔵", score: "—", status: "upcoming", venue: "伊蒂哈德球场", time: "15:00" },
        { home: "利物浦", homeFlag: "🔴", away: "水晶宫", awayFlag: "🔵", score: "—", status: "upcoming", venue: "安菲尔德", time: "15:00" },
        { home: "阿森纳", homeFlag: "🔴", away: "纽卡斯尔联", awayFlag: "⚫", score: "—", status: "upcoming", venue: "酋长球场", time: "15:00" },
        { home: "曼联", homeFlag: "🔴", away: "切尔西", awayFlag: "🔵", score: "—", status: "upcoming", venue: "老特拉福德", time: "15:00" }
      ]
    }]
  },
  laliga: {
    name: "西甲联赛",
    nameEn: "La Liga",
    emblemClass: "laliga",
    flag: "🇪🇸",
    accent: "#ff4b44",
    matchdays: [{
      label: "第36轮", date: "2026-05-03", matches: [
        { home: "皇家马德里", homeFlag: "⚪", away: "巴塞罗那", awayFlag: "🔵🔴", score: "2-2", status: "played", venue: "伯纳乌球场", time: "21:00" },
        { home: "马德里竞技", homeFlag: "🔴⚪", away: "塞维利亚", awayFlag: "⚪", score: "1-0", status: "played", venue: "大都会球场", time: "18:30" },
        { home: "皇家社会", homeFlag: "🔵", away: "比利亚雷亚尔", awayFlag: "🟡", score: "0-0", status: "played", venue: "阿诺埃塔球场", time: "16:15" },
        { home: "赫罗纳", homeFlag: "🔴", away: "毕尔巴鄂竞技", awayFlag: "🔴⚪", score: "2-1", status: "played", venue: "蒙蒂利维球场", time: "14:00" },
        { home: "皇家贝蒂斯", homeFlag: "🟢", away: "瓦伦西亚", awayFlag: "⚪", score: "3-1", status: "played", venue: "贝尼托·比利亚马林球场", time: "14:00" }
      ]
    }, {
      label: "第37轮", date: "2026-05-10", matches: [
        { home: "巴塞罗那", homeFlag: "🔵🔴", away: "马德里竞技", awayFlag: "🔴⚪", score: "1-1", status: "played", venue: "奥林匹克球场", time: "21:00" },
        { home: "塞维利亚", homeFlag: "⚪", away: "皇家马德里", awayFlag: "⚪", score: "0-2", status: "played", venue: "皮斯胡安球场", time: "18:30" },
        { home: "比利亚雷亚尔", homeFlag: "🟡", away: "皇家社会", awayFlag: "🔵", score: "—", status: "upcoming", venue: "陶瓷球场", time: "16:15" },
        { home: "毕尔巴鄂竞技", homeFlag: "🔴⚪", away: "赫罗纳", awayFlag: "🔴", score: "—", status: "upcoming", venue: "圣马梅斯球场", time: "14:00" }
      ]
    }, {
      label: "第38轮", date: "2026-05-17", matches: [
        { home: "皇家马德里", homeFlag: "⚪", away: "皇家贝蒂斯", awayFlag: "🟢", score: "—", status: "upcoming", venue: "伯纳乌球场", time: "18:30" },
        { home: "巴塞罗那", homeFlag: "🔵🔴", away: "瓦伦西亚", awayFlag: "⚪", score: "—", status: "upcoming", venue: "奥林匹克球场", time: "18:30" },
        { home: "马德里竞技", homeFlag: "🔴⚪", away: "皇家社会", awayFlag: "🔵", score: "—", status: "upcoming", venue: "大都会球场", time: "18:30" }
      ]
    }]
  },
  seriea: {
    name: "意甲联赛",
    nameEn: "Serie A",
    emblemClass: "seriea",
    flag: "🇮🇹",
    accent: "#0066a1",
    matchdays: [{
      label: "第36轮", date: "2026-05-03", matches: [
        { home: "国际米兰", homeFlag: "🔵⚫", away: "尤文图斯", awayFlag: "⚫⚪", score: "2-1", status: "played", venue: "梅阿查球场", time: "20:45" },
        { home: "AC米兰", homeFlag: "🔴⚫", away: "罗马", awayFlag: "🟡🔴", score: "1-0", status: "played", venue: "圣西罗球场", time: "18:00" },
        { home: "那不勒斯", homeFlag: "🔵", away: "亚特兰大", awayFlag: "🔵⚫", score: "2-2", status: "played", venue: "马拉多纳球场", time: "15:00" },
        { home: "拉齐奥", homeFlag: "⚪🔵", away: "佛罗伦萨", awayFlag: "🟣", score: "0-1", status: "played", venue: "奥林匹克球场", time: "12:30" }
      ]
    }, {
      label: "第37轮", date: "2026-05-10", matches: [
        { home: "尤文图斯", homeFlag: "⚫⚪", away: "AC米兰", awayFlag: "🔴⚫", score: "1-1", status: "played", venue: "安联球场", time: "20:45" },
        { home: "罗马", homeFlag: "🟡🔴", away: "国际米兰", awayFlag: "🔵⚫", score: "0-3", status: "played", venue: "奥林匹克球场", time: "18:00" },
        { home: "亚特兰大", homeFlag: "🔵⚫", away: "那不勒斯", awayFlag: "🔵", score: "—", status: "upcoming", venue: "蓝色竞技球场", time: "15:00" },
        { home: "佛罗伦萨", homeFlag: "🟣", away: "拉齐奥", awayFlag: "⚪🔵", score: "—", status: "upcoming", venue: "弗兰基球场", time: "12:30" }
      ]
    }, {
      label: "第38轮", date: "2026-05-17", matches: [
        { home: "国际米兰", homeFlag: "🔵⚫", away: "拉齐奥", awayFlag: "⚪🔵", score: "—", status: "upcoming", venue: "梅阿查球场", time: "20:45" },
        { home: "AC米兰", homeFlag: "🔴⚫", away: "亚特兰大", awayFlag: "🔵⚫", score: "—", status: "upcoming", venue: "圣西罗球场", time: "20:45" }
      ]
    }]
  },
  bundesliga: {
    name: "德甲联赛",
    nameEn: "Bundesliga",
    emblemClass: "bundesliga",
    flag: "🇩🇪",
    accent: "#e2001a",
    matchdays: [{
      label: "第33轮", date: "2026-05-02", matches: [
        { home: "拜仁慕尼黑", homeFlag: "🔴", away: "多特蒙德", awayFlag: "🟡", score: "3-1", status: "played", venue: "安联球场", time: "18:30" },
        { home: "RB莱比锡", homeFlag: "⚪", away: "勒沃库森", awayFlag: "🔴", score: "2-2", status: "played", venue: "红牛竞技场", time: "15:30" },
        { home: "斯图加特", homeFlag: "⚪🔴", away: "法兰克福", awayFlag: "🔴⚫", score: "1-0", status: "played", venue: "梅赛德斯-奔驰竞技场", time: "15:30" },
        { home: "沃尔夫斯堡", homeFlag: "🟢", away: "门兴格拉德巴赫", awayFlag: "⚪", score: "0-0", status: "played", venue: "大众汽车竞技场", time: "15:30" }
      ]
    }, {
      label: "第34轮", date: "2026-05-09", matches: [
        { home: "多特蒙德", homeFlag: "🟡", away: "RB莱比锡", awayFlag: "⚪", score: "2-1", status: "played", venue: "西格纳伊度纳公园", time: "18:30" },
        { home: "勒沃库森", homeFlag: "🔴", away: "拜仁慕尼黑", awayFlag: "🔴", score: "0-1", status: "played", venue: "拜耳竞技场", time: "15:30" },
        { home: "法兰克福", homeFlag: "🔴⚫", away: "斯图加特", awayFlag: "⚪🔴", score: "—", status: "upcoming", venue: "德意志银行公园", time: "15:30" },
        { home: "门兴格拉德巴赫", homeFlag: "⚪", away: "沃尔夫斯堡", awayFlag: "🟢", score: "—", status: "upcoming", venue: "普鲁士公园", time: "15:30" }
      ]
    }]
  },
  ligue1: {
    name: "法甲联赛",
    nameEn: "Ligue 1",
    emblemClass: "ligue1",
    flag: "🇫🇷",
    accent: "#001b4d",
    matchdays: [{
      label: "第36轮", date: "2026-05-02", matches: [
        { home: "巴黎圣日耳曼", homeFlag: "🔵🔴", away: "马赛", awayFlag: "⚪🔵", score: "3-0", status: "played", venue: "王子公园球场", time: "21:00" },
        { home: "里昂", homeFlag: "🔴🔵", away: "摩纳哥", awayFlag: "🔴⚪", score: "2-2", status: "played", venue: "安盟球场", time: "17:00" },
        { home: "里尔", homeFlag: "🔴", away: "雷恩", awayFlag: "🔴⚫", score: "1-0", status: "played", venue: "皮埃尔·莫鲁瓦球场", time: "15:00" },
        { home: "尼斯", homeFlag: "🔴⚫", away: "朗斯", awayFlag: "🟡🔴", score: "0-1", status: "played", venue: "安联里维埃拉球场", time: "15:00" }
      ]
    }, {
      label: "第37轮", date: "2026-05-09", matches: [
        { home: "马赛", homeFlag: "⚪🔵", away: "里昂", awayFlag: "🔴🔵", score: "1-1", status: "played", venue: "韦洛德罗姆球场", time: "21:00" },
        { home: "摩纳哥", homeFlag: "🔴⚪", away: "巴黎圣日耳曼", awayFlag: "🔵🔴", score: "0-2", status: "played", venue: "路易二世球场", time: "17:00" },
        { home: "雷恩", homeFlag: "🔴⚫", away: "里尔", awayFlag: "🔴", score: "—", status: "upcoming", venue: "雷恩公园球场", time: "15:00" },
        { home: "朗斯", homeFlag: "🟡🔴", away: "尼斯", awayFlag: "🔴⚫", score: "—", status: "upcoming", venue: "博拉尔特-德勒利球场", time: "15:00" }
      ]
    }, {
      label: "第38轮", date: "2026-05-16", matches: [
        { home: "巴黎圣日耳曼", homeFlag: "🔵🔴", away: "里尔", awayFlag: "🔴", score: "—", status: "upcoming", venue: "王子公园球场", time: "21:00" },
        { home: "里昂", homeFlag: "🔴🔵", away: "朗斯", awayFlag: "🟡🔴", score: "—", status: "upcoming", venue: "安盟球场", time: "21:00" }
      ]
    }]
  }
};
