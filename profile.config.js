/* ============================================================
   个人主页（名片页）· 配置文件
   ------------------------------------------------------------
   从 DREAM 首页点击「个人信息」会跳到这里。
   改内容只改这个文件，保存后刷新浏览器即可。
   注意：英文引号、逗号必须用半角（" , : ）。
   ============================================================ */

window.SITE_CONFIG = {

  /* ---------- 主题色 ---------- */
  theme: {
    accentA: "#7dd3fc",   // 主色（冰蓝）
    accentB: "#a5b4fc",   // 辅色（淡紫）
    background: "#06070d" // 背景底色
  },

  /* ---------- 背景风景图 ---------- */
  // 可选："assets/bg-morning.jpg"（晨雾湖山） / "assets/bg-night.jpg"（星夜雪山）
  backgroundImage: "bg-morning.jpg",
  overlay: 0.45,          // 背景压暗程度，0 = 不压，1 = 全黑（字看不清就往上调）

  /* ---------- 基本信息 ---------- */
  name: "胡杺宏",
  avatarImage: "avatar.png",   // 头像照片，留空则用文字头像
  avatarText: "胡",       // 文字头像里的字
  title: "DREAM · 私人空间",
  location: "中国 · 云南 大理",

  /* ---------- 会逐字打出来的几句话 ---------- */
  taglines: [
    "山湖之间，留一处只属于自己的清净",
    "三角洲 HappyDream，蛋仔魂盗",
    "人间清醒，大爱仙尊"
  ],

  /* ---------- 名字后面的小标签 ---------- */
  badges: ["在线", "夜猫子", "人间清醒", "大爱仙尊"],

  /* ---------- 技能 / 关键词 ---------- */
  skills: ["三角洲行动", "蛋仔派对", "听歌", "人间清醒", "大爱仙尊"],

  /* ---------- 数字胶囊 ---------- */
  stats: [
    { value: "1",  label: "私人网盘" },
    { value: "2",  label: "常玩的游戏" },
    { value: "∞",  label: "想试的新鲜事" }
  ],

  /* ---------- 联系方式 ----------
     href 留空 = 点击自动复制 value（QQ、游戏 ID 都用这个方式）
     icon 可选：mail / github / x / wechat / game / cloud / link
     ---------------------------------- */
  links: [
    { label: "QQ",        value: "3896283865",    href: "",                        icon: "wechat" },
    { label: "邮箱",      value: "sssufo@126.com", href: "mailto:sssufo@126.com",   icon: "mail" },
    { label: "三角洲 ID", value: "HappyDream",    href: "",                        icon: "game" },
    { label: "蛋仔 ID",   value: "魂盗",           href: "",                        icon: "game" },
    { label: "我的网盘",  value: "dream.ysok.net", href: "https://dream.ysok.net", icon: "cloud", wide: true }
  ],

  /* ---------- 页脚 ---------- */
  footer: "© 2026 胡杺宏 · DREAM 私人主页"
};