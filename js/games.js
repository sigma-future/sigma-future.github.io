/* =========================================================
   SIGMA FUTURE — 作品数据
   ---------------------------------------------------------
   添加新作品：在数组末尾追加一个对象即可。
   需要提供：id / time / title / en / type / typeEn / platforms /
   year / logline / synopsis / theme / art / artAlt / artLabel /
   primary / links / meta；可选：secondary / stamp / vertical /
   demo / dossier（story / characters / features / gallery / qr /
   privacy）。页面里的作品数量、目录、首页精选、档案都会自动更新。
   ========================================================= */
window.SIGMA_GAMES = [
  {
    id: "madeleine",
    featured: true,
    time: "07:00",
    title: "早安，玛德琳",
    en: "MORNING, MADELEINE",
    type: "视觉小说",
    typeEn: "VISUAL NOVEL",
    platforms: "Windows / Android",
    year: "2020",
    logline: "一个关于战争、疾病、爱和衰亡的故事。",
    synopsis:
      "在不远的未来，一位少女在培养仓中醒来。出现在她眼前的，是一位穿着特种兵服装、自称汤姆斯的男人。",
    meta: [
      { k: "类型", v: "视觉小说" },
      { k: "平台", v: "Windows / Android" },
      { k: "制作", v: "剧本 · 美术 · 制作 / kuroya" },
      { k: "发布", v: "2020 · 独立发行" },
    ],
    theme: {
      name: "madeleine",
      layout: "wide",
      deco: "grid",
      bg: "#f2f2ea",
      ink: "#252b23",
      soft: "#4d544a",
      faint: "#7a8072",
      line: "rgba(40,46,38,.16)",
      panel: "#fbfaf3",
      accent: "#584a96",
      accentText: "#ffffff",
      btnBg: "#242b23",
      btnInk: "#f3f1e5",
      stamp: "#e35d7e",
      stampInk: "#fff2f5",
    },
    art: "assets/img/madeleine-wide.png",
    artAlt: "玛德琳坐在窗边，旁边是插着紫色花束的轮椅与盆栽",
    artLabel: "SCENE 01 — 静养室 / 07:00 AM",
    thumb: "assets/img/madeleine-cover.png",
    secondary: {
      type: "crt",
      src: "assets/img/shot-01.png",
      alt: "《早安，玛德琳》游戏截图：汤姆斯在实验基地向少女打招呼",
      label: "DIALOGUE_0001",
    },
    stamp: "FUTURE<br>ARCHIVE<br><b>0x01</b>",
    vertical: "早安，玛德琳",
    primary: {
      label: "Windows 下载",
      href: "https://pan.baidu.com/s/16BRpHKqXNnQ6iK0iIrK6Iw?pwd=ae86",
      icon: "download",
    },
    links: [
      { label: "Android · TapTap", href: "https://www.taptap.cn/app/192679" },
      { label: "好游快爆版", href: "https://www.3839.com/a/123553.htm" },
     /* {
        label: "游戏官网",
        href: "../sigma-future/MorningMadeleine/index.html",
      },*/
    ],
    demo: null,
    // 点击「完整档案」后显示的内容
    dossier: {
      story: [
        "在不远的未来，一位少女在培养仓中醒来。出现在她眼前的，是一位穿着特种兵服装、自称汤姆斯的男人。",
        "她失去了过往的一切记忆，被关在无法行动的躯体里；门外，是战争、疾病，与正在衰亡的世界。",
      ],
      dialogue: {
        text: "「早安，玛德琳。」",
        by: "男人微笑着朝少女打招呼。",
      },
      characters: [
        {
          name: "玛德琳",
          en: "MADELINE",
          tone: "violet",
          photo: true,
          img: "assets/img/char-madeleine.png",
          alt: "玛德琳，白发少女",
          desc: "被关在培养仓中的少女。由能源装置驱动生命活动，无法随意行动，甚至不能发出声音。没人知道她是谁，为什么会被遗弃在这里——连她自己，也失去了过往的一切记忆。",
        },
        {
          name: "汤姆斯",
          en: "THOMAS",
          tone: "sage",
          img: "assets/img/char-thomas.png",
          alt: "汤姆斯，穿特种兵战斗服的男人",
          desc: "穿着特种兵战斗服的中年男人，外表憔悴，似乎不久前刚经历了什么。平易近人，拥有可靠的战斗与生存技巧。在一处隐藏的实验基地中，他发现了正在沉睡的少女。",
        },
        {
          name: "雇佣兵",
          en: "MERCENARY",
          tone: "sand",
          img: "assets/img/char-mercenary.png",
          alt: "雇佣兵，武装的男子",
          desc: "战争频发的时代里随处可见的雇佣兵集团。战斗技巧不及正规军，却是一股不可忽视的力量。他们发现了这片区域的能量晶体反应，因此承接了搜寻任务。",
        },
      ],
      features: [],
      gallery: [
        {
          src: "assets/img/shot-01.png",
          alt: "汤姆斯在实验基地向少女打招呼",
          caption: "苏醒 · 07:00",
          fullCaption: "「早安，玛德琳。」",
        },
        {
          src: "assets/img/shot-02.png",
          alt: "实验基地的室内场景",
          caption: "实验基地 · B-07",
          fullCaption: "桌子底下似乎放着什么东西",
        },
        {
          src: "assets/img/shot-03.png",
          alt: "梦中的少女牵着一只手",
          caption: "梦 · 牵手",
          fullCaption: "梦里的女孩牵着一个人的手",
        },
        {
          src: "assets/img/shot-04.png",
          alt: "少女抬头望着窗外",
          caption: "窗边 · 午后",
          fullCaption: "女孩只是抬头静静望着窗外的一切",
        },
      ],
      qr: null,
      privacy: {
        label: "《早安，玛德琳》隐私政策",
        href: "../sigma-future/privacy/madeleine.html",
      },
    },
  },
  {
    id: "zeromaze",
    featured: true,
    time: "00:00",
    title: "0点迷阵",
    en: "ZERO MAZE",
    type: "休闲益智",
    typeEn: "PUZZLE",
    platforms: "网页版 / 微信小游戏",
    year: "持续更新",
    logline: "吃掉敌人，读懂数字，在零点之前解开迷阵。",
    synopsis:
      "这是一个益智类的小游戏。操作我方棋子吃掉棋盘上的敌人，发现数字中的规律，通过智力的考验——快来让你的大脑锻炼一下吧！",
    meta: [
      { k: "类型", v: "休闲益智" },
      { k: "平台", v: "网页版 / 微信小游戏" },
      { k: "制作", v: "策划 · 美术 · 制作 / kuroya" },
      //{ k: "状态", v: "持续更新" },
    ],
    theme: {
      name: "zero",
      layout: "square",
      deco: "checker",
      bg: "#241811",
      ink: "#f4e6cf",
      soft: "rgba(244,230,207,.64)",
      faint: "rgba(244,230,207,.38)",
      line: "rgba(244,230,207,.16)",
      panel: "#2a1a10",
      accent: "#d29a5f",
      accentText: "#261507",
      btnBg: "#d29a5f",
      btnInk: "#261507",
      stamp: "#d29a5f",
      stampInk: "#261507",
    },
    art: "assets/img/zero-cover.png",
    artAlt: "《0点迷阵》游戏封面：小豆丁猫与棋盘",
    artLabel: "SCENE 02 — 凌晨的棋盘 / 00:00 AM",
    thumb: "assets/img/zero-cover.png",
    secondary: {
      type: "qr",
      src: "assets/img/zero-qr.jpg",
      alt: "《0点迷阵》微信小游戏二维码",
      title: "微信扫一扫",
      text: "打开小游戏",
    },
    stamp: "ZERO MAZE<br>0x02",
    vertical: "",
    primary: { label: "立即试玩", action: "demo" },
    links: [
      //{ label: "原站打开", href: "../sigma-future/zeromaze/index.html" },
    ],
    demo: {
      label: "0点迷阵",
      href: "../sigma-future/zeromaze/index.html",
    },
    dossier: {
      story: [
        "这是一个益智类的小游戏。操作我方棋子吃掉棋盘上的敌人，发现数字中的规律，通过智力的考验。",
        "棋盘不大，但每一步都值得想一想；适合在深夜、通勤，或者任何想活动一下大脑的零点。",
      ],
      dialogue: null,
      characters: [],
      features: [
        {
          title: "数字规律",
          text: "棋盘上的每一个数字，都藏着下一步的答案。",
        },
        { title: "吃子破局", text: "操作我方棋子，吃掉棋盘上的敌人。" },
        {
          title: "即开即玩",
          text: "网页与微信小游戏双端，随时随地锻炼大脑。",
        },
      ],
      gallery: [],
      qr: {
        src: "assets/img/zero-qr.jpg",
        alt: "《0点迷阵》微信小游戏二维码",
        title: "微信扫一扫",
        text: "打开小游戏",
      },
      privacy: null,
    },
  },
];
