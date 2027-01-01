const CLANS = {
  ding: {
    id: "ding", name: "定心拳", seed: "#1 守擂魔王", color: "#ffc041",
    badge: "assets/badges/ding.webp", mentor: "uma", ace: "dingyi",
    finalsProb: 100.0, champProb: 66.5,
    trait: "二年級全場最強（丁義 1704 MR 宗師＋小亮 1603 MR 高階大師）、一年級全線無短板，坐擁決賽守擂優勢。"
  },
  mou: {
    id: "mou", name: "詭鬪謀", seed: "#2 頭號挑戰者", color: "#45c3ff",
    badge: "assets/badges/mou.webp", mentor: "rb", ace: "aru",
    finalsProb: 68.9, champProb: 28.2,
    trait: "一年級雙核（啊路 5-1＋小六 5-1）全場最深，唯一曾在循環賽雙殺定心拳的門派！"
  },
  su: {
    id: "su", name: "速雲步", seed: "#3 爆發黑馬", color: "#c47eff",
    badge: "assets/badges/su.webp", mentor: "danshui", ace: "huochai",
    finalsProb: 20.0, champProb: 4.0,
    trait: "EP.04 最大反彈隊！火柴循環賽 6-0 不敗核彈，搭獅子丸具備「雙大將 4:3」強殺公式。"
  },
  xin: {
    id: "xin", name: "心奧流", seed: "#4 奇蹟逆轉隊", color: "#ff5562",
    badge: "assets/badges/xin.webp", mentor: "keelung", ace: "huanyue",
    finalsProb: 11.2, champProb: 1.4,
    trait: "二年級雙強（幻月＋起舒）扛壓能力極強，靠後選權吃滿二年級 3 分＋実Hitomi 偷 1 分翻盤！"
  }
};

const PLAYERS = [
  // Mentors
  { id: "uma", name: "UMA", clan: "ding", role: "導師", grade: 0, char: "Juri", ctrl: "C", rank: "Capcom Cup X 冠軍", rankScore: 2200, sprite: "assets/sprites/uma.webp", total: "導師", totalRate: null, rr: "-", rrRate: null, kof: "-", badge: "定心拳總教練" },
  { id: "rb", name: "RB", clan: "mou", role: "導師", grade: 0, char: "全能智將", ctrl: "C", rank: "傳奇格鬥名師", rankScore: 2200, sprite: "assets/sprites/rb.webp", total: "導師", totalRate: null, rr: "-", rrRate: null, kof: "-", badge: "詭鬪謀總教練" },
  { id: "danshui", name: "野生的淡水人", clan: "su", role: "導師", grade: 0, char: "快打導師", ctrl: "C", rank: "頂尖實戰派", rankScore: 2200, sprite: "assets/sprites/danshui.webp", total: "導師", totalRate: null, rr: "-", rrRate: null, kof: "-", badge: "速雲步總教練" },
  { id: "keelung", name: "基隆東", clan: "xin", role: "導師", grade: 0, char: "熱血導師", ctrl: "C", rank: "格鬥圈老大哥", rankScore: 2200, sprite: "assets/sprites/keelung.webp", total: "導師", totalRate: null, rr: "-", rrRate: null, kof: "-", badge: "心奧流總教練" },

  // 定心拳 Students
  { id: "dingyi", name: "丁義", clan: "ding", role: "二年級（大師兄）", grade: 2, char: "路克", ctrl: "M", rank: "宗師 Grand Master (1,704 MR)", rankScore: 1704, sprite: "assets/sprites/dingyi.webp", total: "11-5", totalRate: 68.8, rr: "5-1", rrRate: 83.3, kof: "6-4", badge: "1704 MR 宗師王牌" },
  { id: "xiaoliang", name: "小亮", clan: "ding", role: "二年級（二師兄）", grade: 2, char: "C. Viper", ctrl: "C", rank: "高階大師 (1,603 MR)", rankScore: 1603, sprite: "assets/sprites/xiaoliang.webp", total: "5-8", totalRate: 38.5, rr: "4-2", rrRate: 66.7, kof: "1-6", badge: "突破 1600 高階大師" },
  { id: "qili", name: "齊力", clan: "ding", role: "一年級（師弟妹）", grade: 1, char: "英格麗特", ctrl: "M", rank: "大師 (1,415 MR)", rankScore: 1415, sprite: "assets/sprites/qili.webp", total: "10-3", totalRate: 76.9, rr: "4-2", rrRate: 66.7, kof: "6-1", badge: "全聯盟總勝率 #1" },
  { id: "kirali", name: "煌Kirali", clan: "ding", role: "一年級（師弟妹）", grade: 1, char: "Arjun", ctrl: "C", rank: "鑽石 3 (22,387 LP)", rankScore: 1224, sprite: "assets/sprites/kirali.webp", total: "10-7", totalRate: 58.8, rr: "3-3", rrRate: 50.0, kof: "7-4", badge: "高階鑽石穩定輸出" },
  { id: "linqin", name: "林檎", clan: "ding", role: "一年級（師弟妹）", grade: 1, char: "Mai", ctrl: "C", rank: "白金 4 (16,600 LP)", rankScore: 1166, sprite: "assets/sprites/linqin.webp", total: "8-8", totalRate: 50.0, rr: "4-2", rrRate: 66.7, kof: "4-6", badge: "循環賽 4-2 奇兵" },

  // 詭鬪謀 Students
  { id: "youtiao", name: "油條", clan: "mou", role: "二年級（大師兄）", grade: 2, char: "A.K.I.", ctrl: "C", rank: "大師 (1,577 MR)", rankScore: 1577, sprite: "assets/sprites/youtiao.webp", total: "6-9", totalRate: 40.0, rr: "2-4", rrRate: 33.3, kof: "4-5", badge: "曾斬落榜首丁義" },
  { id: "youwu", name: "悠五", clan: "mou", role: "二年級（二師兄）", grade: 2, char: "C. Viper", ctrl: "C", rank: "大師 (1,466 MR)", rankScore: 1466, sprite: "assets/sprites/youwu.webp", total: "5-9", totalRate: 35.7, rr: "3-3", rrRate: 50.0, kof: "2-6", badge: "大師級穩守中堅" },
  { id: "aru", name: "啊路", clan: "mou", role: "一年級（師弟妹）", grade: 1, char: "Dee Jay", ctrl: "C", rank: "鑽石 2 (20,832 LP)", rankScore: 1208, sprite: "assets/sprites/aru.webp", total: "12-6", totalRate: 66.7, rr: "5-1", rrRate: 83.3, kof: "7-5", badge: "手轉三氣・大將 5-0" },
  { id: "xiaoliu", name: "小六", clan: "mou", role: "一年級（師弟妹）", grade: 1, char: "瑪麗莎", ctrl: "C", rank: "鑽石 2 (21,130 LP)", rankScore: 1211, sprite: "assets/sprites/xiaoliu.webp", total: "9-5", totalRate: 64.3, rr: "5-1", rrRate: 83.3, kof: "4-4", badge: "暴力重拳 5-1" },
  { id: "doudou", name: "豆豆", clan: "mou", role: "一年級（師弟妹）", grade: 1, char: "英格麗特", ctrl: "M", rank: "鑽石 2 (20,479 LP)", rankScore: 1205, sprite: "assets/sprites/doudou.webp", total: "6-6", totalRate: 50.0, rr: "2-4", rrRate: 33.3, kof: "4-2", badge: "鑽二戰術前鋒" },

  // 速雲步 Students
  { id: "shiziwan", name: "獅子丸", clan: "su", role: "二年級（大師兄）", grade: 2, char: "Jamie", ctrl: "C", rank: "大師 (1,574 MR)", rankScore: 1574, sprite: "assets/sprites/shiziwan.webp", total: "6-7", totalRate: 46.2, rr: "2-4", rrRate: 33.3, kof: "4-3", badge: "1574 MR 加賽英雄" },
  { id: "qingyu", name: "清玉", clan: "su", role: "二年級（二師兄）", grade: 2, char: "路克", ctrl: "C", rank: "鑽石 3 (21,790 LP)", rankScore: 1218, sprite: "assets/sprites/qingyu.webp", total: "6-11", totalRate: 35.3, rr: "1-5", rrRate: 16.7, kof: "5-6", badge: "EP.04 曾爆冷贏小亮" },
  { id: "huochai", name: "火柴", clan: "su", role: "一年級（師弟妹）", grade: 1, char: "Juri", ctrl: "M", rank: "白金 4 (16,814 LP)", rankScore: 1168, sprite: "assets/sprites/huochai.webp", total: "12-5", totalRate: 70.6, rr: "6-0", rrRate: 100.0, kof: "6-5", badge: "循環賽 6-0 不敗核彈" },
  { id: "wenwen", name: "紋紋", clan: "su", role: "一年級（師弟妹）", grade: 1, char: "C. Viper", ctrl: "C", rank: "鑽石 2 (21,340 LP)", rankScore: 1213, sprite: "assets/sprites/wenwen.webp", total: "3-8", totalRate: 27.3, rr: "2-4", rrRate: 33.3, kof: "1-4", badge: "EP.04 狀態火燙" },
  { id: "idoce", name: "IDOCE", clan: "su", role: "一年級（師弟妹）", grade: 1, char: "Ed", ctrl: "C", rank: "鑽石 2 (20,740 LP)", rankScore: 1207, sprite: "assets/sprites/idoce.webp", total: "7-9", totalRate: 43.8, rr: "1-5", rrRate: 16.7, kof: "6-4", badge: "連升四階潛力股" },

  // 心奧流 Students
  { id: "huanyue", name: "幻月", clan: "xin", role: "二年級（大師兄）", grade: 2, char: "金柏莉", ctrl: "M", rank: "大師 (1,473 MR)", rankScore: 1473, sprite: "assets/sprites/huanyue.webp", total: "9-3", totalRate: 75.0, rr: "3-3", rrRate: 50.0, kof: "6-0", badge: "KOF 6-0 全勝紀錄" },
  { id: "qishu", name: "起舒", clan: "xin", role: "二年級（二師兄）", grade: 2, char: "肯", ctrl: "M", rank: "大師 (1,368 MR)", rankScore: 1368, sprite: "assets/sprites/qishu.webp", total: "10-6", totalRate: 62.5, rr: "4-2", rrRate: 66.7, kof: "6-4", badge: "超穩二師兄 66.7%" },
  { id: "hitomi", name: "実Hitomi", clan: "xin", role: "一年級（師弟妹）", grade: 1, char: "JP", ctrl: "C", rank: "白金 5 (17,914 LP)", rankScore: 1179, sprite: "assets/sprites/hitomi.webp", total: "4-8", totalRate: 33.3, rr: "3-3", rrRate: 50.0, kof: "1-5", badge: "升上白金 5・心奧王牌" },
  { id: "peilei", name: "珮蕾", clan: "xin", role: "一年級（師弟妹）", grade: 1, char: "Lily", ctrl: "M", rank: "白金 1 (13,379 LP)", rankScore: 1134, sprite: "assets/sprites/peilei.webp", total: "3-11", totalRate: 21.4, rr: "1-5", rrRate: 16.7, kof: "2-6", badge: "抗壓前鋒奇兵" },
  { id: "hailier", name: "海莉兒", clan: "xin", role: "一年級（師弟妹）", grade: 1, char: "C. Viper", ctrl: "C", rank: "白金 1 (13,011 LP)", rankScore: 1130, sprite: "assets/sprites/hailier.webp", total: "3-11", totalRate: 21.4, rr: "0-6", rrRate: 0.0, kof: "3-5", badge: "戰術先發探路" }
];

const PLAYER_BY_ID = Object.fromEntries(PLAYERS.map(p => [p.id, p]));

