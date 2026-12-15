/* ============================================================
   DREAM 主页 · 配置文件
   ------------------------------------------------------------
   只改这一个文件就能更新整个网页，改完保存 → 刷新浏览器即可。
   注意：引号、逗号一律用英文半角（" , : ），别用中文符号。
   ============================================================ */

window.SITE = {

  /* ---------- 主题 ---------- */
  theme: {
    accent:  "#7dd3fc",   // 主色（冰蓝）
    accent2: "#a5b4fc",   // 辅色（淡紫）
    ink:     "#eef4ff"    // 主要文字色
  },

  /* ---------- 背景 ---------- */
  // 可选："bg-night.jpg"（星夜雪山） / "bg-morning.jpg"（晨雾湖山）
  backgroundImage: "bg-night.jpg",

  // 图片填充方式："cover" 铺满整屏（会裁掉一点边缘）；"contain" 完整显示不裁切（可能留黑边）
  backgroundFit: "cover",

  // 背景压暗程度，0 = 不压，1 = 全黑。字看不清就往上调。
  overlay: 0.36,

  /* ---------- 中间的大字与副标题 ---------- */
  wordmark: "DREAM",
  overline: "PRIVATE SPACE · 2026",
  subtitle: "山湖之间，留一处只属于自己的清净",

  // 首页自动打字的内容（逐字打出→停顿→删掉→下一条）。删掉这段就退回显示上面的 subtitle
  taglines: [
    "不过是些许风霜罢了。",
    "宿命天成命中败，仙尊悔而我不悔。",
    "岂不闻天无绝人之路，只要我想走，路就在脚下。",
    "今朝剑指叠云处，炼蛊炼人还炼天。",
    "落魄谷中寒风吹，春秋蝉鸣少年归。",
    "早岁已知世事艰，仍许飞鸿荡云间。",
    "这世间真是英杰无数啊。",
    "没有被这个世界改变，已经算得上伟大的成功。"
  ],
  signature: "胡杺宏 的个人主页",

  /* ---------- 下方按钮 ----------
     type: "link"    普通跳转，填 href
     type: "profile" 打开个人信息面板
     ---------------------------------- */
  buttons: [
    {
      type: "link",
      label: "我的网盘",
      hint: "dream.ysok.net",
      href: "https://dream.ysok.net",
      icon: "cloud",
      primary: true,
      newTab: true
    },
    {
      type: "link",
      label: "个人信息",
      hint: "查看名片",
      href: "profile.html",   // 跳转到名片页
      icon: "id",
      primary: false,
      newTab: false
    }
  ],

  /* ---------- 个人信息面板 ----------
     点「个人信息」弹出的名片，样式与之前的个人主页一致
     copy: false 的行不复制，只作占位（比如「稍后补充」）
     ---------------------------------- */
  profile: {
    kicker: "PROFILE",
    title: "个人信息",
    name: "胡杺宏",
    role: "PERSONAL PROFILE · DREAM",
    avatarText: "胡",              // 文字头像里的字
    avatarImage: "avatar.png",   // 名片头像照片
    badges: ["在线", "私人空间"],
    note: "点击任意一行即可复制",
    items: [
      { label: "名字",      value: "胡杺宏" },
      { label: "QQ",        value: "3896283865" },
      { label: "邮箱",      value: "sssufo@126.com" },
      { label: "三角洲 ID", value: "HappyDream" },
      { label: "蛋仔 ID",   value: "魂盗" },
      { label: "更多",      value: "稍后补充…", copy: false }
    ]
  },

  /* ---------- 底部 ---------- */
  footerLeft: "点击「个人信息」进入我的名片，QQ 与游戏 ID 单击即可复制",
  footerRight: "DREAM · 保持清净"
};