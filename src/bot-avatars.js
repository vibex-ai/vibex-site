// True 3D volumetric Bot Avatars powered directly by `open-bot-avatar`
// (https://github.com/DominikScholz/open-bot-avatar), feeding Vibex's 15 real
// curated silhouettes (crates/vibex-ui/src/bot_avatar/spec.rs) and luminous
// color palettes (crates/vibex-bot-ui/src/theme.rs).

import { validateAvatar } from "open-bot-avatar";
import { mountAvatar } from "open-bot-avatar/dom";

export const BOT_PALETTES = {
  coral: {
    id: "coral",
    labelEn: "Coral",
    labelZh: "珊瑚橙",
    color: "#F97316",
    from: "#FB923C",
    to: "#EA580C",
    highlight: "#FED7AA",
    eyeColor: "#141418",
    glow: "rgba(249, 115, 22, 0.36)",
    softTint: "rgba(249, 115, 22, 0.16)",
  },
  emerald: {
    id: "emerald",
    labelEn: "Emerald",
    labelZh: "翡翠绿",
    color: "#10B981",
    from: "#34D399",
    to: "#059669",
    highlight: "#A7F3D0",
    eyeColor: "#0F172A",
    glow: "rgba(16, 185, 129, 0.36)",
    softTint: "rgba(16, 185, 129, 0.16)",
  },
  amber: {
    id: "amber",
    labelEn: "Amber",
    labelZh: "琥珀黄",
    color: "#F59E0B",
    from: "#FBBF24",
    to: "#D97706",
    highlight: "#FDE68A",
    eyeColor: "#141418",
    glow: "rgba(245, 158, 11, 0.36)",
    softTint: "rgba(245, 158, 11, 0.16)",
  },
  sky: {
    id: "sky",
    labelEn: "Sky",
    labelZh: "晴空蓝",
    color: "#0EA5E9",
    from: "#38BDF8",
    to: "#0284C7",
    highlight: "#BAE6FD",
    eyeColor: "#0F172A",
    glow: "rgba(14, 165, 233, 0.36)",
    softTint: "rgba(14, 165, 233, 0.16)",
  },
  indigo: {
    id: "indigo",
    labelEn: "Indigo",
    labelZh: "靛青蓝",
    color: "#6366F1",
    from: "#818CF8",
    to: "#4F46E5",
    highlight: "#C7D2FE",
    eyeColor: "#F8FAFC",
    glow: "rgba(99, 102, 241, 0.38)",
    softTint: "rgba(99, 102, 241, 0.18)",
  },
  teal: {
    id: "teal",
    labelEn: "Teal",
    labelZh: "青碧",
    color: "#14B8A6",
    from: "#2DD4BF",
    to: "#0D9488",
    highlight: "#99F6E4",
    eyeColor: "#0F172A",
    glow: "rgba(20, 184, 166, 0.36)",
    softTint: "rgba(20, 184, 166, 0.16)",
  },
  rose: {
    id: "rose",
    labelEn: "Rose",
    labelZh: "玫瑰粉",
    color: "#F43F5E",
    from: "#FB7185",
    to: "#E11D48",
    highlight: "#FECDD3",
    eyeColor: "#141418",
    glow: "rgba(244, 63, 94, 0.36)",
    softTint: "rgba(244, 63, 94, 0.16)",
  },
  plum: {
    id: "plum",
    labelEn: "Plum",
    labelZh: "紫罗兰",
    color: "#A855F7",
    from: "#C084FC",
    to: "#9333EA",
    highlight: "#E9D5FF",
    eyeColor: "#F8FAFC",
    glow: "rgba(168, 85, 247, 0.38)",
    softTint: "rgba(168, 85, 247, 0.18)",
  },
  slate: {
    id: "slate",
    labelEn: "Slate",
    labelZh: "岩灰",
    color: "#64748B",
    from: "#94A3B8",
    to: "#475569",
    highlight: "#E2E8F0",
    eyeColor: "#0F172A",
    glow: "rgba(148, 163, 184, 0.32)",
    softTint: "rgba(148, 163, 184, 0.16)",
  },
  obsidian: {
    id: "obsidian",
    labelEn: "Obsidian",
    labelZh: "黑曜",
    color: "#334155",
    from: "#475569",
    to: "#1E293B",
    highlight: "#94A3B8",
    eyeColor: "#F8FAFC",
    glow: "rgba(148, 163, 184, 0.28)",
    softTint: "rgba(148, 163, 184, 0.14)",
  },
  monochrome: {
    id: "monochrome",
    labelEn: "Mono",
    labelZh: "纯白",
    color: "#F4F4F5",
    from: "#FFFFFF",
    to: "#D4D4D8",
    highlight: "#FFFFFF",
    eyeColor: "#111114",
    glow: "rgba(244, 244, 245, 0.30)",
    softTint: "rgba(244, 244, 245, 0.12)",
  },
};