// Exact calibrated pairwise win probabilities (left player win %) from EP.05 model
const PAIR_WIN = {
  // 速雲步 vs 心奧流
  "shiziwan|qishu": 60.7, "shiziwan|huanyue": 43.7, "qingyu|huanyue": 13.3, "qingyu|qishu": 13.0,
  "huochai|hitomi": 78.0, "huochai|peilei": 89.5, "huochai|hailier": 95.4,
  "wenwen|hitomi": 47.0, "wenwen|peilei": 63.8, "wenwen|hailier": 81.0,
  "idoce|hitomi": 20.8, "idoce|peilei": 53.0, "idoce|hailier": 67.7,

  // 詭鬪謀 vs 速雲步
  "youtiao|shiziwan": 50.0, "youwu|shiziwan": 39.5, "youtiao|qingyu": 82.3, "youwu|qingyu": 83.1,
  "aru|huochai": 35.0, "xiaoliu|huochai": 43.8, "doudou|huochai": 15.8,
  "aru|idoce": 88.3, "xiaoliu|idoce": 86.1, "doudou|idoce": 54.2,
  "aru|wenwen": 75.0, "xiaoliu|wenwen": 67.8, "doudou|wenwen": 48.7,

  // 詭鬪謀 vs 心奧流
  "youtiao|huanyue": 28.3, "youtiao|qishu": 51.9, "youwu|huanyue": 31.2, "youwu|qishu": 44.0,
  "aru|hitomi": 72.7, "xiaoliu|hitomi": 78.3, "doudou|hitomi": 37.4,
  "aru|peilei": 88.5, "xiaoliu|peilei": 87.0, "doudou|peilei": 68.9,
  "aru|hailier": 93.5, "xiaoliu|hailier": 92.0, "doudou|hailier": 83.8,

  // 定心拳 vs 詭鬪謀
  "dingyi|youtiao": 68.6, "dingyi|youwu": 83.3, "xiaoliang|youtiao": 52.0, "xiaoliang|youwu": 73.9,
  "qili|aru": 30.1, "qili|xiaoliu": 42.4, "qili|doudou": 70.9,
  "kirali|aru": 33.6, "kirali|xiaoliu": 26.8, "kirali|doudou": 68.7,
  "linqin|aru": 34.6, "linqin|xiaoliu": 27.5, "linqin|doudou": 51.3,

  // 定心拳 vs 速雲步
  "dingyi|shiziwan": 84.0, "dingyi|qingyu": 92.9, "xiaoliang|shiziwan": 51.9, "xiaoliang|qingyu": 73.1,
  "qili|huochai": 36.5, "linqin|huochai": 28.4, "kirali|huochai": 19.1,
  "qili|wenwen": 75.3, "linqin|wenwen": 65.5, "kirali|wenwen": 60.5,
  "qili|idoce": 85.6, "linqin|idoce": 79.2, "kirali|idoce": 75.9,

  // 定心拳 vs 心奧流
  "dingyi|huanyue": 79.1, "dingyi|qishu": 78.1, "xiaoliang|huanyue": 42.8, "xiaoliang|qishu": 52.7,
  "qili|hitomi": 73.2, "linqin|hitomi": 58.6, "kirali|hitomi": 65.3,
  "qili|peilei": 85.2, "linqin|peilei": 77.9, "kirali|peilei": 81.5,
  "qili|hailier": 91.9, "linqin|hailier": 86.8, "kirali|hailier": 89.2
};

// Personal sandbox weights (Log-Odds Elo adjustment)
const FORM_LEVELS = [
  { val: 0,    label: "➖ 正常 (0)",       cls: "" },
  { val: 60,   label: "🔥 手感佳 (+60)",   cls: "pos" },
  { val: 120,  label: "🔥🔥 爆氣 (+120)",  cls: "pos" },
  { val: -60,  label: "❄️ 緊繃 (-60)",    cls: "neg" },
  { val: -120, label: "🧊 低潮 (-120)",   cls: "neg" }
];
let userWeights = { rankWeight: 0, upsetFactor: 0, forms: {} };

function hasCustomWeights() {
  if (userWeights.rankWeight > 0 || userWeights.upsetFactor > 0) return true;
  return Object.values(userWeights.forms).some(v => v !== 0);
}

function basePairWin(idA, idB) {
  if (idA === idB) return 50.0;
  const k1 = `${idA}|${idB}`;
  if (k1 in PAIR_WIN) return PAIR_WIN[k1];
  const k2 = `${idB}|${idA}`;
  if (k2 in PAIR_WIN) return +(100 - PAIR_WIN[k2]).toFixed(1);
  return 50.0;
}

function getPairWin(idA, idB) {
  const raw = basePairWin(idA, idB);
  if (!hasCustomWeights() || idA === idB) return raw;
  const p = Math.min(0.985, Math.max(0.015, raw / 100));
  const baseElo = 400 * Math.log10(p / (1 - p));
  const pA = PLAYER_BY_ID[idA], pB = PLAYER_BY_ID[idB];
  const rankDelta = (pA && pB) ? (userWeights.rankWeight / 100) * (pA.rankScore - pB.rankScore) * 0.55 : 0;
  const formDelta = (userWeights.forms[idA] || 0) - (userWeights.forms[idB] || 0);
  const scale = 1 - (userWeights.upsetFactor / 100);
  const adjElo = (baseElo + rankDelta + formDelta) * scale;
  const out = 100 / (1 + Math.pow(10, -adjElo / 400));
  return +Math.min(97.0, Math.max(3.0, out)).toFixed(1);
}

const MATCHUPS = [
  {
    id: "r1", tab: "R1 首輪：速雲步 vs 心奧流",
    left: "su", right: "xin", leftPct: 56.1, rightPct: 43.9,
    expScore: "3.75 - 3.25", history: "歷史 BO3：7 - 7 平手（EP.03 心奧流 5-2、EP.04 速雲步 5-2＋加賽獅子丸勝）",
    keys: [
      "獅子丸 vs 起舒 60.7%", "獅子丸 vs 幻月 43.7%", "清玉 vs 幻月/起舒 13%",
      "火柴 vs 実Hitomi 78.0%", "火柴 vs 珮蕾 89.5%", "紋紋 vs 海莉兒 81.0%"
    ],
    leftTitle: "速雲步（#3 高種子 56.1%）致勝策略",
    leftSteps: [
      "盲交一年級前鋒派「IDOCE」：絕不浪費火柴在 1 分場，撞到海莉兒 (67.7%) 或珮蕾 (53.0%) 直接賺翻。",
      "必搶「一年級後選權」：把 6-0 核彈「火柴」鎖死在 2 分大將位，再派紋紋抓海莉兒 (81%)／珮蕾 (63.8%)，一年級保底 3～4 分。",
      "二年級排清玉前鋒 (1 分)＋獅子丸大將 (2 分)，逼心奧流不敢放起舒打大將。"
    ],
    rightTitle: "心奧流（#4 低種子 43.9%）3:4 偷勝策略",
    rightSteps: [
      "盲交一年級前鋒派「海莉兒」先發探路，把一年級王牌「実Hitomi」留到後段關鍵局搶分。",
      "運用「二年級後選權」全吃 3 分：起舒前鋒 vs 清玉 (87.0%)＋幻月大將 vs 獅子丸 (56.3%)。",
      "只要二年級拿滿 3 分，一年級只需実Hitomi 避開火柴、抓到 IDOCE (79.2%) 或紋紋 (53.0%) 偷 1 分即可 4-3 晉級！"
    ]
  },
  {
    id: "r2a", tab: "R2-A：詭鬪謀 vs 速雲步",
    left: "mou", right: "su", leftPct: 64.4, rightPct: 35.6,
    expScore: "4.06 - 2.94", history: "歷史 BO3：詭鬪謀 8 - 6 速雲步（EP.03 5-2、EP.04 速雲步 4-3 反勝）",
    keys: [
      "油條 vs 獅子丸 50.0%", "悠五 vs 清玉 83.1%", "啊路 vs 火柴 35.0%",
      "小六 vs 火柴 43.8%", "啊路 vs IDOCE 88.3%", "啊路 vs 紋紋 75.0%"
    ],
    leftTitle: "詭鬪謀（#2 高種子 64.4%）致勝策略",
    leftSteps: [
      "盲交一年級前鋒派「豆豆」：撞到火柴只掉 1 分，打 IDOCE (54.2%)／紋紋 (48.7%) 也有五五波。",
      "搶「一年級後選權」防爆冷：讓啊路 (大將 5-0) 避開火柴，放 2 分大將穩吃 IDOCE (88.3%) 或紋紋 (75.0%)，直接抵銷火柴威脅！",
      "二年級派悠五前鋒抓清玉 (83.1%)＋油條大將扛獅子丸 (50.0%)，保底 1 分、贏就 3 分帶走。"
    ],
    rightTitle: "速雲步（#3 低種子 35.6%）雙大將爆冷公式",
    rightSteps: [
      "盲交一年級前鋒派「IDOCE」，保留火柴＋紋紋在後段發揮。",
      "運用「二年級後選權」抓 2 分：清玉前鋒力拚搶分，同時把獅子丸保留在 2 分大將直球對決油條 (50.0%，EP.04 曾 2-0 橫掃)。",
      "火柴 2 分大將對啊路 (65.0%)／小六 (56.2%) 全佔優！「火柴 2 分＋獅子丸 2 分 ＝ 直接 4-3 帶走詭鬪謀！」"
    ]
  },
  {
    id: "r2b", tab: "R2-B：詭鬪謀 vs 心奧流",
    left: "mou", right: "xin", leftPct: 74.6, rightPct: 25.4,
    expScore: "4.36 - 2.64", history: "歷史 BO3：詭鬪謀 8 - 6 心奧流（EP.03 4-3、EP.04 4-3，兩次都只差 1 分！）",
    keys: [
      "油條 vs 幻月 28.3%", "油條 vs 起舒 51.9%", "悠五 vs 起舒 44.0%",
      "啊路/小六 vs 実Hitomi 73–78%", "豆豆 vs 実Hitomi 37.4%", "豆豆 vs 珮蕾/海莉兒 69–84%"
    ],
    leftTitle: "詭鬪謀（#2 高種子 74.6%）致勝策略",
    leftSteps: [
      "盲交一年級前鋒派豆豆或小六；搶「一年級後選權」，確保啊路＋小六穩吃一年級中堅＋大將共 3 分。",
      "二年級主動錯位止血：派「油條前鋒 (1 分)＋悠五大將 (2 分)」，逼心奧流無法用幻月連吃油條 2 分。",
      "讓油條去跟起舒打 51.9% 五五波偷關鍵 1 分，直接終結懸念！"
    ],
    rightTitle: "心奧流（#4 低種子 25.4%）4-3 復仇劇本",
    rightSteps: [
      "前兩次交手都僅 3-4 惜敗！心奧流在二年級擁有全面對位優勢。",
      "用「二年級後選權」鎖死 3 分：幻月大將抓油條 (71.7%) 或悠五 (68.8%)，起舒前鋒吃下剩餘一人。",
      "一年級唯一突破口：「実Hitomi 抓豆豆 (62.6% 優勢)」！只要盲交剛好撞到豆豆拿 1 分，就是 4-3 復仇晉級！"
    ]
  },
  {
    id: "r3a", tab: "🔥 R3-A 總決賽：定心拳 vs 詭鬪謀",
    left: "ding", right: "mou", leftPct: 59.1, rightPct: 40.9,
    expScore: "3.81 - 3.19", history: "歷史 BO3：詭鬪謀 9 - 5 雙殺定心拳（EP.03 4-3、EP.04 5-2）",
    keys: [
      "丁義 vs 油條 68.6%", "丁義 vs 悠五 83.3%", "小亮 vs 悠五 73.9%", "小亮 vs 油條 52.0%",
      "齊力 vs 豆豆 70.9%", "齊力 vs 啊路 30.1%", "煌Kirali vs 小六 26.8%"
    ],
    leftTitle: "定心拳（#1 守擂 59.1%）致勝策略",
    leftSteps: [
      "盲交一年級前鋒派「林檎」：對豆豆 51.3%，撞到啊路／小六也只掉 1 分，完整保留齊力＋煌Kirali。",
      "必搶「一年級後選權」：二年級不管怎麼對位，小亮 vs 悠五 (73.9%)＋丁義 vs 油條 (68.6%) 均佔絕對優勢。",
      "用後選權讓齊力精準避開天敵啊路 (30.1%)，直接去吃豆豆 (70.9%)，只要一年級拿 2 分總分立刻破 4！"
    ],
    rightTitle: "詭鬪謀（#2 挑戰 40.9%）三殺奪冠策略",
    rightSteps: [
      "盲交一年級前鋒派「豆豆」先發搶開局，確保後段「啊路＋小六」雙核全壓中堅 (1 分)＋大將 (2 分) 強取 3 分！",
      "二年級保守路線：悠五前鋒＋油條大將，只要油條像 EP.04 一樣再斬丁義一次，就直接 4-3 或 5-2 奪冠。",
      "奇兵錯位路線：若定心拳把小亮放 2 分大將，立刻派油條大將反抓小亮（48.0% 五五波），勝率大幅提升！"
    ]
  },
  {
    id: "r3b", tab: "R3-B：定心拳 vs 速雲步",
    left: "ding", right: "su", leftPct: 80.2, rightPct: 19.8,
    expScore: "4.63 - 2.37", history: "歷史 BO3：定心拳 11 - 3 速雲步（EP.03 6-1、EP.04 5-2）",
    keys: [
      "丁義 vs 獅子丸 84.0%", "丁義 vs 清玉 92.9%", "小亮 vs 獅子丸 51.9%",
      "火柴 vs 齊力/林檎/Kirali 63–81%", "定心一年級 vs 紋紋/IDOCE 60–86%"
    ],
    leftTitle: "定心拳（#1 守擂 80.2%）致勝策略",
    leftSteps: [
      "優先搶「二年級後選權」：排小亮前鋒 vs 獅子丸 (51.9%)＋丁義大將 vs 清玉 (92.9%)，期望高達 2.38/3 分。",
      "直接鎖死 2 分大將，不給獅子丸任何抓 2 分的空間。",
      "一年級就算讓火柴拿 2 分，齊力＋林檎＋煌Kirali 從 IDOCE 與紋紋手上穩吃 2 分即奪冠！"
    ],
    rightTitle: "速雲步（#3 穿二 19.8%）極限封神劇本",
    rightSteps: [
      "核心 2 分：火柴穩壓一年級大將，對齊力 (63.5%)、林檎 (71.6%)、煌Kirali (80.9%) 全佔優！",
      "劇本 A（抓二年級錯位）：若定心拳把小亮放 2 分大將，立刻派獅子丸大將拼 48.1% 五五波，火柴 2＋獅子丸 2＝直接 4 分！",
      "劇本 B（EP.04 奇蹟重演）：清玉再爆冷贏小亮 1 分＋紋紋偷林檎／煌Kirali 1 分 ＝ 4-3 逆天封王！"
    ]
  },
  {
    id: "r3c", tab: "R3-C：定心拳 vs 心奧流",
    left: "ding", right: "xin", leftPct: 87.9, rightPct: 12.1,
    expScore: "5.15 - 1.85", history: "歷史 BO3：定心拳 13 - 1 心奧流（EP.03 7-0、EP.04 6-1）",
    keys: [
      "丁義 vs 幻月 79.1%", "丁義 vs 起舒 78.1%", "小亮 vs 幻月 42.8%",
      "小亮 vs 起舒 52.7%", "齊力 vs 実Hitomi 73.2%", "定心一年級 vs 珮蕾/海莉兒 78–92%"
    ],
    leftTitle: "定心拳（#1 守擂 87.9%）致勝策略",
    leftSteps: [
      "搶「一年級後選權」：齊力、林檎、煌Kirali 對心奧流全線 58%～92% 優勢，幾乎穩拿 3～4 分。",
      "二年級只要丁義穩拿 2 分大將（對幻月／起舒均約 78–79%），即使小亮掉 1 分仍以 5-2 或 6-1 封王。"
    ],
    rightTitle: "心奧流（#4 一穿三 12.1%）奇蹟奪冠公式",
    rightSteps: [
      "條件一（二年級全拿 3 分）：利用二年級後選權，排「起舒前鋒 vs 小亮」（EP.04 剛 2-1 贏過）＋「幻月大將 vs 丁義」（兩次 1-2 惜敗，只差臨門一腳！）。",
      "若定心拳把小亮放 2 分大將，立刻用幻月大將反抓小亮 (57.2% 佔優) 先搶 2 分！",
      "條件二（一年級偷 1 分）：盲交派実Hitomi 撞林檎 (41.4%) 或煌Kirali (34.7%)，達成「幻月 2＋起舒 1＋実Hitomi 1 ＝ 4-3 史上最大冷門」！"
    ]
  }
];

