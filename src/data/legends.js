export const legendCategories = [
  { id: "myth", label: "神话", color: "#84a9a0" },
  { id: "folk", label: "民间怪谈", color: "#e35434" },
  { id: "urban", label: "都市怪谈", color: "#d6b86e" }
];

export const legendAreas = [
  {
    id: "east-asia",
    label: "东亚",
    center: [123, 32],
    zoom: 3.15
  },
  {
    id: "north-america",
    label: "北美",
    center: [-91, 38],
    zoom: 3.15
  },
  {
    id: "africa",
    label: "非洲",
    center: [15, 8],
    zoom: 2.75
  }
];

export const legends = [
  {
    id: "amaterasu",
    number: "01",
    title: "天岩户",
    titleAlt: "Ama-no-Iwato",
    category: "myth",
    area: "east-asia",
    country: "日本",
    location: "高千穗 · 宫崎县",
    region: "九州",
    longitude: 131.31,
    latitude: 32.71,
    period: "记纪神话",
    lead: "太阳隐入岩洞，世界便只剩下长夜。",
    story: [
      "天照大神因弟弟须佐之男屡次扰乱高天原，愤而躲进天岩户。日光消失，众神在洞口架起镜与珠，又让天钿女命跳起脚步纷乱的舞，引得众神大笑。",
      "洞中的天照大神好奇地推开石门，天手力男神趁机将门拉开，天地重新有了光。宫崎县高千穗的天岩户神社，仍以岩洞与天安河原讲述这段神话。"
    ],
    note: "不同《古事记》《日本书纪》版本对洞外细节略有差异，但“天照复出”是共同核心。"
  },
  {
    id: "orochi",
    number: "02",
    title: "八岐大蛇",
    titleAlt: "Yamata no Orochi",
    category: "myth",
    area: "east-asia",
    country: "日本",
    location: "出云 · 岛根县",
    region: "山阴",
    longitude: 132.85,
    latitude: 35.23,
    period: "记纪神话",
    lead: "八头八尾的巨蛇，在出云的河畔索要祭品。",
    story: [
      "被逐出高天原的须佐之男来到出云，遇见哭泣的老夫妇。他们每年都要将女儿献给八岐大蛇。须佐之男设下八桶烈酒，让巨蛇把头探进酒中。",
      "趁大蛇醉倒，他斩下蛇首，并从蛇尾中取出天丛云剑。这段神话把降服、婚约与王权神器连在一起，也让出云成为日本神话最重要的地理舞台之一。"
    ],
    note: "故事见于《古事记》《日本书纪》，地点通常与岛根县斐伊川流域相连。"
  },
  {
    id: "white-hare",
    number: "03",
    title: "因幡白兔",
    titleAlt: "Inaba no Shirousagi",
    category: "myth",
    area: "east-asia",
    country: "日本",
    location: "因幡 · 鸟取县",
    region: "山阴",
    longitude: 134.24,
    latitude: 35.5,
    period: "记纪神话",
    lead: "一只被剥去皮毛的白兔，在海岸等待拯救。",
    story: [
      "白兔为了渡海，欺骗海鳄排成一列，却在最后一刻说出真相，被鳄鱼剥去皮毛。路过的八十神不但没有相助，还教它用海水与风来疗伤，使它更加痛苦。",
      "随后赶路的大国主命替白兔取来淡水洗净身体，又铺上蒲黄花粉。白兔恢复后预言大国主将赢得八上比卖。这则故事也被视为“因幡之白兔”的由来。"
    ],
    note: "白兔兼具动物故事与神婚叙事的特征，现在仍是鸟取县最广为流传的神话之一。"
  },
  {
    id: "urashima",
    number: "04",
    title: "浦岛太郎",
    titleAlt: "Urashima Tarō",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "丹后 · 京都府北部",
    region: "近畿",
    longitude: 135.18,
    latitude: 35.56,
    period: "御伽草子",
    lead: "从龙宫归来的人，已经找不到自己的时代。",
    story: [
      "渔夫浦岛太郎救下一只受欺负的海龟，被带到海底的龙宫。他与乙姬相会，在笙歌与宴饮中度过看似短暂的日子，最终因挂念家中父母而请求返乡。",
      "临别时，乙姬送给他一只玉匣，叮嘱绝不能打开。太郎回到故乡，发现房屋与亲人都已消失。他打开玉匣，白烟升起，自己瞬间变成老人。故事流传最广的地点与丹后半岛相连。"
    ],
    note: "“龙宫时间”与“禁止打开的匣子”在世界民间故事中都很常见，日本版本定型于《御伽草子》。"
  },
  {
    id: "hagoromo",
    number: "05",
    title: "羽衣传说",
    titleAlt: "Hagoromo Densetsu",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "三保松原 · 静冈县",
    region: "东海",
    longitude: 138.51,
    latitude: 35.01,
    period: "口头传说",
    lead: "松枝上的一件羽衣，把天女留在了人间。",
    story: [
      "天女在骏河海岸沐浴时，把羽衣挂在松枝上。渔夫白龙发现后取走羽衣，不愿让她回到天上。天女告诉他，若失去羽衣便无法飞翔，并请求归还。",
      "白龙提出让她跳一支天上的舞。天女穿上羽衣，舞毕后凌空而去。三保松原因此被视作羽衣传说的代表地，松林与富士山同景也成为日本著名的风景意象。"
    ],
    note: "羽衣故事遍布日本海岸与山地，细节常随地方变化；三保松原版本最为人熟知。"
  },
  {
    id: "momotaro",
    number: "06",
    title: "桃太郎",
    titleAlt: "Momotarō",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "吉备 · 冈山县",
    region: "中国地方",
    longitude: 133.82,
    latitude: 34.67,
    period: "民间故事",
    lead: "从桃子里诞生的孩子，带着伙伴走向鬼岛。",
    story: [
      "老婆婆在河边洗衣，一只大桃子顺流而下。她与老爷爷把桃子带回家，切开后，一个男孩从里面跳了出来。因为生于桃子，他被取名为桃太郎。",
      "长大后，桃太郎带着黍团子，沿途收下狗、猴子和雉鸡作伙伴，前往鬼岛讨伐作乱的鬼。冈山县保留多处与故事相关的桃园、神社与地名，也把桃太郎视作当地最具代表性的民间形象。"
    ],
    note: "桃太郎有多个文本版本，伙伴、结局和细节不尽相同；冈山与桃的栽培传统关系尤其紧密。"
  },
  {
    id: "issun-boshi",
    number: "07",
    title: "一寸法师",
    titleAlt: "Issun-bōshi",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "难波 · 大阪市",
    region: "近畿",
    longitude: 135.5,
    latitude: 34.68,
    period: "室町物语",
    lead: "身高只有一寸，却敢以小针剑走向京都。",
    story: [
      "没有孩子的一对老夫妇向神明祈愿，终于得到一名只有一寸高的男孩。他多年不再长大，便用碗作船、筷子作桨，独自前往都城闯荡。",
      "一寸法师在显贵人家做事，凭借机敏赢得小姐好感。后来他用缝衣针击退鬼怪，夺得能实现愿望的万宝槌，长成了正常身材的英俊青年。今天大阪住吉一带仍流传与一寸法师有关的河川与地名。"
    ],
    note: "故事属于“小英雄”类型，常见于《御伽草子》与后来的绘本版本，地名对应具有地方附会色彩。"
  },
  {
    id: "kappa",
    number: "08",
    title: "河童的约定",
    titleAlt: "Kappa no Yakusoku",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "远野 · 岩手县",
    region: "东北",
    longitude: 141.53,
    latitude: 39.33,
    period: "口承怪谈",
    lead: "稻田边的小水神，有时顽皮，也守承诺。",
    story: [
      "远野的河川与深潭里，人们说住着头顶盛水、背有龟甲、手脚带蹼的河童。它会把人拖进水里，也会因为被戏弄而生气，因此沿河人家常留下黄瓜、饭团或祭品。",
      "远野地方的怪谈中，河童也会报恩：替村民引水、找回失物，或与帮助过它的人立下约定。故事混杂了水神信仰、溺亡警示与村落生活的经验，使河童既是危险的精怪，也是守规矩的邻人。"
    ],
    note: "远野物语由柳田国男整理，但河童信仰在九州到东北广泛存在，各地名字和性情不同。"
  },
  {
    id: "yuki-onna",
    number: "09",
    title: "雪女",
    titleAlt: "Yuki-onna",
    category: "folk",
    area: "east-asia",
    country: "日本",
    location: "越后 · 新潟县",
    region: "北陆",
    longitude: 138.8,
    latitude: 37.13,
    period: "雪国怪谈",
    lead: "雪夜里出现的女人，会带走看见她的人。",
    story: [
      "暴雪封住山道时，人们说会有一位穿白衣的女子出现在雪幕里。她没有脚印，呼吸像冷风，有时请求借宿，有时把迷路的人带到更深的雪地。",
      "小泉八云整理的《雪女》让这个故事广泛流传：年轻樵夫在雪夜遇见她，因她留下一条约定而获救。多年后，他娶妻生子，直到某个夜晚才重新意识到，身边的人可能从未属于人间。"
    ],
    note: "雪女并非单一固定文本，而是雪国各地口传观念的集合；小泉八云版本是最通行的文学版本。"
  },
  {
    id: "kuchisake-onna",
    number: "10",
    title: "裂口女",
    titleAlt: "Kuchisake-onna",
    category: "urban",
    area: "east-asia",
    country: "日本",
    location: "岐阜 · 爱知",
    region: "中部",
    longitude: 136.72,
    latitude: 35.42,
    period: "1979 年都市传说",
    lead: "“我漂亮吗？”成为昭和末年最著名的街头问题。",
    story: [
      "1979 年前后，日本多地流传一名戴着口罩、手持利刃的女性会在放学路上询问孩子：“我漂亮吗？”若回答“漂亮”，她便摘下口罩，露出裂到耳根的笑容。",
      "故事还有“喜欢”或“普通”等应对版本，并伴随大量地方变体。它未必对应某个真实事件，却准确借用了陌生人、上下学道路与外貌焦虑等日常经验，因此成为日本都市怪谈的经典样本。"
    ],
    note: "流传高峰在 1979 年，以岐阜、爱知一带最集中；媒体与儿童间的口头传播共同放大了故事。"
  },
  {
    id: "niulang-zhinv",
    number: "11",
    title: "牛郎织女",
    titleAlt: "The Cowherd and the Weaver Girl",
    category: "myth",
    area: "east-asia",
    country: "中国",
    location: "沂源 · 山东省",
    region: "华北",
    longitude: 118.17,
    latitude: 36.18,
    period: "中国民间传说",
    lead: "一条银河隔开相爱的人，也留下每年一次的相会。",
    story: [
      "织女在天上织云锦，牛郎在人间放牛。两人结为夫妻后，织女停下织机，引来天帝王母的责罚。她被带回天河另一侧，牛郎披上老牛留下的牛皮追赶，却被银河隔开。",
      "喜鹊被两人的哭声感动，每年七月初七搭成鹊桥，让他们在银河上短暂相会。七夕、乞巧和观星习俗因此彼此交织，山东沂源等地也保留着与牛郎织女相关的传说景观。"
    ],
    note: "故事在诗词、戏曲与地方口传中版本众多；七夕节俗并不只来自这一则传说。"
  },
  {
    id: "white-snake",
    number: "12",
    title: "白蛇传",
    titleAlt: "The Legend of the White Snake",
    category: "folk",
    area: "east-asia",
    country: "中国",
    location: "西湖 · 杭州",
    region: "江南",
    longitude: 120.15,
    latitude: 30.24,
    period: "民间传说 / 戏曲",
    lead: "断桥的一场雨，让化为人形的白蛇走进了人间。",
    story: [
      "白素贞与小青化作女子游历杭州，在西湖断桥借伞相识许仙。白素贞与许仙成婚后，金山寺法海认定她是蛇妖，屡次设法拆散两人，并把她镇在雷峰塔下。",
      "后来的故事又加入水漫金山、许仕林祭塔等情节。白蛇从令人畏惧的异类，逐渐变成追求情感与人间生活的悲剧主人公，西湖、断桥和雷峰塔也因此成为故事最鲜明的地理符号。"
    ],
    note: "白蛇故事在话本、传奇、戏曲和影视中不断改写，人物善恶与结局并不完全固定。"
  },
  {
    id: "meng-jiangnu",
    number: "13",
    title: "孟姜女哭长城",
    titleAlt: "Meng Jiangnü",
    category: "folk",
    area: "east-asia",
    country: "中国",
    location: "山海关 · 河北",
    region: "华北",
    longitude: 119.75,
    latitude: 40.01,
    period: "中国民间传说",
    lead: "一段哭声撼动城墙，也把无名劳役者留在了记忆里。",
    story: [
      "相传孟姜女的丈夫范喜良被征去修筑长城，久无音讯。她千里寻夫，到达边关后才知道丈夫已经死去，尸骨被埋在城墙之下。",
      "孟姜女在城下痛哭，城墙崩裂，露出丈夫遗骨。故事把个人离散与大型工程联系在一起；山海关一带后来修建孟姜女庙，使这则传说有了具体的地方纪念空间。"
    ],
    note: "传说的早期形态可追溯到更古老的“杞梁妻”故事，后世才逐渐与长城和秦代劳役相连。"
  },
  {
    id: "butterfly-lovers",
    number: "14",
    title: "梁山伯与祝英台",
    titleAlt: "The Butterfly Lovers",
    category: "folk",
    area: "east-asia",
    country: "中国",
    location: "上虞 · 浙江",
    region: "江南",
    longitude: 120.87,
    latitude: 30.03,
    period: "中国民间传说",
    lead: "两个无法在人间相守的人，最终化为并飞的蝴蝶。",
    story: [
      "祝英台女扮男装外出求学，与梁山伯同窗三年。分别时她多次暗示自己的身份和心意，梁山伯后来才得知真相，却因门第与婚约阻隔无法迎娶她。",
      "梁山伯病逝后，祝英台在出嫁途中经过他的墓前。墓门忽然开启，她跃入墓中，随后两人化作蝴蝶相伴。上虞、宁波和宜兴等地都保留了与梁祝故事相连的地点。"
    ],
    note: "梁祝在戏曲、音乐和地方叙事中有大量变体，“化蝶”是最具代表性的文学结尾之一。"
  },
  {
    id: "headless-horseman",
    number: "15",
    title: "无头骑士",
    titleAlt: "The Headless Horseman",
    category: "folk",
    area: "north-america",
    country: "美国",
    location: "沉睡谷 · 纽约州",
    region: "哈德逊河谷",
    longitude: -73.86,
    latitude: 41.09,
    period: "19 世纪文学传说",
    lead: "雾中的马蹄声，把人一路赶向无灯的桥头。",
    story: [
      "华盛顿·欧文在 1820 年的《沉睡谷传奇》中写下乡村教师伊卡博德·克莱恩的遭遇。他在万圣节后夜行，遇到一名抱着自己头颅的骑兵，最终在桥边消失。",
      "故事吸收了美国独立战争时期黑森雇佣兵的传闻，也保留了“可能只是情敌恶作剧”的解释空间。沉睡谷至今仍以这条文学路线和万圣节传统闻名。"
    ],
    note: "无头骑士并非纯粹口传古神话，而是欧文在欧洲民间母题基础上创作的文学故事。"
  },
  {
    id: "mothman",
    number: "16",
    title: "天蛾人",
    titleAlt: "Mothman",
    category: "urban",
    area: "north-america",
    country: "美国",
    location: "波因特普莱森特 · 西弗吉尼亚州",
    region: "阿巴拉契亚",
    longitude: -82.14,
    latitude: 38.84,
    period: "1966—1967 年",
    lead: "红色眼睛的巨影，被一些人视作灾难来临前的预兆。",
    story: [
      "1966 年末，西弗吉尼亚州波因特普莱森特一带开始流传有人目击带翼巨影，媒体很快以“天蛾人”称呼它。当地还出现了牲畜异常、陌生人出现和车辆追逐等传闻。",
      "1967 年银桥倒塌事故发生后，天蛾人与灾难预兆的联系被进一步放大。后来的书籍、电影和博物馆持续塑造这一形象，使它从地方目击事件变成全球知名的现代怪物传说。"
    ],
    note: "没有可靠证据证明天蛾人存在；它的传播与媒体报道、地方记忆和银桥事故紧密相连。"
  },
  {
    id: "la-llorona",
    number: "17",
    title: "哭泣女人",
    titleAlt: "La Llorona",
    category: "folk",
    area: "north-america",
    country: "美国 / 墨西哥",
    location: "格兰德河 · 美墨边境",
    region: "西南边境",
    longitude: -106.49,
    latitude: 31.76,
    period: "西语美洲口传",
    lead: "河边的哭声，让她不断寻找已经失去的孩子。",
    story: [
      "La Llorona 通常被描述为在夜里沿河哭泣的女子。最常见的版本中，她因嫉妒或绝望伤害了自己的孩子，清醒后投入水中，从此灵魂不得安宁。",
      "不同地区对她的身世、孩子数量与是否害人有不同讲法。拉丁美洲与美墨边境的家庭常把它讲成夜间外出警示；故事也承载殖民历史、家庭悲剧与母职焦虑等复杂主题。"
    ],
    note: "La Llorona 在墨西哥、美国西南部和更广泛西语美洲地区都有变体，不宜简化为单一固定版本。"
  },
  {
    id: "anansi",
    number: "18",
    title: "阿南西",
    titleAlt: "Anansi",
    category: "myth",
    area: "africa",
    country: "加纳",
    location: "阿散蒂地区",
    region: "西非",
    longitude: -1.57,
    latitude: 6.68,
    period: "阿坎口头传统",
    lead: "一只小蜘蛛用机智取得故事，也把故事带给了世界。",
    story: [
      "在阿坎人的叙事中，阿南西是拥有语言和计谋的蜘蛛。它常以小博大，用欺骗、交易和语言游戏取得食物、财富或名声，也会因为贪心而落入自己设计的陷阱。",
      "一则著名故事里，阿南西替天空之神 Nyame 完成困难任务，换来了世间所有故事的所有权。跨大西洋奴隶贸易把蜘蛛故事带到加勒比和美洲，阿南西也化成 Anancy、Brer Rabbit 等不同形象。"
    ],
    note: "阿南西兼具神性、骗子与讲述者属性，故事的具体结构随阿坎及非洲侨民社群而变化。"
  },
  {
    id: "mami-wata",
    number: "19",
    title: "玛米·瓦塔",
    titleAlt: "Mami Wata",
    category: "myth",
    area: "africa",
    country: "尼日利亚",
    location: "尼日尔河三角洲",
    region: "西非",
    longitude: 7.05,
    latitude: 4.82,
    period: "西非水神信仰",
    lead: "她带来财富与疗愈，也可能索取无法偿还的代价。",
    story: [
      "玛米·瓦塔常被描绘为拥有鱼尾或巨蛇相伴的水中女性。她与水域、商贸、疾病疗愈和财富联系在一起；相信她的人会通过祭礼、梦境与专门的祭司建立关系。",
      "她的形象在尼日尔河三角洲、西非沿海以及大西洋彼岸的非洲侨民社群中持续变化。殖民贸易带来的外来图像也进入她的视觉传统，使她成为研究宗教交流与海上世界的重要母题。"
    ],
    note: "Mami Wata 不是单一民族或单一文本中的固定神祇，而是一组跨区域、不断变化的水灵信仰。"
  },
  {
    id: "grootslang",
    number: "20",
    title: "格鲁特兰",
    titleAlt: "Grootslang",
    category: "folk",
    area: "africa",
    country: "南非",
    location: "里赫特斯费尔德 · 北开普省",
    region: "南部非洲",
    longitude: 17.2,
    latitude: -28.3,
    period: "南非地方传说",
    lead: "地底洞穴中的巨蛇，守护着钻石与失落的水源。",
    story: [
      "格鲁特兰被描述为拥有大象身体与巨蛇特征的古老生物，名称在南非荷兰语中意为“大蛇”。流传最广的版本把它放在奥兰治河形成的深洞和里赫特斯费尔德山地。",
      "故事称它诱骗其他动物进入洞穴，又因过于庞大和危险被囚禁在地下。后世叙事把格鲁特兰、钻石宝藏与洞穴探险联系起来，使它成为南非最具地方色彩的怪物传说之一。"
    ],
    note: "格鲁特兰主要通过地方传闻、旅游叙事和现代怪物文学传播，缺乏统一的历史文本。"
  }
];

export function getLegendCategory(id) {
  return legendCategories.find((category) => category.id === id);
}