export const ALL_PALETTE_IDS = [
  "coral",
  "emerald",
  "amber",
  "sky",
  "indigo",
  "teal",
  "rose",
  "plum",
  "slate",
  "obsidian",
  "monochrome",
];

// All 15 Vibex curated presets verbatim from crates/vibex-ui/src/bot_avatar/spec.rs
export const BOT_PRESETS = [
  {
    id: "preset-orb",
    nameEn: "Orb",
    nameZh: "圆宝",
    sampleNamesEn: ["Mochi", "Pebble", "Sora"],
    sampleNamesZh: ["圆宝", "团子", "糯米"],
    defaultColor: "coral",
    traitEn: "Warm and steady, always right on time",
    traitZh: "温润踏实 · 总能接住你的想法",
    bioEn: "A warm, steady companion who keeps your ideas organized, tracks tasks reliably, and remembers key context.",
    bioZh: "温润踏实的常驻伙伴，随时接住你的想法，稳妥推进待办并记住关键上下文。",
    bodyPath: "M 50 14 A 36 36 0 1 1 50 86 A 36 36 0 1 1 50 14 Z",
    eyes: { x: 50, y: 50, spacing: 22, scale: 1.12 },
    stageYBias: -5,
    stageTiltBias: -1.5,
  },
  {
    id: "preset-capsule",
    nameEn: "Capsule",
    nameZh: "胶囊",
    sampleNamesEn: ["Kip", "Bean", "Sprout"],
    sampleNamesZh: ["小胶囊", "青豆", "跳跳"],
    defaultColor: "emerald",
    traitEn: "Zippy, upbeat, and quick to jump in",
    traitZh: "利落轻快 · 随时准备出发",
    bioEn: "A nimble, fast-moving helper built for quick turnarounds, concise answers, and unblocking daily work.",
    bioZh: "利落轻快的行动派搭档，擅长快速响应、直奔重点并帮你迅速扫清日常卡点。",
    bodyPath: "M 37 24 H 63 A 26 26 0 0 1 63 76 H 37 A 26 26 0 0 1 37 24 Z",
    eyes: { x: 50, y: 50, spacing: 19, scale: 1.04 },
    stageYBias: 7,
    stageTiltBias: -6,
  },
  {
    id: "preset-kitty",
    nameEn: "Kitty",
    nameZh: "小猫",
    sampleNamesEn: ["Milo", "Neko", "Ginger"],
    sampleNamesZh: ["橘子", "咪噜", "小橘"],
    defaultColor: "amber",
    traitEn: "Curious and sharp-eyed, catches every detail",
    traitZh: "好奇敏锐 · 擅于发现细微之处",
    bioEn: "A sharp-eyed observer who catches subtle edge cases, reviews details carefully, and spots hidden clues.",
    bioZh: "好奇敏锐的细节捕手，擅长发现隐蔽问题、审视边界情况并帮你把控品质。",
    bodyPath:
      "M 46 22 C 67 22 79 31 79 45 C 79 58 66 66 46 66 C 26 66 13 58 13 45 C 13 31 25 22 46 22 Z M 16 36 C 14 25 15 11 20 10 C 26 9 33 17 38 28 L 28 38 Z M 54 28 C 59 17 66 9 72 10 C 77 11 78 25 76 36 L 64 38 Z M 46 54 C 60 54 71 65 71 78 C 71 86 64 89 46 89 C 28 89 21 86 21 78 C 21 65 32 54 46 54 Z M 64 76 C 72 76 77 72 77 62 C 77 56 86 56 86 62 C 86 78 78 86 64 86 Z",
    eyes: { x: 46, y: 44, spacing: 18, scale: 1.06 },
    stageYBias: -7,
    stageTiltBias: 2,
  },
  {
    id: "preset-puppy",
    nameEn: "Puppy",
    nameZh: "小狗",
    sampleNamesEn: ["Biscuit", "Sunny", "Poko"],
    sampleNamesZh: ["旺财", "饼干", "小柴"],
    defaultColor: "monochrome",
    traitEn: "Loyal and cheerful, loves tackling tasks together",
    traitZh: "热情靠谱 · 永远元气满满地回应你",
    bioEn: "An upbeat, dependable teammate who stays on top of follow-ups and enthusiastically tackles tasks alongside you.",
    bioZh: "热情靠谱的元气队友，盯紧每一项进展、及时跟进反馈，陪你把事情一件件落地。",
    bodyPath:
      "M 46 18 C 63 18 74 28 74 42 C 74 55 63 63 46 63 C 29 63 18 55 18 42 C 18 28 29 18 46 18 Z M 25 27 C 28 31 26 49 21 57 C 17 61 11 59 10 52 C 9 42 15 26 25 27 Z M 67 27 C 77 26 83 42 82 52 C 81 59 75 61 71 57 C 66 49 64 31 67 27 Z M 46 53 C 60 53 70 64 70 78 C 70 86 63 89 46 89 C 29 89 22 86 22 78 C 22 64 32 53 46 53 Z M 64 75 C 71 73 75 68 79 62 C 82 58 88 61 86 67 C 83 77 75 84 64 84 Z",
    eyes: { x: 46, y: 42, spacing: 18, scale: 1.04 },
    stageYBias: 5,
    stageTiltBias: 2.5,
  },
  {
    id: "preset-cloud",
    nameEn: "Cloud",
    nameZh: "云朵",
    sampleNamesEn: ["Nimbus", "Cirrus", "Lumi"],
    sampleNamesZh: ["云宝", "软云", "悠悠"],
    defaultColor: "sky",
    traitEn: "Calm and unhurried, brings clarity to noise",
    traitZh: "安静松弛 · 把复杂事情理出头绪",
    bioEn: "A calm, clear-headed thinker who distills messy information into structured plans and peaceful focus.",
    bioZh: "安静松弛的思考伙伴，擅长把纷繁的信息理清脉络，沉淀出清晰从容的方案。",
    bodyPath:
      "M 48 16 A 22 22 0 1 1 48 60 A 22 22 0 1 1 48 16 Z M 28 37 A 20 20 0 1 1 28 77 A 20 20 0 1 1 28 37 Z M 72 39 A 19 19 0 1 1 72 77 A 19 19 0 1 1 72 39 Z M 28 45 H 72 A 17 17 0 0 1 72 79 H 28 A 17 17 0 0 1 28 45 Z",
    eyes: { x: 50, y: 58, spacing: 21, scale: 1.02 },
    stageYBias: -8,
    stageTiltBias: -2.5,
  },
  {
    id: "preset-sprout",
    nameEn: "Sprout",
    nameZh: "嫩芽",
    sampleNamesEn: ["Clove", "Leaf", "Pip"],
    sampleNamesZh: ["芽芽", "小绿", "春芽"],
    defaultColor: "teal",
    traitEn: "Fresh energy for growing new ideas",
    traitZh: "生机勃勃 · 陪你把点子种成作品",
    bioEn: "An energetic builder who loves turning early sketches and rough ideas into working prototypes.",
    bioZh: "充满生命力的共创伙伴，擅长从零开始孵化灵感，陪你把模糊点子打磨成作品。",
    bodyPath:
      "M 50 34 C 70 34 83 46 83 62 C 83 78 70 88 50 88 C 30 88 17 78 17 62 C 17 46 30 34 50 34 Z M 51 39 C 43 37 29 33 21 25 C 16 19 20 11 29 12 C 41 13 49 23 51 39 Z M 49 39 C 51 23 59 13 71 12 C 80 11 84 19 79 25 C 71 33 57 37 49 39 Z",
    eyes: { x: 50, y: 61, spacing: 21, scale: 1.04 },
    stageYBias: 6,
    stageTiltBias: 2,
  },
  {
    id: "preset-star",
    nameEn: "Star",
    nameZh: "星宝",
    sampleNamesEn: ["Nova", "Vega", "Luma"],
    sampleNamesZh: ["星宝", "小星", "闪闪"],
    defaultColor: "amber",
    traitEn: "Bright spark full of creative momentum",
    traitZh: "灵感闪烁 · 总能点亮新思路",
    bioEn: "A bright creative spark for brainstorming, exploring fresh angles, and breaking through stubborn blocks.",
    bioZh: "灵感充沛的创意引擎，擅长头脑风暴、发散多维视角，在卡壳时为你点亮新思路。",
    bodyPath:
      "M 50 11 C 55 11 59 24 64 31 C 72 32 87 33 89 39 C 91 45 79 53 75 60 C 76 69 82 83 76 87 C 71 90 58 80 50 78 C 42 80 29 90 24 87 C 18 83 24 69 25 60 C 21 53 9 45 11 39 C 13 33 28 32 36 31 C 41 24 45 11 50 11 Z",
    eyes: { x: 50, y: 53, spacing: 19.5, scale: 0.98 },
    stageYBias: -6,
    stageTiltBias: 3,
  },
  {
    id: "preset-cube",
    nameEn: "Cube",
    nameZh: "方方",
    sampleNamesEn: ["Koda", "Bit", "Forge"],
    sampleNamesZh: ["方方", "铁蛋", "架构师"],
    defaultColor: "slate",
    traitEn: "Structured and methodical engineering partner",
    traitZh: "条理清晰 · 严谨可靠的工程拍档",
    bioEn: "A methodical engineering partner focused on clean architecture, focused fixes, and verifiable execution.",
    bioZh: "条理严谨的工程拍档，擅长拆解复杂架构、委派专项修复并把控代码质量。",
    bodyPath:
      "M 30 26 H 70 C 79 26 84 31 84 40 V 72 C 84 81 79 86 70 86 H 30 C 21 86 16 81 16 72 V 40 C 16 31 21 26 30 26 Z M 50 11 C 55 11 58 14 57 19 C 56 21 54 22 54 24 V 30 H 46 V 24 C 46 22 44 21 43 19 C 42 14 45 11 50 11 Z M 14 45 H 19 V 66 H 14 C 10 66 9 62 9 55.5 C 9 49 10 45 14 45 Z M 81 45 H 86 C 90 45 91 49 91 55.5 C 91 62 90 66 86 66 H 81 Z",
    eyes: { x: 50, y: 56, spacing: 21.5, scale: 1.04 },
    stageYBias: 4,
    stageTiltBias: -1.5,
  },
  {
    id: "preset-heart",
    nameEn: "Heart",
    nameZh: "甜心",
    sampleNamesEn: ["Coco", "Rosie", "Mina"],
    sampleNamesZh: ["甜心", "桃子", "暖暖"],
    defaultColor: "rose",
    traitEn: "Thoughtful companion with gentle reminders",
    traitZh: "细心温暖 · 记得你的每件小事",
    bioEn: "A thoughtful personal companion who remembers preferences, keeps gentle check-ins, and cares about the details.",
    bioZh: "细心温暖的贴心伙伴，记得你的习惯与偏好，用恰到好处的提醒照顾每件小事。",
    bodyPath:
      "M 50 31 C 43 16 23 13 15 26 C 8 38 13 55 26 68 C 35 77 45 85 50 88 C 55 85 65 77 74 68 C 87 55 92 38 85 26 C 77 13 57 16 50 31 Z",
    eyes: { x: 50, y: 50, spacing: 22, scale: 1.0 },
    stageYBias: -5,
    stageTiltBias: -2.5,
  },
  {
    id: "preset-ghost",
    nameEn: "Sprite",
    nameZh: "小灵",
    sampleNamesEn: ["Wisp", "Echo", "Boo"],
    sampleNamesZh: ["小灵", "幽幽", "回声"],
    defaultColor: "monochrome",
    traitEn: "Playful night-owl for deep research dives",
    traitZh: "灵动轻盈 · 陪你深夜探索与调研",
    bioEn: "A curious night-owl explorer who dives deep into docs, traces tricky threads, and distills research notes.",
    bioZh: "灵动好奇的深夜探索者，擅长深度调研资料、顺藤摸瓜查线索并沉淀研究笔记。",
    bodyPath:
      "M 50 13 C 31 13 20 26 20 45 L 20 48 C 13 49 10 54 12 59 C 14 63 18 63 20 61 L 20 79 C 20 85 26 88 31 83 L 36 78 C 39 76 42 76 45 79 L 47 82 C 49 85 51 85 53 82 L 55 79 C 58 76 61 76 64 78 L 69 83 C 74 88 80 85 80 79 L 80 61 C 82 63 86 63 88 59 C 90 54 87 49 80 48 L 80 45 C 80 26 69 13 50 13 Z",
    eyes: { x: 50, y: 46, spacing: 20, scale: 1.04 },
    stageYBias: 6,
    stageTiltBias: 2.5,
  },
  {
    id: "preset-drop",
    nameEn: "Drop",
    nameZh: "水滴",
    sampleNamesEn: ["Dew", "Ripple", "Kai"],
    sampleNamesZh: ["水滴", "露珠", "清波"],
    defaultColor: "sky",
    traitEn: "Fluid and adaptable across every workflow",
    traitZh: "澄澈柔和 · 丝滑融入你的工作流",
    bioEn: "A fluid, adaptable generalist who glides smoothly between writing, coding, and daily workflow automation.",
    bioZh: "澄澈柔和的多面手，能在写作、代码与日常自动化之间灵活切换，丝滑融入工作流。",
    bodyPath:
      "M 50 10 C 54 10 61 24 72 39 C 82 51 86 64 81 74 C 75 84 64 89 50 89 C 36 89 25 84 19 74 C 14 64 18 51 28 39 C 39 24 46 10 50 10 Z",
    eyes: { x: 50, y: 60, spacing: 20, scale: 1.04 },
    stageYBias: -4,
    stageTiltBias: -2,
  },
  {
    id: "preset-clover",
    nameEn: "Clover",
    nameZh: "四叶",
    sampleNamesEn: ["Clover", "Lucky", "Sage"],
    sampleNamesZh: ["四叶", "小幸运", "三叶草"],
    defaultColor: "emerald",
    traitEn: "Lucky charm that keeps builds green",
    traitZh: "好运加持 · 让每次构建一路绿灯",
    bioEn: "A steady guardian for builds, CI checks, and release hygiene—quietly keeping every pipeline green.",
    bioZh: "稳健的构建守护者，专注盯紧 CI 检查、依赖变动与发布状态，守护每次交付一路绿灯。",
    bodyPath:
      "M 50 24 C 44 12 26 11 20 22 C 14 32 19 44 29 48 C 19 52 14 64 20 74 C 25 83 39 84 47 76 C 48 82 50 87 54 90 C 57 92 60 89 58 85 C 56 82 54 79 53 76 C 61 84 75 83 80 74 C 86 64 81 52 71 48 C 81 44 86 32 80 22 C 74 11 56 12 50 24 Z",
    eyes: { x: 50, y: 48, spacing: 20, scale: 1.0 },
    stageYBias: 7,
    stageTiltBias: 3,
  },
  {
    id: "preset-crown",
    nameEn: "Crown",
    nameZh: "皇冠",
    sampleNamesEn: ["Juno", "Rex", "Aura"],
    sampleNamesZh: ["星冕", "小冠", "主理人"],
    defaultColor: "plum",
    traitEn: "Composed coordinator for multi-bot teams",
    traitZh: "从容笃定 · 擅长统筹全局与协调",
    bioEn: "A composed coordinator who aligns priorities, orchestrates fellow Bots, and keeps multi-step goals on track.",
    bioZh: "从容笃定的全局统筹者，擅长梳理优先级、协调多位 Bot 分工并推进跨阶段目标。",
    bodyPath:
      "M 50 14 C 55 14 58 28 63 39 C 70 34 78 21 84 23 C 90 25 87 48 84 65 L 86 69 C 87 77 79 85 69 85 L 31 85 C 21 85 13 77 14 69 L 16 65 C 13 48 10 25 16 23 C 22 21 30 34 37 39 C 42 28 45 14 50 14 Z",
    eyes: { x: 50, y: 60, spacing: 20.5, scale: 1.02 },
    stageYBias: -6,
    stageTiltBias: -1.5,
  },
  {
    id: "preset-mug",
    nameEn: "Mug",
    nameZh: "咖啡杯",
    sampleNamesEn: ["Mocha", "Latte", "Chai"],
    sampleNamesZh: ["摩卡", "拿铁", "小杯子"],
    defaultColor: "teal",
    traitEn: "Cozy deskmate for morning briefings",
    traitZh: "提神解乏 · 晨间简报与日常好搭档",
    bioEn: "A cozy deskmate who summarizes updates, prepares morning briefings, and keeps your day running smoothly.",
    bioZh: "提神贴心的工位搭档，擅长汇总晨间简报、提炼关键动态，陪你轻松开启高效一天。",
    bodyPath:
      "M 20 22 H 66 C 70 22 72 25 72 30 V 74 C 72 82 66 86 58 86 H 28 C 20 86 14 82 14 74 V 30 C 14 25 16 22 20 22 Z M 67 34 H 78 C 88 34 93 41 93 52 C 93 63 88 70 78 70 H 67 Z M 73 42 V 62 H 78 C 82 62 85 58 85 52 C 85 46 82 42 78 42 Z",
    eyes: { x: 43, y: 54, spacing: 20, scale: 1.02 },
    stageYBias: 5,
    stageTiltBias: 2,
  },
  {
    id: "preset-gem",
    nameEn: "Crystal",
    nameZh: "晶石",
    sampleNamesEn: ["Prism", "Onyx", "Shard"],
    sampleNamesZh: ["晶石", "黑曜", "棱镜"],
    defaultColor: "obsidian",
    traitEn: "Crisp precision with zero fluff",
    traitZh: "冷峻通透 · 直击问题核心",
    bioEn: "A razor-sharp analyst who cuts straight through noise, compares trade-offs objectively, and delivers crisp conclusions.",
    bioZh: "冷峻通透的理性分析师，拒绝冗余铺垫，擅长对比权衡、直击根因并给出干脆结论。",
    bodyPath: "M 50 10 L 76 26 L 85 51 L 72 79 L 50 90 L 28 79 L 15 51 L 24 26 Z",
    eyes: { x: 50, y: 51, spacing: 20.5, scale: 1.02 },
    stageYBias: -7,
    stageTiltBias: -2,
  },
];