// Default recommended lineups per clan: [g1_f, g2_f, g1_m, g2_a, g1_a]
const BEST_LINEUP = {
  ding: ["linqin", "xiaoliang", "kirali", "dingyi", "qili"],
  mou:  ["doudou", "youwu", "xiaoliu", "youtiao", "aru"],
  su:   ["idoce", "qingyu", "wenwen", "shiziwan", "huochai"],
  xin:  ["hailier", "qishu", "peilei", "huanyue", "hitomi"]
};

const SLOT_DEFS = [
  { label: "一年級前鋒", pts: 1, grade: 1 },
  { label: "二年級前鋒", pts: 1, grade: 2 },
  { label: "一年級中堅", pts: 1, grade: 1 },
  { label: "二年級大將", pts: 2, grade: 2 },
  { label: "一年級大將", pts: 2, grade: 1 }
];

// ==================== 1. RENDER CLAN ODDS ====================
function renderClanOdds() {
  const grid = document.getElementById("clanOddsGrid");
  grid.innerHTML = Object.values(CLANS).map((c, idx) => {
    const m = PLAYER_BY_ID[c.mentor];
    const a = PLAYER_BY_ID[c.ace];
    return `
      <article class="odds-card ${idx === 0 ? "is-leader" : ""}">
        <div class="odds-top">
          <img class="odds-badge" src="${c.badge}" alt="${c.name}隊徽" />
          <div>
            <div class="odds-seed">${c.seed}</div>
            <div class="odds-name">${c.name}</div>
          </div>
        </div>
        <div class="odds-sprites">
          <img src="${m.sprite}" alt="${m.name}" title="導師：${m.name}" />
          <img class="ace-spr" src="${a.sprite}" alt="${a.name}" title="代表王牌：${a.name}" />
        </div>
        <div>
          <div class="odds-stat-row">
            <span class="muted">奪冠機率</span>
            <span class="odds-big">${c.champProb.toFixed(1)}%</span>
          </div>
          <div class="odds-bar"><span style="width:${c.champProb}%"></span></div>
          <div class="odds-stat-row" style="margin-top:8px;font-size:0.84rem;">
            <span class="muted">晉級決賽機率</span>
            <strong>${c.finalsProb.toFixed(1)}%</strong>
          </div>
        </div>
        <p class="odds-trait">${c.trait}</p>
      </article>
    `;
  }).join("");
}

// ==================== 2. RENDER SIX MATCHUPS ====================
let activeMatchupId = MATCHUPS[0].id;
function renderMatchups() {
  const tabs = document.getElementById("matchupTabs");
  tabs.innerHTML = MATCHUPS.map(m => `
    <button class="m-tab ${m.id === activeMatchupId ? "active" : ""}" data-id="${m.id}" type="button">${m.tab}</button>
  `).join("");
  tabs.querySelectorAll(".m-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeMatchupId = btn.dataset.id;
      renderMatchups();
    });
  });

  const m = MATCHUPS.find(x => x.id === activeMatchupId);
  const L = CLANS[m.left], R = CLANS[m.right];
  const lm = PLAYER_BY_ID[L.mentor], la = PLAYER_BY_ID[L.ace];
  const rm = PLAYER_BY_ID[R.mentor], ra = PLAYER_BY_ID[R.ace];

  document.getElementById("matchupPanel").innerHTML = `
    <div class="m-stage">
      <div class="m-side">
        <div class="m-side-sprites">
          <img src="${lm.sprite}" alt="${lm.name}" />
          <img src="${la.sprite}" alt="${la.name}" />
        </div>
        <div class="m-side-info">
          <img class="m-badge" src="${L.badge}" alt="${L.name}" />
          <div class="m-side-name">${L.name}</div>
          <div class="m-side-pct fav">${m.leftPct.toFixed(1)}%</div>
        </div>
      </div>

      <div class="m-center">
        <div class="m-vs">VS</div>
        <div class="m-exp">預期比分 ${m.expScore}</div>
        <div class="m-hist">${m.history}</div>
      </div>

      <div class="m-side right">
        <div class="m-side-sprites">
          <img src="${ra.sprite}" alt="${ra.name}" />
          <img src="${rm.sprite}" alt="${rm.name}" />
        </div>
        <div class="m-side-info">
          <img class="m-badge" src="${R.badge}" alt="${R.name}" />
          <div class="m-side-name">${R.name}</div>
          <div class="m-side-pct">${m.rightPct.toFixed(1)}%</div>
        </div>
      </div>
    </div>

    <div class="prob-split-bar">
      <span class="bar-left" style="width:${m.leftPct}%"></span>
      <span class="bar-right" style="width:${m.rightPct}%"></span>
    </div>

    <div class="m-keys">
      <h4>關鍵個別對戰校正勝率</h4>
      <div class="key-pills">
        ${m.keys.map(k => `<span class="key-pill">${k}</span>`).join("")}
      </div>
    </div>

    <div class="strat-grid">
      <div class="strat-box fav">
        <h4>${m.leftTitle}</h4>
        <ol>${m.leftSteps.map(s => `<li>${s}</li>`).join("")}</ol>
      </div>
      <div class="strat-box dog">
        <h4>${m.rightTitle}</h4>
        <ol>${m.rightSteps.map(s => `<li>${s}</li>`).join("")}</ol>
      </div>
    </div>

    <div class="m-panel-foot">
      <button id="btnLoadToSim" class="btn btn-primary" type="button">帶入排點模擬器實測「${L.name} vs ${R.name}」→</button>
    </div>
  `;

  document.getElementById("btnLoadToSim").addEventListener("click", () => {
    loadMatchupIntoSim(m.left, m.right);
  });
}

// ==================== 3. AUTHENTIC LIVE DRAFT + DRAG-AND-DROP SIMULATOR ====================
const SEED_ORDER = { ding: 1, mou: 2, su: 3, xin: 4 };
let uiLevel = "simple";     // "simple" | "advanced"
let simMode = "draft";      // "draft" | "quick"
let ctrlMode = "humanA";    // "humanA" | "humanB" | "both"
let aiStyle = "mixed";      // "mixed" | "nash" | "exploit"
let simA = "ding", simB = "mou";
let prioritySide = "A";     // "A" | "B" (defaults to higher seed)
let lineA = [null, null, null, null, null];
let lineB = [null, null, null, null, null];
let dragState = null;
let selectedSlot = null;
let lastRoll = null;
let aiTimer = null;

// Draft state machine
let draft = {
  stage: "choose_cp", // choose_cp | blind_g1 | g2_first | g2_second | g1_first | g1_second | ready
  cpG1: null,         // "A" | "B" (who holds Grade 1 counter-pick)
  cpG2: null,         // "A" | "B" (who holds Grade 2 counter-pick)
  blindA: null,       // secret blind pick for A before reveal
  blindB: null,       // secret blind pick for B before reveal
  log: "請由優先權隊伍選擇要拿「一年級」或「二年級」後手權。"
};

function isHuman(side) {
  return ctrlMode === "both" || (ctrlMode === "humanA" && side === "A") || (ctrlMode === "humanB" && side === "B");
}
function otherSide(side) { return side === "A" ? "B" : "A"; }
function teamOf(side) { return side === "A" ? simA : simB; }
function lineOf(side) { return side === "A" ? lineA : lineB; }

function defaultPrioritySide() {
  return SEED_ORDER[simA] < SEED_ORDER[simB] ? "A" : "B";
}

function clearAiTimer() {
  if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
}

function resetDraftState(keepPriority = false) {
  clearAiTimer();
  if (!keepPriority) prioritySide = defaultPrioritySide();
  selectedSlot = null;
  lastRoll = null;
  if (simMode === "quick") {
    lineA = [...BEST_LINEUP[simA]];
    lineB = [...BEST_LINEUP[simB]];
    draft = { stage: "ready", cpG1: prioritySide, cpG2: otherSide(prioritySide), blindA: null, blindB: null, log: "" };
  } else {
    lineA = [null, null, null, null, null];
    lineB = [null, null, null, null, null];
    const pName = CLANS[teamOf(prioritySide)].name;
    draft = {
      stage: "choose_cp",
      cpG1: null, cpG2: null,
      blindA: null, blindB: null,
      log: `由高種子優先權隊伍【${pName}】先選擇要拿「一年級」或「二年級」後手權。`
    };
  }
}

// Game-theory AI helpers
function aiPickCounterPick(side) {
  // Compare expected total points when side holds G1 CP vs G2 CP (simplified optimal heuristic)
  const myClan = teamOf(side);
  const oppClan = teamOf(otherSide(side));
  // Evaluate best G2 counter-pick swing vs G1 counter-pick swing
  const myG2 = PLAYERS.filter(p => p.clan === myClan && p.grade === 2).map(p => p.id);
  const oppG2 = PLAYERS.filter(p => p.clan === oppClan && p.grade === 2).map(p => p.id);
  const myG1 = BEST_LINEUP[myClan].filter((_, i) => i === 2 || i === 4);
  const oppG1 = BEST_LINEUP[oppClan].filter((_, i) => i === 2 || i === 4);

  const g2A = getPairWin(myG2[0], oppG2[0]) + 2 * getPairWin(myG2[1], oppG2[1]);
  const g2B = getPairWin(myG2[1], oppG2[0]) + 2 * getPairWin(myG2[0], oppG2[1]);
  const g2Swing = Math.abs(g2A - g2B);

  const g1A = getPairWin(myG1[0], oppG1[0]) + 2 * getPairWin(myG1[1], oppG1[1]);
  const g1B = getPairWin(myG1[1], oppG1[0]) + 2 * getPairWin(myG1[0], oppG1[1]);
  const g1Swing = Math.abs(g1A - g1B);

  // 定心拳 vs 速雲步 prefers G2 CP per EP.05 analysis; most other high-seed matchups prefer G1 CP
  if (myClan === "ding" && oppClan === "su") return "g2";
  return g1Swing >= g2Swing * 0.85 ? "g1" : "g2";
}