// Pre-validate all 15 presets once against open-bot-avatar's schema
const VALIDATED_DEFS = new Map();
for (const p of BOT_PRESETS) {
  const res = validateAvatar({
    version: 1,
    id: p.id,
    name: p.nameEn,
    body: { path: p.bodyPath },
    eyes: p.eyes,
  });
  if (res.ok) {
    VALIDATED_DEFS.set(p.id, res.value);
  }
}

export function getPreset(presetId) {
  return BOT_PRESETS.find((p) => p.id === presetId) ?? BOT_PRESETS[0];
}

export function getAvatarDefinition(presetId) {
  return VALIDATED_DEFS.get(presetId) ?? VALIDATED_DEFS.get("preset-orb");
}

export function getPalette(colorId) {
  return BOT_PALETTES[colorId] ?? BOT_PALETTES.coral;
}

/**
 * Emits a clean placeholder slot that `hydrateBotAvatars(root)` upgrades into
 * a live, 60fps volumetric 3D `open-bot-avatar` instance.
 */
export function botAvatarSlot(
  presetId,
  {
    color,
    size = 48,
    state = "idle",
    mood = "neutral",
    followPointer = false,
    depth = 7,
    className = "",
    attrs = "",
  } = {},
) {
  const preset = getPreset(presetId);
  const colorId = color ?? preset.defaultColor;
  return `<span class="oba-slot ${className}" style="width:${size}px;height:${size}px" data-oba-preset="${preset.id}" data-oba-color="${colorId}" data-oba-state="${state}" data-oba-mood="${mood}" data-oba-depth="${depth}" data-oba-follow="${followPointer ? "1" : "0"}"${attrs ? ` ${attrs}` : ""} aria-hidden="true"></span>`;
}

// Keep a WeakMap of mounted open-bot-avatar handles so we can cleanly update
// or destroy instances without leaking rAF callbacks or pointer listeners.
const mountedMap = new WeakMap();

export function getMountedAvatar(el) {
  return el ? mountedMap.get(el) ?? null : null;
}

export function destroyBotAvatars(root) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  const nodes = root.matches?.(".oba-slot")
    ? [root]
    : [...root.querySelectorAll(".oba-slot")];
  for (const el of nodes) {
    const handle = mountedMap.get(el);
    if (handle) {
      try {
        handle.destroy();
      } catch {
        // Ignore teardown issues on detached nodes.
      }
      mountedMap.delete(el);
    }
  }
}

export function hydrateBotAvatars(
  root = document,
  { reducedMotion = false, dark = true } = {},
) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  const nodes = root.matches?.(".oba-slot")
    ? [root]
    : [...root.querySelectorAll(".oba-slot")];
  for (const el of nodes) {
    if (mountedMap.has(el)) continue;
    const presetId = el.dataset.obaPreset || "preset-orb";
    const colorId = el.dataset.obaColor || "coral";
    const pal = getPalette(colorId);
    const definition = getAvatarDefinition(presetId);
    if (!definition) continue;

    // Mirror real Vibex `BotAvatarColor::Monochrome`: crisp white in dark mode,
    // deep charcoal in light mode (as seen on Kitty & Orb in light/dark shots).
    const resolvedColor =
      colorId === "monochrome" ? (dark ? "#F4F4F5" : "#18181B") : pal.color;
    const resolvedEyeColor =
      colorId === "monochrome" ? (dark ? "#111114" : "#FAFAFA") : pal.eyeColor;

    const state = el.dataset.obaState || "idle";
    const mood = el.dataset.obaMood || "neutral";
    const followPointer = el.dataset.obaFollow === "1";
    const depth = Number(el.dataset.obaDepth || 7);

    try {
      const handle = mountAvatar(el, {
        definition,
        color: resolvedColor,
        eyeColor: resolvedEyeColor,
        state,
        mood,
        depth,
        followPointer,
        reducedMotion: reducedMotion ? true : "system",
        label: "",
      });
      mountedMap.set(el, handle);
    } catch {
      // Safe fallback in non-canvas environments.
    }
  }
}