function aiPickBlindG1(side) {
  const myClan = teamOf(side);
  const oppClan = teamOf(otherSide(side));
  const standardPick = BEST_LINEUP[myClan][0];
  const myG1 = PLAYERS.filter(p => p.clan === myClan && p.grade === 1).map(p => p.id);
  const oppStandard = BEST_LINEUP[oppClan][0];

  // Exploit: pick our G1 who has the highest win% against opponent's usual blind vanguard
  const exploitPick = [...myG1].sort((a, b) => getPairWin(b, oppStandard) - getPairWin(a, oppStandard))[0];

  if (aiStyle === "nash") return standardPick;
  if (aiStyle === "exploit") return exploitPick;
  // Mixed (realistic): 70% Nash standard, 30% surprise exploit/mix-up
  return Math.random() < 0.70 ? standardPick : exploitPick;
}

function aiPickPairOrder(side, myTwo, oppTwoOrNull) {
  const [p0, p1] = myTwo;
  if (oppTwoOrNull) {
    const [o1, o2] = oppTwoOrNull;
    const evA = getPairWin(p0, o1) * 1 + getPairWin(p1, o2) * 2;
    const evB = getPairWin(p1, o1) * 1 + getPairWin(p0, o2) * 2;
    return evA >= evB ? [p0, p1] : [p1, p0];
  }
  const oppSide = otherSide(side);
  const oppLine = lineOf(oppSide);
  const grade = PLAYER_BY_ID[p0].grade;
  const oppAvail = PLAYERS.filter(p => p.clan === teamOf(oppSide) && p.grade === grade && !oppLine.includes(p.id)).map(p => p.id);
  if (oppAvail.length === 2) {
    const [q0, q1] = oppAvail;
    const worst01 = Math.min(
      getPairWin(p0, q0) * 1 + getPairWin(p1, q1) * 2,
      getPairWin(p0, q1) * 1 + getPairWin(p1, q0) * 2
    );
    const worst10 = Math.min(
      getPairWin(p1, q0) * 1 + getPairWin(p0, q1) * 2,
      getPairWin(p1, q1) * 1 + getPairWin(p0, q0) * 2
    );
    const nashBest = worst01 >= worst10 ? [p0, p1] : [p1, p0];
    const altOrder = worst01 >= worst10 ? [p1, p0] : [p0, p1];
    if (aiStyle === "nash") return nashBest;
    if (aiStyle === "exploit") {
      // Assume opponent puts their stronger player in 2-pt slot (BEST_LINEUP order)
      const oppAce = BEST_LINEUP[teamOf(oppSide)][grade === 2 ? 3 : 4];
      const oppFront = oppAvail.find(id => id !== oppAce) || q0;
      const exp01 = getPairWin(p0, oppFront) * 1 + getPairWin(p1, oppAce) * 2;
      const exp10 = getPairWin(p1, oppFront) * 1 + getPairWin(p0, oppAce) * 2;
      return exp01 >= exp10 ? [p0, p1] : [p1, p0];
    }
    return Math.random() < 0.72 ? nashBest : altOrder;
  }
  return [p0, p1];
}

function chooseCounterPick(choice) {
  if (choice === "g1") {
    draft.cpG1 = prioritySide;
    draft.cpG2 = otherSide(prioritySide);
  } else {
    draft.cpG2 = prioritySide;
    draft.cpG1 = otherSide(prioritySide);
  }
  const pName = CLANS[teamOf(prioritySide)].name;
  const oName = CLANS[teamOf(otherSide(prioritySide))].name;
  draft.log = `${pName}選擇【${choice === "g1" ? "一年級" : "二年級"}後手權】，${oName}獲得【${choice === "g1" ? "二年級" : "一年級"}後手權】！接著進入一年級前鋒盲交。`;
  draft.stage = "blind_g1";
  renderSimulator();
}

function commitBlindPick(side, playerId) {
  if (side === "A") draft.blindA = playerId;
  else draft.blindB = playerId;
  if (draft.blindA && draft.blindB) {
    lineA[0] = draft.blindA;
    lineB[0] = draft.blindB;
    draft.log = `一年級前鋒同時亮牌：${PLAYER_BY_ID[lineA[0]].name} vs ${PLAYER_BY_ID[lineB[0]].name}！接著進入二年級亮牌。`;
    draft.stage = "g2_first";
  } else {
    const nm = CLANS[teamOf(side)].name;
    draft.log = `${nm}已蓋牌鎖定一年級前鋒，等待另一方完成盲交！`;
  }
  renderSimulator();
}

function commitPairPick(side, grade, frontId, aceId) {
  const arr = lineOf(side);
  if (grade === 2) {
    arr[1] = frontId;
    arr[3] = aceId;
    if (draft.stage === "g2_first") {
      draft.log = `${CLANS[teamOf(side)].name}先手亮出二年級：前鋒 ${PLAYER_BY_ID[frontId].name}、大將 ${PLAYER_BY_ID[aceId].name}！輪到後手方看牌反抓。`;
      draft.stage = "g2_second";
    } else {
      draft.log = `${CLANS[teamOf(side)].name}完成二年級後手反抓！接著進入一年級剩餘 2 人（中堅＋大將）亮牌。`;
      draft.stage = "g1_first";
    }
  } else {
    arr[2] = frontId;
    arr[4] = aceId;
    if (draft.stage === "g1_first") {
      draft.log = `${CLANS[teamOf(side)].name}先手亮出一年級：中堅 ${PLAYER_BY_ID[frontId].name}、大將 ${PLAYER_BY_ID[aceId].name}！輪到最後一步後手反抓。`;
      draft.stage = "g1_second";
    } else {
      draft.log = `全 5 棒亮牌完畢！可立即點擊「🎲 模擬開打一輪」或「🖼️ 下載戰報小卡」！`;
      draft.stage = "ready";
    }
  }
  renderSimulator();
}

function getActiveActorSide() {
  if (draft.stage === "choose_cp") return prioritySide;
  if (draft.stage === "blind_g1") {
    if (!draft.blindA && isHuman("A")) return "A";
    if (!draft.blindB && isHuman("B")) return "B";
    if (!draft.blindA) return "A";
    if (!draft.blindB) return "B";
    return null;
  }
  if (draft.stage === "g2_first") return otherSide(draft.cpG2);
  if (draft.stage === "g2_second") return draft.cpG2;
  if (draft.stage === "g1_first") return otherSide(draft.cpG1);
  if (draft.stage === "g1_second") return draft.cpG1;
  return null;
}

function maybeTriggerAiTurn() {
  clearAiTimer();
  if (simMode !== "draft" || draft.stage === "ready") return;

  // In blind_g1, if one side is AI and hasn't secretly picked yet, let AI lock its hidden pick immediately!
  if (draft.stage === "blind_g1") {
    if (!isHuman("A") && !draft.blindA) {
      aiTimer = setTimeout(() => commitBlindPick("A", aiPickBlindG1("A")), 280);
      return;
    }
    if (!isHuman("B") && !draft.blindB) {
      aiTimer = setTimeout(() => commitBlindPick("B", aiPickBlindG1("B")), 280);
      return;
    }
    return;
  }

  const side = getActiveActorSide();
  if (!side || isHuman(side)) return;

  aiTimer = setTimeout(() => {
    if (draft.stage === "choose_cp") {
      chooseCounterPick(aiPickCounterPick(side));
    } else if (draft.stage === "g2_first" || draft.stage === "g2_second") {
      const myG2 = PLAYERS.filter(p => p.clan === teamOf(side) && p.grade === 2).map(p => p.id);
      const oppLine = lineOf(otherSide(side));
      const oppTwo = draft.stage === "g2_second" ? [oppLine[1], oppLine[3]] : null;
      const [fId, aId] = aiPickPairOrder(side, myG2, oppTwo);
      commitPairPick(side, 2, fId, aId);
    } else if (draft.stage === "g1_first" || draft.stage === "g1_second") {
      const myLine = lineOf(side);
      const myG1Rem = PLAYERS.filter(p => p.clan === teamOf(side) && p.grade === 1 && p.id !== myLine[0]).map(p => p.id);
      const oppLine = lineOf(otherSide(side));
      const oppTwo = draft.stage === "g1_second" ? [oppLine[2], oppLine[4]] : null;
      const [fId, aId] = aiPickPairOrder(side, myG1Rem, oppTwo);
      commitPairPick(side, 1, fId, aId);
    }
  }, 420);
}

function loadMatchupIntoSim(teamAId, teamBId) {
  simA = teamAId;
  simB = teamBId;
  const selA = document.getElementById("simTeamA");
  const selB = document.getElementById("simTeamB");
  if (selA) selA.value = simA;
  if (selB) selB.value = simB;
  resetDraftState(false);
  renderSimulator();
  document.getElementById("simulator").scrollIntoView({ behavior: "smooth" });
}

function initSimulator() {
  const selA = document.getElementById("simTeamA");
  const selB = document.getElementById("simTeamB");
  const opts = Object.values(CLANS).map(c => `<option value="${c.id}">${c.name}（${c.seed}）</option>`).join("");
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = simA;
  selB.value = simB;

  // Simple vs Advanced UI level toggle
  const tabSimple = document.getElementById("tabUiSimple");
  const tabAdv = document.getElementById("tabUiAdv");
  tabSimple.addEventListener("click", () => {
    uiLevel = "simple";
    tabSimple.classList.add("active");
    tabAdv.classList.remove("active");
    document.getElementById("weightPanel").hidden = true;
    renderSimulator();
  });
  tabAdv.addEventListener("click", () => {
    uiLevel = "advanced";
    tabAdv.classList.add("active");
    tabSimple.classList.remove("active");
    renderSimulator();
  });

  // Mode toggle
  const tabDraft = document.getElementById("tabModeDraft");
  const tabQuick = document.getElementById("tabModeQuick");
  tabDraft.addEventListener("click", () => {
    simMode = "draft";
    tabDraft.classList.add("active");
    tabQuick.classList.remove("active");
    resetDraftState(false);
    renderSimulator();
  });
  tabQuick.addEventListener("click", () => {
    simMode = "quick";
    tabQuick.classList.add("active");
    tabDraft.classList.remove("active");
    resetDraftState(false);
    renderSimulator();
  });

  // Control mode toggle (humanA / humanB / both)
  document.querySelectorAll("#ctrlModeWrap .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#ctrlModeWrap .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      ctrlMode = btn.dataset.ctrl;
      if (simMode === "draft") {
        resetDraftState(true);
        renderSimulator();
      }
    });
  });

  // AI coaching style toggle (mixed / nash / exploit)
  document.querySelectorAll("#aiStyleWrap .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#aiStyleWrap .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      aiStyle = btn.dataset.aistyle;
      if (simMode === "draft") {
        resetDraftState(true);
        renderSimulator();
      }
    });
  });

  // Toggle personal weights / form sandbox panel
  document.getElementById("btnToggleWeights").addEventListener("click", () => {
    const wp = document.getElementById("weightPanel");
    wp.hidden = !wp.hidden;
    if (!wp.hidden) renderWeightPanel();
  });

  selA.addEventListener("change", () => {
    simA = selA.value;
    if (simA === simB) {
      simB = Object.keys(CLANS).find(k => k !== simA);
      selB.value = simB;
    }
    resetDraftState(false);
    renderSimulator();
  });
  selB.addEventListener("change", () => {
    simB = selB.value;
    if (simA === simB) {
      simA = Object.keys(CLANS).find(k => k !== simB);
      selA.value = simA;
    }
    resetDraftState(false);
    renderSimulator();
  });

  document.getElementById("btnSwapPriority").addEventListener("click", () => {
    prioritySide = otherSide(prioritySide);
    resetDraftState(true);
    renderSimulator();
  });
  document.getElementById("btnRestartDraft").addEventListener("click", () => {
    resetDraftState(true);
    renderSimulator();
  });
  document.getElementById("btnResetRoll").addEventListener("click", () => {
    lastRoll = null;
    renderSimulator();
  });
  document.getElementById("btnAutoBest").addEventListener("click", () => {
    lineA = [...BEST_LINEUP[simA]];
    lineB = [...BEST_LINEUP[simB]];
    selectedSlot = null;
    lastRoll = null;
    renderSimulator();
  });
  document.getElementById("btnExportCard").addEventListener("click", async () => {
    if (!isLineupComplete()) return;
    const btn = document.getElementById("btnExportCard");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "繪製小卡中…";
    try {
      await exportBattleReportCard();
      btn.textContent = "✅ 已下載 PNG 小卡";
      setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2000);
    } catch (err) {
      console.error(err);
      btn.textContent = "⚠️ 匯出失敗";
      setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2000);
    }
  });
  document.getElementById("btnSimPlay").addEventListener("click", () => {
    if (!isLineupComplete()) return;
    const pts = [1, 1, 1, 2, 2];
    const winners = [];
    let scoreA = 0, scoreB = 0;
    for (let i = 0; i < 5; i++) {
      const pA = getPairWin(lineA[i], lineB[i]) / 100;
      const winA = Math.random() < pA;
      winners.push(winA ? "A" : "B");
      if (winA) scoreA += pts[i];
      else scoreB += pts[i];
    }
    lastRoll = { winners, scoreA, scoreB };
    renderSimulator();
  });
  document.getElementById("btnCopyReport").addEventListener("click", async () => {
    if (!isLineupComplete()) return;
    const btn = document.getElementById("btnCopyReport");
    const cA = CLANS[simA], cB = CLANS[simB];
    const probs = SLOT_DEFS.map((_, i) => getPairWin(lineA[i], lineB[i]) / 100);
    const { winA, expA, expB } = calcExactSeriesWin(probs);
    const lines = [
      `【人鬼師徒 S5：格鬥大祭】1-1-1-2-2 排點預測`,
      `⚔️ ${cA.name} (${winA.toFixed(1)}%) vs ${cB.name} (${(100 - winA).toFixed(1)}%)｜預期比分 ${expA.toFixed(2)} : ${expB.toFixed(2)}`,
      ...SLOT_DEFS.map((sd, i) => {
        const pA = PLAYER_BY_ID[lineA[i]], pB = PLAYER_BY_ID[lineB[i]];
        const pct = getPairWin(pA.id, pB.id).toFixed(1);
        const tag = lastRoll ? (lastRoll.winners[i] === "A" ? ` → ${cA.name}勝` : ` → ${cB.name}勝`) : "";
        return `・${sd.label}(${sd.pts}分)：${pA.name} vs ${pB.name}（${pct}%）${tag}`;
      }),
      ...(lastRoll ? [`🎲 模擬實戰結果：${cA.name} ${lastRoll.scoreA} : ${lastRoll.scoreB} ${cB.name}（${lastRoll.scoreA >= 4 ? cA.name : cB.name}勝出！）`] : []),
      `👉 來排你的奪冠劇本：https://andyleeyuan.github.io/sf6-s5-finals-prediction/#simulator`
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      btn.textContent = "✅ 已複製！";
      setTimeout(() => { btn.textContent = "📋 複製文字"; }, 2200);
    } catch {
      window.prompt("請手動複製下方戰報：", lines.join("\n"));
    }
  });

  resetDraftState(false);
  renderSimulator();
}

function isLineupComplete() {
  return lineA.every(Boolean) && lineB.every(Boolean);
}

function calcExactSeriesWin(slotProbs) {
  const pts = [1, 1, 1, 2, 2];
  let teamAWin = 0;
  let expA = 0;
  for (let i = 0; i < 5; i++) expA += slotProbs[i] * pts[i];
  for (let mask = 0; mask < 32; mask++) {
    let p = 1.0, scA = 0;
    for (let i = 0; i < 5; i++) {
      if ((mask >> i) & 1) { p *= slotProbs[i]; scA += pts[i]; }
      else { p *= (1 - slotProbs[i]); }
    }
    if (scA >= 4) teamAWin += p;
  }
  return { winA: teamAWin * 100, expA, expB: 7 - expA };
}

function swapSlots(side, idx1, idx2) {
  if (idx1 === idx2) return;
  const arr = side === "A" ? lineA : lineB;
  [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  lastRoll = null;
}

function applyDragHighlights(active) {
  document.querySelectorAll(".drop-zone").forEach(el => {
    el.classList.remove("can-drop", "cannot-drop", "drag-over");
    if (!active) return;
    const sameSide = el.dataset.side === active.side;
    const sameGrade = Number(el.dataset.grade) === active.grade;
    const sameIdx = Number(el.dataset.idx) === active.idx;
    if (sameSide && sameGrade && !sameIdx) el.classList.add("can-drop");
    else if (!sameIdx || !sameSide) el.classList.add("cannot-drop");
  });
}

function renderDraftConsole() {
  const el = document.getElementById("draftConsole");
  if (simMode !== "draft") {
    el.hidden = true;
    return;
  }
  el.hidden = false;

  const stepMap = [
    { key: "choose_cp", lbl: "1. 優先權選後手" },
    { key: "blind_g1",  lbl: "2. 一年級盲交" },
    { key: "g2",        lbl: "3. 二年級亮牌" },
    { key: "g1",        lbl: "4. 一年級反抓" },
    { key: "ready",     lbl: "5. 完陣開打" }
  ];
  const curIdx =
    draft.stage === "choose_cp" ? 0 :
    draft.stage === "blind_g1" ? 1 :
    (draft.stage === "g2_first" || draft.stage === "g2_second") ? 2 :
    (draft.stage === "g1_first" || draft.stage === "g1_second") ? 3 : 4;

  const stepsHtml = `
    <div class="draft-steps">
      ${stepMap.map((s, i) => `<div class="d-step ${i < curIdx ? "done" : i === curIdx ? "active" : ""}">${s.lbl}</div>`).join("")}
    </div>
  `;

  let bodyHtml = "";
  const side = getActiveActorSide();
  const clanName = side ? CLANS[teamOf(side)].name : "";

  if (draft.stage === "ready") {
    bodyHtml = `
      <div class="draft-prompt-head" style="margin-bottom:0">
        <div class="draft-prompt-title">✅ 全 5 棒亮牌完成！可直接「模擬開打一輪」或「下載戰報小卡」</div>
        <div class="draft-log">${draft.log}</div>
      </div>
    `;
  } else if (side && !isHuman(side)) {
    bodyHtml = `
      <div class="draft-prompt-head" style="margin-bottom:0">
        <div class="draft-prompt-title">🤖 電腦 AI【${clanName}】正在思考出牌中…</div>
        <div class="draft-log">${draft.log}</div>
      </div>
    `;
  } else if (draft.stage === "choose_cp") {
    const rec = aiPickCounterPick(side);
    bodyHtml = `
      <div class="draft-prompt-head">
        <div class="draft-prompt-title">👑 請【${clanName}（優先權方）】選擇要拿哪一組的後手權：</div>
        <div class="draft-log">${draft.log}</div>
      </div>
      <div class="draft-choice-row">
        <button class="btn ${rec === "g1" ? "btn-primary" : "btn-secondary"}" data-cp="g1" type="button">
          選擇【一年級後手權】${rec === "g1" ? "（AI 推薦）" : ""}
        </button>
        <button class="btn ${rec === "g2" ? "btn-primary" : "btn-secondary"}" data-cp="g2" type="button">
          選擇【二年級後手權】${rec === "g2" ? "（AI 推薦）" : ""}
        </button>
      </div>
    `;
  } else if (draft.stage === "blind_g1") {
    const pool = PLAYERS.filter(p => p.clan === teamOf(side) && p.grade === 1);
    const oppClan = teamOf(otherSide(side));
    const oppUsual = PLAYER_BY_ID[BEST_LINEUP[oppClan][0]];
    const bestCounter = [...pool].sort((a, b) => getPairWin(b.id, oppUsual.id) - getPairWin(a.id, oppUsual.id))[0];
    const bestPct = getPairWin(bestCounter.id, oppUsual.id).toFixed(1);
    const scoutHtml = uiLevel === "advanced" ? `
      <div class="scout-tip">
        <strong>📋 賽前情蒐：</strong>對手【${CLANS[oppClan].name}】常規最常盲交 <strong>${oppUsual.name}</strong>；若想賭反抓可派 <strong>${bestCounter.name}（對位 ${bestPct}%）</strong>，但若對方臨場變陣將有風險！
      </div>
    ` : "";
    bodyHtml = `
      <div class="draft-prompt-head">
        <div class="draft-prompt-title">🃏 請【${clanName}】點選 1 位一年級選手，盲交放上「一年級前鋒（1 分）」：</div>
        <div class="draft-log">${draft.log}</div>
      </div>
      ${scoutHtml}
      <div class="draft-candidates">
        ${pool.map(p => `
          <button class="cand-card" data-pick="${p.id}" type="button">
            <div class="avatar-chip-img"><img src="${p.sprite}" alt="${p.name}" /></div>
            <div class="cand-meta">
              <div class="cand-name">${p.name}</div>
              <div class="cand-sub">${p.char}・循環賽 ${p.rr}・${p.rank.split(" ")[0]}</div>
              <div class="cand-hint">點此蓋牌派上「一年級前鋒」</div>
            </div>
          </button>
        `).join("")}
      </div>
    `;
  } else if (draft.stage === "g2_first" || draft.stage === "g2_second") {
    const isSecond = draft.stage === "g2_second";
    const pool = PLAYERS.filter(p => p.clan === teamOf(side) && p.grade === 2);
    const oppLine = lineOf(otherSide(side));
    bodyHtml = `
      <div class="draft-prompt-head">
        <div class="draft-prompt-title">${isSecond ? "🎯 後手反抓！" : "🃏 先手亮牌："}請【${clanName}】點選擔任「二年級前鋒（1 分）」的選手（另一位自動擔任 2 分大將）：</div>
        <div class="draft-log">${draft.log}</div>
      </div>
      <div class="draft-candidates">
        ${pool.map(p => {
          const other = pool.find(x => x.id !== p.id);
          let hint = `前鋒 ${p.name} (1分) ＋ 大將 ${other.name} (2分)`;
          if (isSecond) {
            const pF = getPairWin(p.id, oppLine[1]).toFixed(1);
            const pA = getPairWin(other.id, oppLine[3]).toFixed(1);
            hint = `對 ${PLAYER_BY_ID[oppLine[1]].name} ${pF}% ｜ ${other.name}對 ${PLAYER_BY_ID[oppLine[3]].name} ${pA}%`;
          }
          return `
            <button class="cand-card" data-front="${p.id}" data-ace="${other.id}" data-grade="2" type="button">
              <div class="avatar-chip-img"><img src="${p.sprite}" alt="${p.name}" /></div>
              <div class="cand-meta">
                <div class="cand-name">${p.name}（打 1 分前鋒）</div>
                <div class="cand-sub">${p.char}・循環賽 ${p.rr}・${p.rank.split(" ")[0]}</div>
                <div class="cand-hint">${hint}</div>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `;
  } else if (draft.stage === "g1_first" || draft.stage === "g1_second") {
    const isSecond = draft.stage === "g1_second";
    const myLine = lineOf(side);
    const pool = PLAYERS.filter(p => p.clan === teamOf(side) && p.grade === 1 && p.id !== myLine[0]);
    const oppLine = lineOf(otherSide(side));
    bodyHtml = `
      <div class="draft-prompt-head">
        <div class="draft-prompt-title">${isSecond ? "🎯 決勝後手反抓！" : "🃏 先手亮牌："}請【${clanName}】點選擔任「一年級中堅（1 分）」的選手（另一位自動擔任 2 分大將）：</div>
        <div class="draft-log">${draft.log}</div>
      </div>
      <div class="draft-candidates">
        ${pool.map(p => {
          const other = pool.find(x => x.id !== p.id);
          let hint = `中堅 ${p.name} (1分) ＋ 大將 ${other.name} (2分)`;
          if (isSecond) {
            const pM = getPairWin(p.id, oppLine[2]).toFixed(1);
            const pA = getPairWin(other.id, oppLine[4]).toFixed(1);
            hint = `對 ${PLAYER_BY_ID[oppLine[2]].name} ${pM}% ｜ ${other.name}對 ${PLAYER_BY_ID[oppLine[4]].name} ${pA}%`;
          }
          return `
            <button class="cand-card" data-front="${p.id}" data-ace="${other.id}" data-grade="1" type="button">
              <div class="avatar-chip-img"><img src="${p.sprite}" alt="${p.name}" /></div>
              <div class="cand-meta">
                <div class="cand-name">${p.name}（打 1 分中堅）</div>
                <div class="cand-sub">${p.char}・循環賽 ${p.rr}・${p.rank.split(" ")[0]}</div>
                <div class="cand-hint">${hint}</div>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  el.innerHTML = stepsHtml + bodyHtml;

  el.querySelectorAll("[data-cp]").forEach(b => b.addEventListener("click", () => chooseCounterPick(b.dataset.cp)));
  el.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => commitBlindPick(side, b.dataset.pick)));
  el.querySelectorAll("[data-front]").forEach(b => b.addEventListener("click", () => commitPairPick(side, Number(b.dataset.grade), b.dataset.front, b.dataset.ace)));
}

function renderWeightPanel() {
  const wp = document.getElementById("weightPanel");
  if (!wp || wp.hidden) return;
  const cA = CLANS[simA], cB = CLANS[simB];
  const stuA = PLAYERS.filter(p => p.clan === simA && p.grade > 0);
  const stuB = PLAYERS.filter(p => p.clan === simB && p.grade > 0);

  const renderChip = p => {
    const cur = userWeights.forms[p.id] || 0;
    const fObj = FORM_LEVELS.find(x => x.val === cur) || FORM_LEVELS[0];
    return `
      <button class="wp-chip" data-pid="${p.id}" type="button" title="點擊循環切換選手當天手感狀態">
        <div class="wp-chip-left">
          <img src="${p.sprite}" alt="${p.name}" />
          <div>
            <strong>${p.name}</strong>
            <small>・${p.rank.split(" ")[0]}</small>
          </div>
        </div>
        <span class="form-pill ${fObj.cls}">${fObj.label}</span>
      </button>
    `;
  };

  wp.innerHTML = `
    <div class="wp-head">
      <div>
        <h4>🎛️ 導師主觀權重 &amp; 選手狀態沙盤微調（Elo Log-Odds 平滑連動）</h4>
        <div class="muted" style="font-size:0.8rem;">調整後會即時改變全場勝率、AI 決策、模擬開打與 PNG 戰報小卡；點擊選手可循環切換 5 檔手感。</div>
      </div>
      <button id="btnResetWeights" class="btn btn-secondary" type="button">↺ 恢復官方基準模型</button>
    </div>

    <div class="wp-sliders">
      <div class="wp-slider-box">
        <div class="wp-slider-top">
          <span>🏆 最新 RANK 牌位加權（MR / LP）</span>
          <span class="val" id="valRankW">${userWeights.rankWeight}%</span>
        </div>
        <input id="rngRankW" type="range" min="0" max="100" step="10" value="${userWeights.rankWeight}" />
        <small>0% = 純 EP.03–04 官方模型；調高會讓近期衝上高 MR／新牌位選手獲得更高實力加權。</small>
      </div>
      <div class="wp-slider-box">
        <div class="wp-slider-top">
          <span>🏟️ 松菸線下大舞台隨機度（爆冷空間）</span>
          <span class="val" id="valUpset">${userWeights.upsetFactor}%</span>
        </div>
        <input id="rngUpset" type="range" min="0" max="60" step="5" value="${userWeights.upsetFactor}" />
        <small>0% = 純實力對決；調高會讓極端勝率往 50% 收斂，模擬線下緊張與臨場翻盤變數。</small>
      </div>
    </div>

    <div class="wp-forms-grid">
      <div class="wp-team-col">
        <h5>${cA.name}・選手臨場狀態（點擊切換）</h5>
        <div class="wp-chip-list">${stuA.map(renderChip).join("")}</div>
      </div>
      <div class="wp-team-col">
        <h5>${cB.name}・選手臨場狀態（點擊切換）</h5>
        <div class="wp-chip-list">${stuB.map(renderChip).join("")}</div>
      </div>
    </div>
  `;

  document.getElementById("rngRankW").addEventListener("input", e => {
    userWeights.rankWeight = Number(e.target.value);
    lastRoll = null;
    renderWeightPanel();
    renderSimulator();
  });
  document.getElementById("rngUpset").addEventListener("input", e => {
    userWeights.upsetFactor = Number(e.target.value);
    lastRoll = null;
    renderWeightPanel();
    renderSimulator();
  });
  document.getElementById("btnResetWeights").addEventListener("click", () => {
    userWeights = { rankWeight: 0, upsetFactor: 0, forms: {} };
    lastRoll = null;
    renderWeightPanel();
    renderSimulator();
  });
  wp.querySelectorAll(".wp-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const pid = btn.dataset.pid;
      const cur = userWeights.forms[pid] || 0;
      const curIdx = FORM_LEVELS.findIndex(x => x.val === cur);
      const next = FORM_LEVELS[(curIdx + 1) % FORM_LEVELS.length].val;
      userWeights.forms[pid] = next;
      lastRoll = null;
      renderWeightPanel();
      renderSimulator();
    });
  });
}

function findBestCounterLineup(myClan, oppLine) {
  const g1 = PLAYERS.filter(p => p.clan === myClan && p.grade === 1).map(p => p.id);
  const g2 = PLAYERS.filter(p => p.clan === myClan && p.grade === 2).map(p => p.id);
  const g1Perms = [
    [g1[0], g1[1], g1[2]], [g1[0], g1[2], g1[1]],
    [g1[1], g1[0], g1[2]], [g1[1], g1[2], g1[0]],
    [g1[2], g1[0], g1[1]], [g1[2], g1[1], g1[0]]
  ];
  const g2Perms = [[g2[0], g2[1]], [g2[1], g2[0]]];
  let best = { win: -1, lineup: null };
  for (const a1 of g1Perms) {
    for (const a2 of g2Perms) {
      const cand = [a1[0], a2[0], a1[1], a2[1], a1[2]];
      const probs = SLOT_DEFS.map((_, i) => getPairWin(cand[i], oppLine[i]) / 100);
      const { winA } = calcExactSeriesWin(probs);
      if (winA > best.win) best = { win: winA, lineup: cand };
    }
  }
  return best;
}

function renderReviewPanel() {
  const el = document.getElementById("reviewPanel");
  if (!el) return;
  if (uiLevel !== "advanced" || !isLineupComplete()) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  const cA = CLANS[simA], cB = CLANS[simB];
  const curProbs = SLOT_DEFS.map((_, i) => getPairWin(lineA[i], lineB[i]) / 100);
  const { winA } = calcExactSeriesWin(curProbs);
  const winB = 100 - winA;

  const bestA = findBestCounterLineup(simA, lineB);
  const bestB = findBestCounterLineup(simB, lineA);
  const gainA = bestA.win - winA;
  const gainB = bestB.win - winB;

  const fmtLine = arr => arr.map((id, i) => `${SLOT_DEFS[i].label.replace("一年級", "一").replace("二年級", "二")}:${PLAYER_BY_ID[id].name}`).join("｜");

  el.innerHTML = `
    <div class="rev-head">
      <h4>🔍 賽後上帝視角覆盤：針對對手這套陣容的「理論最強反對策」</h4>
      <span class="muted" style="font-size:0.8rem;">枚舉全部 12 種合法排點，幫導師檢視換棒空間</span>
    </div>
    <div class="rev-grid">
      <div class="rev-card">
        <div class="rev-top">
          <strong>${cA.name} 反抓 ${cB.name} 這套陣容</strong>
          <span class="rev-gain">${gainA <= 0.15 ? "已達理論最優解 ✨" : `最高可拉至 ${bestA.win.toFixed(1)}% (+${gainA.toFixed(1)}%)`}</span>
        </div>
        <div class="rev-lineup">${fmtLine(bestA.lineup)}</div>
        ${gainA > 0.15 ? `<button class="btn btn-secondary" style="margin-top:10px;padding:6px 12px;font-size:0.8rem;" data-apply="A" type="button">套用 ${cA.name} 最強反對策看效果</button>` : ""}
      </div>
      <div class="rev-card">
        <div class="rev-top">
          <strong>${cB.name} 反抓 ${cA.name} 這套陣容</strong>
          <span class="rev-gain">${gainB <= 0.15 ? "已達理論最優解 ✨" : `最高可拉至 ${bestB.win.toFixed(1)}% (+${gainB.toFixed(1)}%)`}</span>
        </div>
        <div class="rev-lineup">${fmtLine(bestB.lineup)}</div>
        ${gainB > 0.15 ? `<button class="btn btn-secondary" style="margin-top:10px;padding:6px 12px;font-size:0.8rem;" data-apply="B" type="button">套用 ${cB.name} 最強反對策看效果</button>` : ""}
      </div>
    </div>
  `;

  el.querySelectorAll("[data-apply]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.apply === "A") lineA = [...bestA.lineup];
      else lineB = [...bestB.lineup];
      simMode = "quick";
      document.getElementById("tabModeQuick").classList.add("active");
      document.getElementById("tabModeDraft").classList.remove("active");
      lastRoll = null;
      renderSimulator();
    });
  });
}

function renderSimulator() {
  const cA = CLANS[simA], cB = CLANS[simB];
  const complete = isLineupComplete();

  // Priority badges + Setup zone visibility & dynamic mode descriptions
  const isAdv = uiLevel === "advanced";
  document.getElementById("badgePriorityA").innerHTML = prioritySide === "A" ? `<span class="prio-badge">👑 優先權</span>` : "";
  document.getElementById("badgePriorityB").innerHTML = prioritySide === "B" ? `<span class="prio-badge">👑 優先權</span>` : "";

  document.getElementById("ctrlBlock").hidden = simMode !== "draft";
  document.getElementById("aiStyleBlock").hidden = !isAdv || simMode !== "draft" || ctrlMode === "both";
  document.getElementById("btnToggleWeights").hidden = !isAdv;
  document.getElementById("btnSwapPriority").hidden = !isAdv || simMode !== "draft";
  document.getElementById("btnRestartDraft").hidden = simMode !== "draft";
  document.getElementById("btnAutoBest").hidden = simMode !== "quick";
  document.getElementById("quickHint").hidden = simMode !== "quick";
  if (!isAdv) document.getElementById("weightPanel").hidden = true;

  // Live crisp 1-line explanations for each setting block
  const modeDesc = document.getElementById("modeDescText");
  if (modeDesc) {
    modeDesc.textContent = simMode === "draft"
      ? "照正式規則：高種子選後手權 → 一年級盲交 → 逐棒放人反抓"
      : "5 棒直接排好，按住 Q 版頭像拖曳就能同組別互換、即時看勝率";
  }
  const uiDesc = document.getElementById("uiDescText");
  if (uiDesc) {
    uiDesc.textContent = isAdv
      ? "已解鎖：AI 執教風格、個人 RANK／手感微調、盲交情蒐、賽後最強反對策覆盤"
      : "一般觀眾推薦：保留核心亮牌與開打功能，畫面精簡零干擾";
  }
  const ctrlDesc = document.getElementById("ctrlDescText");
  if (ctrlDesc) {
    ctrlDesc.textContent = ctrlMode === "humanA"
      ? "你操作左側門派，右側由電腦 AI 即時陪打博弈"
      : ctrlMode === "humanB"
      ? "左側由電腦 AI 自動指派，你操作右側門派反抓"
      : "左右兩邊皆由你手動亮牌，適合雙人對弈或實況覆盤推演";
  }
  const aiDesc = document.getElementById("aiDescText");
  if (aiDesc) {
    aiDesc.textContent = aiStyle === "mixed"
      ? "70% 走賽局最優解、30% 臨場變陣奇襲，最貼近真人導師"
      : aiStyle === "nash"
      ? "嚴格走 Minimax / 納許均衡保底排法，絕不給對手反抓破口"
      : "預判對手常規固定排點、主動出奇兵抓人（高風險高報酬）";
  }

  const wBtn = document.getElementById("btnToggleWeights");
  if (wBtn) wBtn.textContent = hasCustomWeights() ? "🎛️ 個人權重（已套用 ●）" : "🎛️ 個人看法／選手狀態微調";
  if (!document.getElementById("weightPanel").hidden) renderWeightPanel();

  document.getElementById("btnSimPlay").disabled = !complete;
  document.getElementById("btnExportCard").disabled = !complete;
  document.getElementById("btnCopyReport").disabled = !complete;
  document.getElementById("btnResetRoll").disabled = !lastRoll;

  const cpTagA = draft.cpG1 === "A" ? `<span class="cp-pill">一年級後手權</span>` : draft.cpG2 === "A" ? `<span class="cp-pill">二年級後手權</span>` : "";
  const cpTagB = draft.cpG1 === "B" ? `<span class="cp-pill">一年級後手權</span>` : draft.cpG2 === "B" ? `<span class="cp-pill">二年級後手權</span>` : "";
  const ctrlTagA = simMode === "draft" ? `<span class="role-tag-pill">${isHuman("A") ? "👤 手動" : "🤖 電腦"}</span>` : "";
  const ctrlTagB = simMode === "draft" ? `<span class="role-tag-pill">${isHuman("B") ? "👤 手動" : "🤖 電腦"}</span>` : "";

  if (complete) {
    const probs = SLOT_DEFS.map((_, i) => getPairWin(lineA[i], lineB[i]) / 100);
    const { winA, expA, expB } = calcExactSeriesWin(probs);
    const winB = 100 - winA;
    document.getElementById("simSummary").innerHTML = `
      <div class="sim-sum-top">
        <div class="sim-sum-side">
          <img src="${cA.badge}" alt="${cA.name}" />
          <div>
            <div style="font-weight:800;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${cA.name} ${ctrlTagA} ${cpTagA}</div>
            <div class="sim-sum-pct left-col">${winA.toFixed(1)}%</div>
          </div>
        </div>
        <div class="sim-sum-mid">
          <span class="muted" style="font-size:0.8rem;">目前排陣預期比分</span>
          <strong>${expA.toFixed(2)} : ${expB.toFixed(2)}</strong>
          <span class="muted" style="font-size:0.76rem;">先拿 4 分晉級</span>
        </div>
        <div class="sim-sum-side right">
          <img src="${cB.badge}" alt="${cB.name}" />
          <div>
            <div style="font-weight:800;display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;">${cpTagB} ${ctrlTagB} ${cB.name}</div>
            <div class="sim-sum-pct">${winB.toFixed(1)}%</div>
          </div>
        </div>
      </div>
      <div class="prob-split-bar" style="margin-bottom:0">
        <span class="bar-left" style="width:${winA}%"></span>
        <span class="bar-right" style="width:${winB}%"></span>
      </div>
    `;
  } else {
    const revealed = SLOT_DEFS.filter((_, i) => lineA[i] && lineB[i]).length;
    document.getElementById("simSummary").innerHTML = `
      <div class="sim-sum-top" style="margin-bottom:0">
        <div class="sim-sum-side">
          <img src="${cA.badge}" alt="${cA.name}" />
          <div>
            <div style="font-weight:800;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${cA.name} ${ctrlTagA} ${cpTagA}</div>
            <div class="muted" style="font-size:0.82rem;">${prioritySide === "A" ? "👑 優先權（高種子）" : "挑戰方（低種子）"}</div>
          </div>
        </div>
        <div class="sim-sum-mid">
          <span class="muted" style="font-size:0.8rem;">實際亮牌進度</span>
          <strong>${revealed} / 5 棒已亮牌</strong>
          <span class="muted" style="font-size:0.76rem;">全 5 棒亮牌後顯示整輪勝率</span>
        </div>
        <div class="sim-sum-side right">
          <img src="${cB.badge}" alt="${cB.name}" />
          <div>
            <div style="font-weight:800;display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;">${cpTagB} ${ctrlTagB} ${cB.name}</div>
            <div class="muted" style="font-size:0.82rem;">${prioritySide === "B" ? "👑 優先權（高種子）" : "挑戰方（低種子）"}</div>
          </div>
        </div>
      </div>
    `;
  }

  const stateEl = document.getElementById("simSelectionState");
  if (stateEl) {
    if (selectedSlot) {
      const pSel = PLAYER_BY_ID[(selectedSlot.side === "A" ? lineA : lineB)[selectedSlot.idx]];
      stateEl.innerHTML = `已選取 <strong>${pSel.name}</strong>，請點擊同側另一位${selectedSlot.grade === 1 ? "一年級" : "二年級"}棒次互換`;
    } else {
      stateEl.textContent = "拖曳或點擊頭像即可快速互換棒次";
    }
  }

  const playResEl = document.getElementById("simPlayResult");
  if (lastRoll && complete) {
    const winnerName = lastRoll.scoreA >= 4 ? cA.name : cB.name;
    playResEl.hidden = false;
    playResEl.innerHTML = `
      <div>
        <strong>🎲 單輪模擬戰果：${winnerName} 率先搶下 4 分晉級！</strong>
        <div class="muted" style="font-size:0.82rem;">依各棒真實校正勝率擲骰模擬（可按「🔄 重置對戰」回到未對戰狀態）</div>
      </div>
      <div class="res-score">${cA.name} ${lastRoll.scoreA} : ${lastRoll.scoreB} ${cB.name}</div>
    `;
  } else {
    playResEl.hidden = true;
  }

  renderDraftConsole();
  renderReviewPanel();

  const slotsEl = document.getElementById("simSlots");
  const canDrag = simMode === "quick";
  slotsEl.innerHTML = SLOT_DEFS.map((sd, idx) => {
    const idA = lineA[idx], idB = lineB[idx];
    const pA = idA ? PLAYER_BY_ID[idA] : null;
    const pB = idB ? PLAYER_BY_ID[idB] : null;
    const bothReady = Boolean(pA && pB);
    const pctA = bothReady ? getPairWin(pA.id, pB.id) : 50;
    const pctB = +(100 - pctA).toFixed(1);
    const selA = canDrag && selectedSlot && selectedSlot.side === "A" && selectedSlot.idx === idx;
    const selB = canDrag && selectedSlot && selectedSlot.side === "B" && selectedSlot.idx === idx;
    const outHtml = (lastRoll && bothReady)
      ? `<div class="slot-outcome ${lastRoll.winners[idx] === "A" ? "win-a" : "win-b"}">${lastRoll.winners[idx] === "A" ? `${cA.name} +${sd.pts}` : `${cB.name} +${sd.pts}`}</div>`
      : "";

    const renderFighterBox = (side, p, isSel) => {
      const sideCls = side === "B" ? "right" : "";
      if (p) {
        return `
          <div class="drop-zone ${sideCls} ${isSel ? "is-selected" : ""}" draggable="${canDrag}" data-side="${side}" data-idx="${idx}" data-grade="${sd.grade}" title="${canDrag ? "拖曳或點擊互換棒次" : ""}">
            ${canDrag ? `<span class="drag-grip" aria-hidden="true">⋮⋮</span>` : ""}
            <div class="avatar-chip-img"><img src="${p.sprite}" alt="${p.name}" /></div>
            <div class="fighter-info">
              <div class="fighter-name">${p.name}</div>
              <div class="fighter-sub">${p.char}・循環賽 ${p.rr}・${p.rank.split(" ")[0]}</div>
            </div>
          </div>
        `;
      }
      // Check secret blind pick hidden card on Slot 0
      if (idx === 0 && simMode === "draft" && draft.stage === "blind_g1") {
        const hasBlind = side === "A" ? Boolean(draft.blindA) : Boolean(draft.blindB);
        if (hasBlind) {
          return `<div class="drop-zone ${sideCls} is-hidden-card">🔒 已蓋牌鎖定（等雙方完成後同步翻牌）</div>`;
        }
      }
      const actor = getActiveActorSide();
      const isTarget =
        simMode === "draft" && actor === side && (
          (draft.stage === "blind_g1" && idx === 0) ||
          ((draft.stage === "g2_first" || draft.stage === "g2_second") && (idx === 1 || idx === 3)) ||
          ((draft.stage === "g1_first" || draft.stage === "g1_second") && (idx === 2 || idx === 4))
        );
      return `<div class="drop-zone ${sideCls} is-empty ${isTarget ? "is-target" : ""}">${isTarget ? "👆 等待亮牌指派" : "尚未亮牌"}</div>`;
    };

    const midHtml = bothReady ? `
      <div class="sim-mid-prob">
        <div class="sim-mid-nums">
          <span class="p-left">${pctA.toFixed(1)}%</span>
          <span class="p-right">${pctB.toFixed(1)}%</span>
        </div>
        <div class="mini-bar">
          <span class="bar-left" style="width:${pctA}%"></span>
          <span class="bar-right" style="width:${pctB}%"></span>
        </div>
        ${outHtml}
      </div>
    ` : `
      <div class="sim-mid-prob">
        <span class="muted" style="font-size:0.78rem;font-weight:700;">等待雙方亮牌</span>
      </div>
    `;

    return `
      <div class="sim-row ${sd.pts === 2 ? "is-two" : ""}">
        <div class="sim-slot-meta">
          <strong>${sd.label}</strong>
          <span>${sd.pts} 分戰</span>
        </div>
        ${renderFighterBox("A", pA, selA)}
        ${midHtml}
        ${renderFighterBox("B", pB, selB)}
      </div>
    `;
  }).join("");

  if (canDrag) {
    if (selectedSlot) applyDragHighlights(selectedSlot);
    slotsEl.querySelectorAll(".drop-zone").forEach(zone => {
      const side = zone.dataset.side;
      const idx = Number(zone.dataset.idx);
      const grade = Number(zone.dataset.grade);

      zone.addEventListener("dragstart", e => {
        dragState = { side, idx, grade };
        selectedSlot = null;
        zone.classList.add("is-dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", `${side}:${idx}`);
        setTimeout(() => applyDragHighlights(dragState), 0);
      });
      zone.addEventListener("dragend", () => {
        zone.classList.remove("is-dragging");
        dragState = null;
        applyDragHighlights(null);
      });
      zone.addEventListener("dragover", e => {
        if (!dragState) return;
        if (dragState.side === side && dragState.grade === grade && dragState.idx !== idx) {
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          zone.classList.add("drag-over");
        }
      });
      zone.addEventListener("dragleave", () => {
        zone.classList.remove("drag-over");
      });
      zone.addEventListener("drop", e => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        if (dragState && dragState.side === side && dragState.grade === grade && dragState.idx !== idx) {
          swapSlots(side, dragState.idx, idx);
          dragState = null;
          renderSimulator();
        }
      });
      zone.addEventListener("click", () => {
        if (!selectedSlot) {
          selectedSlot = { side, idx, grade };
          renderSimulator();
          return;
        }
        if (selectedSlot.side === side && selectedSlot.idx === idx) {
          selectedSlot = null;
          renderSimulator();
          return;
        }
        if (selectedSlot.side === side && selectedSlot.grade === grade) {
          swapSlots(side, selectedSlot.idx, idx);
          selectedSlot = null;
          renderSimulator();
          return;
        }
        selectedSlot = { side, idx, grade };
        renderSimulator();
      });
    });
  } else {
    maybeTriggerAiTurn();
  }
}

// ==================== 3b. CANVAS PNG BATTLE REPORT CARD ====================
function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawImgContainBottom(ctx, img, boxX, boxY, boxW, boxH) {
  const scale = Math.min(boxW / img.width, boxH / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, boxX + (boxW - dw) / 2, boxY + (boxH - dh), dw, dh);
}

async function exportBattleReportCard() {
  const cA = CLANS[simA], cB = CLANS[simB];
  const probs = SLOT_DEFS.map((_, i) => getPairWin(lineA[i], lineB[i]) / 100);
  const { winA, expA, expB } = calcExactSeriesWin(probs);
  const winB = 100 - winA;

  // Preload both clan badges + all 10 player sprites
  const [badgeA, badgeB, spritesA, spritesB] = await Promise.all([
    loadCanvasImage(cA.badge),
    loadCanvasImage(cB.badge),
    Promise.all(lineA.map(id => loadCanvasImage(PLAYER_BY_ID[id].sprite))),
    Promise.all(lineB.map(id => loadCanvasImage(PLAYER_BY_ID[id].sprite)))
  ]);

  const W = 1200, H = 900;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Off-white Stripe/Linear background
  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(0, 0, W, H);

  // Subtle top crimson rule
  ctx.fillStyle = "#DC2626";
  ctx.fillRect(0, 0, W, 6);

  // Header
  drawRoundedRect(ctx, 44, 30, 44, 28, 6);
  ctx.fillStyle = "#111111";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 15px 'Inter', 'Noto Sans TC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("S5", 66, 44);

  ctx.textAlign = "left";
  ctx.fillStyle = "#111111";
  ctx.font = "900 22px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif";
  ctx.fillText("《人鬼師徒 S5：格鬥大祭》1-1-1-2-2 排點預測戰報", 100, 44);

  ctx.textAlign = "right";
  ctx.fillStyle = "#71717A";
  ctx.font = "600 15px 'Inter', 'Noto Sans TC', sans-serif";
  ctx.fillText("2027/01/03 17:00 松菸 4 號倉庫", W - 44, 44);

  // Summary Scoreboard Card
  drawRoundedRect(ctx, 44, 78, W - 88, 134, 16);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = lastRoll ? "#FECACA" : "#E5E5E5";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Left Team
  drawImgContainBottom(ctx, badgeA, 70, 96, 62, 62);
  ctx.textAlign = "left";
  ctx.fillStyle = "#111111";
  ctx.font = "900 24px 'Noto Sans TC', sans-serif";
  ctx.fillText(cA.name, 146, 114);
  ctx.fillStyle = "#DC2626";
  ctx.font = "900 34px 'Inter', 'Noto Sans TC', sans-serif";
  ctx.fillText(`${winA.toFixed(1)}%`, 146, 152);

  // Right Team
  drawImgContainBottom(ctx, badgeB, W - 132, 96, 62, 62);
  ctx.textAlign = "right";
  ctx.fillStyle = "#111111";
  ctx.font = "900 24px 'Noto Sans TC', sans-serif";
  ctx.fillText(cB.name, W - 146, 114);
  ctx.fillStyle = "#111111";
  ctx.font = "900 34px 'Inter', 'Noto Sans TC', sans-serif";
  ctx.fillText(`${winB.toFixed(1)}%`, W - 146, 152);

  // Center Expected Score or Simulated Score
  ctx.textAlign = "center";
  if (lastRoll) {
    const winTeam = lastRoll.scoreA >= 4 ? cA.name : cB.name;
    drawRoundedRect(ctx, W / 2 - 110, 92, 220, 26, 999);
    ctx.fillStyle = "#FEF2F2";
    ctx.fill();
    ctx.fillStyle = "#DC2626";
    ctx.font = "800 13px 'Noto Sans TC', sans-serif";
    ctx.fillText(`模擬實戰結果・${winTeam} 晉級`, W / 2, 105);

    ctx.fillStyle = "#111111";
    ctx.font = "900 40px 'Inter', 'Noto Sans TC', sans-serif";
    ctx.fillText(`${lastRoll.scoreA}  :  ${lastRoll.scoreB}`, W / 2, 147);
  } else {
    ctx.fillStyle = "#71717A";
    ctx.font = "700 14px 'Noto Sans TC', sans-serif";
    ctx.fillText("預期比分（先拿 4 分晉級）", W / 2, 108);
    ctx.fillStyle = "#111111";
    ctx.font = "900 34px 'Inter', 'Noto Sans TC', sans-serif";
    ctx.fillText(`${expA.toFixed(2)}  :  ${expB.toFixed(2)}`, W / 2, 148);
  }

  // Split probability bar
  const barX = 70, barY = 186, barW = W - 140, barH = 10;
  drawRoundedRect(ctx, barX, barY, barW, barH, 5);
  ctx.fillStyle = "#18181B";
  ctx.fill();
  drawRoundedRect(ctx, barX, barY, Math.max(10, barW * (winA / 100)), barH, 5);
  ctx.fillStyle = "#DC2626";
  ctx.fill();

  // 5 Matchup Rows
  const rowStartY = 232;
  const rowH = 112;
  const rowGap = 12;

  SLOT_DEFS.forEach((sd, i) => {
    const y = rowStartY + i * (rowH + rowGap);
    const pA = PLAYER_BY_ID[lineA[i]];
    const pB = PLAYER_BY_ID[lineB[i]];
    const pctA = getPairWin(pA.id, pB.id);
    const pctB = 100 - pctA;

    drawRoundedRect(ctx, 44, y, W - 88, rowH, 14);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = sd.pts === 2 ? "#FECACA" : "#E5E5E5";
    ctx.lineWidth = sd.pts === 2 ? 1.8 : 1.2;
    ctx.stroke();

    // Slot badge
    drawRoundedRect(ctx, 64, y + 20, 120, 72, 10);
    ctx.fillStyle = sd.pts === 2 ? "#FEF2F2" : "#F4F4F5";
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#111111";
    ctx.font = "800 16px 'Noto Sans TC', sans-serif";
    ctx.fillText(sd.label, 124, y + 44);
    ctx.fillStyle = sd.pts === 2 ? "#DC2626" : "#52525B";
    ctx.font = "900 15px 'Inter', 'Noto Sans TC', sans-serif";
    ctx.fillText(`${sd.pts} 分戰`, 124, y + 70);

    // Left Fighter Sprite + Info
    drawRoundedRect(ctx, 206, y + 12, 82, 88, 10);
    ctx.fillStyle = "#FAFAFA";
    ctx.fill();
    ctx.strokeStyle = "#E5E5E5";
    ctx.lineWidth = 1;
    ctx.stroke();
    drawImgContainBottom(ctx, spritesA[i], 210, y + 16, 74, 80);

    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    ctx.font = "900 21px 'Noto Sans TC', sans-serif";
    ctx.fillText(pA.name, 304, y + 44);
    ctx.fillStyle = "#71717A";
    ctx.font = "600 14px 'Noto Sans TC', sans-serif";
    ctx.fillText(`${pA.char}・循環賽 ${pA.rr}`, 304, y + 72);

    // Center Pairwise Prob + Optional Roll Outcome
    const midX = 670;
    const miniW = 190;
    ctx.textAlign = "left";
    ctx.fillStyle = "#DC2626";
    ctx.font = "900 17px 'Inter', sans-serif";
    ctx.fillText(`${pctA.toFixed(1)}%`, midX - miniW / 2, y + 36);
    ctx.textAlign = "right";
    ctx.fillStyle = "#111111";
    ctx.fillText(`${pctB.toFixed(1)}%`, midX + miniW / 2, y + 36);

    drawRoundedRect(ctx, midX - miniW / 2, y + 50, miniW, 8, 4);
    ctx.fillStyle = "#18181B";
    ctx.fill();
    drawRoundedRect(ctx, midX - miniW / 2, y + 50, Math.max(8, miniW * (pctA / 100)), 8, 4);
    ctx.fillStyle = "#DC2626";
    ctx.fill();

    if (lastRoll) {
      const aWon = lastRoll.winners[i] === "A";
      const lbl = aWon ? `${cA.name} +${sd.pts}` : `${cB.name} +${sd.pts}`;
      drawRoundedRect(ctx, midX - 58, y + 70, 116, 26, 6);
      ctx.fillStyle = aWon ? "#DC2626" : "#111111";
      ctx.fill();
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 13px 'Noto Sans TC', sans-serif";
      ctx.fillText(lbl, midX, y + 83);
    }

    // Right Fighter Sprite + Info
    drawRoundedRect(ctx, W - 146, y + 12, 82, 88, 10);
    ctx.fillStyle = "#FAFAFA";
    ctx.fill();
    ctx.strokeStyle = "#E5E5E5";
    ctx.lineWidth = 1;
    ctx.stroke();
    drawImgContainBottom(ctx, spritesB[i], W - 142, y + 16, 74, 80);

    ctx.textAlign = "right";
    ctx.fillStyle = "#111111";
    ctx.font = "900 21px 'Noto Sans TC', sans-serif";
    ctx.fillText(pB.name, W - 162, y + 44);
    ctx.fillStyle = "#71717A";
    ctx.font = "600 14px 'Noto Sans TC', sans-serif";
    ctx.fillText(`${pB.char}・循環賽 ${pB.rr}`, W - 162, y + 72);
  });

  // Footer
  ctx.textAlign = "left";
  ctx.fillStyle = "#71717A";
  ctx.font = "600 14px 'Noto Sans TC', sans-serif";
  ctx.fillText(hasCustomWeights() ? "※ 本戰報已套用個人主觀權重與選手狀態微調" : "數據同步自 rengui.wenlobong.net（2027/01/01 複核最新快照）", 44, H - 24);

  ctx.textAlign = "right";
  ctx.fillStyle = "#111111";
  ctx.font = "700 14px 'Inter', sans-serif";
  ctx.fillText("andyleeyuan.github.io/sf6-s5-finals-prediction", W - 44, H - 24);

  // Trigger clean PNG download
  const a = document.createElement("a");
  a.download = `人鬼師徒S5_排點戰報_${cA.name}vs${cB.name}.png`;
  a.href = canvas.toDataURL("image/png");
  a.click();
}

// ==================== 4. 24-CHARACTER ROSTER ====================
let filterClan = "all";
let filterRole = "all";
let sortBy = "clan";

function initRoster() {
  const clanBtns = [
    ["all", "全部門派 (24)"], ["ding", "定心拳"], ["mou", "詭鬪謀"], ["su", "速雲步"], ["xin", "心奧流"]
  ];
  const roleBtns = [
    ["all", "全組別"], ["0", "導師 (4)"], ["2", "二年級 (8)"], ["1", "一年級 (12)"]
  ];
  const cg = document.getElementById("clanFilterGroup");
  const rg = document.getElementById("roleFilterGroup");

  function drawFilterBtns() {
    cg.innerHTML = clanBtns.map(([k, lbl]) => `<button class="f-btn ${filterClan === k ? "active" : ""}" data-k="${k}" type="button">${lbl}</button>`).join("");
    rg.innerHTML = roleBtns.map(([k, lbl]) => `<button class="f-btn ${filterRole === k ? "active" : ""}" data-k="${k}" type="button">${lbl}</button>`).join("");
    cg.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { filterClan = b.dataset.k; drawFilterBtns(); renderRoster(); }));
    rg.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { filterRole = b.dataset.k; drawFilterBtns(); renderRoster(); }));
  }

  document.getElementById("rosterSort").addEventListener("change", e => {
    sortBy = e.target.value;
    renderRoster();
  });

  drawFilterBtns();
  renderRoster();
}

function renderRoster() {
  let list = PLAYERS.filter(p => {
    if (filterClan !== "all" && p.clan !== filterClan) return false;
    if (filterRole !== "all" && String(p.grade) !== filterRole) return false;
    return true;
  });

  if (sortBy === "totalRate") list = [...list].sort((a, b) => (b.totalRate ?? -1) - (a.totalRate ?? -1));
  else if (sortBy === "rrRate") list = [...list].sort((a, b) => (b.rrRate ?? -1) - (a.rrRate ?? -1));
  else if (sortBy === "rankScore") list = [...list].sort((a, b) => b.rankScore - a.rankScore);

  document.getElementById("rosterGrid").innerHTML = list.map(p => {
    const c = CLANS[p.clan];
    return `
      <article class="player-card">
        <div class="p-head">
          <span class="p-clan-tag"><img src="${c.badge}" alt="" />${c.name}</span>
          <span class="p-role-tag">${p.role}</span>
        </div>
        <div class="p-sprite-box">
          <img src="${p.sprite}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="p-name-row">
          <span class="p-name">${p.name}</span>
          <span class="p-char">${p.char} (${p.ctrl})</span>
        </div>
        <div class="p-rank">${p.rank}</div>
        <div class="p-stats">
          <div><span class="muted">總勝率</span><strong>${p.totalRate !== null ? `${p.totalRate.toFixed(1)}% (${p.total})` : "門派導師"}</strong></div>
          <div><span class="muted">循環賽 EP3-4</span><strong>${p.rrRate !== null ? `${p.rrRate.toFixed(1)}% (${p.rr})` : "總教練"}</strong></div>
        </div>
        <div class="p-badge-note">${p.badge}</div>
      </article>
    `;
  }).join("");
}

// ==================== 0. MV CHAPTER JUMP ====================
const MV_CHAPTERS = [
  { t: 0,   label: "0:00 全員集結" },
  { t: 44,  label: "0:44 全 24 人列陣" },
  { t: 78,  label: "1:18 心奧流" },
  { t: 101, label: "1:41 速雲步" },
  { t: 117, label: "1:57 詭鬪謀・手轉三氣" },
  { t: 138, label: "2:18 定心拳" },
  { t: 173, label: "2:53 終局副歌" }
];

function initMvChapters() {
  const wrap = document.getElementById("mvChapters");
  const iframe = document.getElementById("mvIframe");
  if (!wrap || !iframe) return;
  wrap.innerHTML = MV_CHAPTERS.map((ch, idx) => `
    <button class="mv-chap-btn ${idx === 0 ? "active" : ""}" data-t="${ch.t}" type="button">${ch.label}</button>
  `).join("");
  wrap.querySelectorAll(".mv-chap-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".mv-chap-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const sec = Number(btn.dataset.t);
      iframe.src = `https://www.youtube-nocookie.com/embed/DMQjWPb531U?start=${sec}&autoplay=1&rel=0`;
    });
  });
}

// ==================== 5. LIVE FINALS COUNTDOWN ====================
function initCountdown() {
  const box = document.getElementById("countdownBox");
  const clock = document.getElementById("cdClock");
  if (!box || !clock) return;
  const startMs = new Date("2027-01-03T17:00:00+08:00").getTime();
  const endMs   = new Date("2027-01-03T22:00:00+08:00").getTime();

  function tick() {
    const now = Date.now();
    if (now >= startMs && now <= endMs) {
      box.innerHTML = `<a class="cd-live-link" href="https://www.twitch.tv/" target="_blank" rel="noopener noreferrer">🔴 總決賽直播進行中！前往玩樂幫 Twitch 觀賽 ↗</a>`;
      return;
    }
    if (now > endMs) {
      box.innerHTML = `<span class="cd-label">賽事狀態</span><span class="cd-clock">人鬼師徒 S5 總決賽已圓滿落幕</span>`;
      return;
    }
    const diff = Math.floor((startMs - now) / 1000);
    const d = Math.floor(diff / 86400);
    const h = String(Math.floor((diff % 86400) / 3600)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const s = String(diff % 60).padStart(2, "0");
    clock.textContent = `${d} 天 ${h} 時 ${m} 分 ${s} 秒`;
  }
  tick();
  setInterval(tick, 1000);
}

// Boot
initCountdown();
initMvChapters();
renderClanOdds();
renderMatchups();
initSimulator();
initRoster();
