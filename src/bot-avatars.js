// Procedural volumetric 3D Bot Avatars — faithful web rendering of Vibex's
// open-bot-avatar silhouettes (crates/vibex-ui/src/bot_avatar/spec.rs) and
// luminous color palettes (crates/vibex-bot-ui/src/theme.rs).

export const BOT_PALETTES = {
  coral: {
    id: "coral",
    labelEn: "Coral",
    labelZh: "珊瑚橙",
    back: "#9A3412",
    mid: "#C2410C",
    from: "#FB923C",
    to: "#EA580C",
    highlight: "#FED7AA",
    accent: "#F97316",
    eyeInk: "#111318",
    catchlight: "rgba(255,255,255,0.82)",
    ring: "rgba(251,146,60,0.42)",
  },
  emerald: {
    id: "emerald",
    labelEn: "Emerald",
    labelZh: "翡翠绿",
    back: "#065F46",
    mid: "#047857",
    from: "#34D399",
    to: "#059669",
    highlight: "#A7F3D0",
    accent: "#10B981",
    eyeInk: "#0F172A",
    catchlight: "rgba(255,255,255,0.82)",
    ring: "rgba(52,211,153,0.42)",
  },
  amber: {
    id: "amber",
    labelEn: "Amber",
    labelZh: "琥珀黄",
    back: "#92400E",
    mid: "#B45309",
    from: "#FBBF24",
    to: "#D97706",
    highlight: "#FDE68A",
    accent: "#F59E0B",
    eyeInk: "#111318",
    catchlight: "rgba(255,255,255,0.84)",
    ring: "rgba(251,191,36,0.42)",
  },
  sky: {
    id: "sky",
    labelEn: "Sky",
    labelZh: "晴空蓝",
    back: "#075985",
    mid: "#0369A1",
    from: "#38BDF8",
    to: "#0284C7",
    highlight: "#BAE6FD",
    accent: "#0EA5E9",
    eyeInk: "#0F172A",
    catchlight: "rgba(255,255,255,0.82)",
    ring: "rgba(56,189,248,0.42)",
  },
  indigo: {
    id: "indigo",
    labelEn: "Indigo",
    labelZh: "靛青蓝",
    back: "#312E81",
    mid: "#4338CA",
    from: "#818CF8",
    to: "#4F46E5",
    highlight: "#C7D2FE",
    accent: "#6366F1",
    eyeInk: "#F8FAFC",
    catchlight: "rgba(255,255,255,0.52)",
    ring: "rgba(129,140,248,0.44)",
  },
  teal: {
    id: "teal",
    labelEn: "Teal",
    labelZh: "青碧",
    back: "#115E59",
    mid: "#0F766E",
    from: "#2DD4BF",
    to: "#0D9488",
    highlight: "#99F6E4",
    accent: "#14B8A6",
    eyeInk: "#0F172A",
    catchlight: "rgba(255,255,255,0.82)",
    ring: "rgba(45,212,191,0.42)",
  },
  rose: {
    id: "rose",
    labelEn: "Rose",
    labelZh: "玫瑰粉",
    back: "#881337",
    mid: "#BE123C",
    from: "#FB7185",
    to: "#E11D48",
    highlight: "#FECDD3",
    accent: "#F43F5E",
    eyeInk: "#111318",
    catchlight: "rgba(255,255,255,0.80)",
    ring: "rgba(251,113,133,0.42)",
  },
  plum: {
    id: "plum",
    labelEn: "Plum",
    labelZh: "紫罗兰",
    back: "#581C87",
    mid: "#7E22CE",
    from: "#C084FC",
    to: "#9333EA",
    highlight: "#E9D5FF",
    accent: "#A855F7",
    eyeInk: "#F8FAFC",
    catchlight: "rgba(255,255,255,0.52)",
    ring: "rgba(192,132,252,0.44)",
  },
  slate: {
    id: "slate",
    labelEn: "Slate",
    labelZh: "岩灰",
    back: "#1E293B",
    mid: "#334155",
    from: "#94A3B8",
    to: "#475569",
    highlight: "#E2E8F0",
    accent: "#64748B",
    eyeInk: "#0F172A",
    catchlight: "rgba(255,255,255,0.78)",
    ring: "rgba(148,163,184,0.38)",
  },
  obsidian: {
    id: "obsidian",
    labelEn: "Obsidian",
    labelZh: "黑曜",
    back: "#090D16",
    mid: "#1E293B",
    from: "#475569",
    to: "#1E293B",
    highlight: "#94A3B8",
    accent: "#94A3B8",
    eyeInk: "#F8FAFC",
    catchlight: "rgba(255,255,255,0.58)",
    ring: "rgba(148,163,184,0.34)",
  },
  monochrome: {
    id: "monochrome",
    labelEn: "Mono",
    labelZh: "纯白",
    back: "#71717A",
    mid: "#B4B4BE",
    from: "#FFFFFF",
    to: "#D4D4D8",
    highlight: "#FFFFFF",
    accent: "#E4E4E7",
    eyeInk: "#111114",
    catchlight: "rgba(255,255,255,0.85)",
    ring: "rgba(244,244,245,0.35)",
  },
};

export const BOT_PRESETS = [
  {
    id: "preset-orb",
    nameEn: "Orb",
    nameZh: "圆宝",
    sampleEn: "Mochi",
    sampleZh: "圆宝",
    defaultColor: "coral",
    traitEn: "Warm and steady, always right on time",
    traitZh: "温润踏实 · 总能接住你的想法",
    bioEn: "A warm, steady companion who keeps your ideas organized, tracks tasks reliably, and remembers key context.",
    bioZh: "温润踏实的常驻伙伴，随时接住你的想法，稳妥推进待办并记住关键上下文。",
    bodyPath: "M 50 14 A 36 36 0 1 1 50 86 A 36 36 0 1 1 50 14 Z",
    eyes: { x: 50, y: 50, spacing: 22, scale: 1.12 },
  },
  {
    id: "preset-capsule",
    nameEn: "Capsule",
    nameZh: "胶囊",
    sampleEn: "Kip",
    sampleZh: "小胶囊",
    defaultColor: "emerald",
    traitEn: "Zippy, upbeat, and quick to jump in",
    traitZh: "利落轻快 · 随时准备出发",
    bioEn: "A nimble, fast-moving helper built for quick turnarounds, concise answers, and unblocking daily work.",
    bioZh: "利落轻快的行动派搭档，擅长快速响应、直奔重点并帮你迅速扫清日常卡点。",
    bodyPath: "M 37 24 H 63 A 26 26 0 0 1 63 76 H 37 A 26 26 0 0 1 37 24 Z",
    eyes: { x: 50, y: 50, spacing: 19, scale: 1.04 },
  },
  {
    id: "preset-kitty",
    nameEn: "Kitty",
    nameZh: "小猫",
    sampleEn: "Milo",
    sampleZh: "橘子",
    defaultColor: "amber",
    traitEn: "Curious and sharp-eyed, catches every detail",
    traitZh: "好奇敏锐 · 擅于发现细微之处",
    bioEn: "A sharp-eyed observer who catches subtle edge cases, reviews details carefully, and spots hidden clues.",
    bioZh: "好奇敏锐的细节捕手，擅长发现隐蔽问题、审视边界情况并帮你把控品质。",
    bodyPath:
      "M 46 22 C 67 22 79 31 79 45 C 79 58 66 66 46 66 C 26 66 13 58 13 45 C 13 31 25 22 46 22 Z M 16 36 C 14 25 15 11 20 10 C 26 9 33 17 38 28 L 28 38 Z M 54 28 C 59 17 66 9 72 10 C 77 11 78 25 76 36 L 64 38 Z M 46 54 C 60 54 71 65 71 78 C 71 86 64 89 46 89 C 28 89 21 86 21 78 C 21 65 32 54 46 54 Z M 64 76 C 72 76 77 72 77 62 C 77 56 86 56 86 62 C 86 78 78 86 64 86 Z",
    eyes: { x: 46, y: 44, spacing: 18, scale: 1.06 },
  },
  {
    id: "preset-puppy",
    nameEn: "Puppy",
    nameZh: "小狗",
    sampleEn: "Biscuit",
    sampleZh: "饼干",
    defaultColor: "monochrome",
    traitEn: "Loyal and cheerful, loves tackling tasks together",
    traitZh: "热情靠谱 · 永远元气满满地回应你",
    bioEn: "An upbeat, dependable teammate who stays on top of follow-ups and enthusiastically tackles tasks alongside you.",
    bioZh: "热情靠谱的元气队友，盯紧每一项进展、及时跟进反馈，陪你把事情一件件落地。",
    bodyPath:
      "M 46 18 C 63 18 74 28 74 42 C 74 55 63 63 46 63 C 29 63 18 55 18 42 C 18 28 29 18 46 18 Z M 25 27 C 28 31 26 49 21 57 C 17 61 11 59 10 52 C 9 42 15 26 25 27 Z M 67 27 C 77 26 83 42 82 52 C 81 59 75 61 71 57 C 66 49 64 31 67 27 Z M 46 53 C 60 53 70 64 70 78 C 70 86 63 89 46 89 C 29 89 22 86 22 78 C 22 64 32 53 46 53 Z M 64 75 C 71 73 75 68 79 62 C 82 58 88 61 86 67 C 83 77 75 84 64 84 Z",
    eyes: { x: 46, y: 42, spacing: 18, scale: 1.04 },
  },
  {
    id: "preset-cloud",
    nameEn: "Cloud",
    nameZh: "云朵",
    sampleEn: "Nimbus",
    sampleZh: "云宝",
    defaultColor: "sky",
    traitEn: "Calm and unhurried, brings clarity to noise",
    traitZh: "安静松弛 · 把复杂事情理出头绪",
    bioEn: "A calm, clear-headed thinker who distills messy information into structured plans and peaceful focus.",
    bioZh: "安静松弛的思考伙伴，擅长把纷繁的信息理清脉络，沉淀出清晰从容的方案。",
    bodyPath:
      "M 48 16 A 22 22 0 1 1 48 60 A 22 22 0 1 1 48 16 Z M 28 37 A 20 20 0 1 1 28 77 A 20 20 0 1 1 28 37 Z M 72 39 A 19 19 0 1 1 72 77 A 19 19 0 1 1 72 39 Z M 28 45 H 72 A 17 17 0 0 1 72 79 H 28 A 17 17 0 0 1 28 45 Z",
    eyes: { x: 50, y: 58, spacing: 21, scale: 1.02 },
  },
  {
    id: "preset-sprout",
    nameEn: "Sprout",
    nameZh: "嫩芽",
    sampleEn: "Clove",
    sampleZh: "芽芽",
    defaultColor: "teal",
    traitEn: "Fresh energy for growing new ideas",
    traitZh: "生机勃勃 · 陪你把点子种成作品",
    bioEn: "An energetic builder who loves turning early sketches and rough ideas into working prototypes.",
    bioZh: "充满生命力的共创伙伴，擅长从零开始孵化灵感，陪你把模糊点子打磨成作品。",
    bodyPath:
      "M 50 34 C 70 34 83 46 83 62 C 83 78 70 88 50 88 C 30 88 17 78 17 62 C 17 46 30 34 50 34 Z M 51 39 C 43 37 29 33 21 25 C 16 19 20 11 29 12 C 41 13 49 23 51 39 Z M 49 39 C 51 23 59 13 71 12 C 80 11 84 19 79 25 C 71 33 57 37 49 39 Z",
    eyes: { x: 50, y: 61, spacing: 21, scale: 1.04 },
  },
  {
    id: "preset-star",
    nameEn: "Star",
    nameZh: "星宝",
    sampleEn: "Nova",
    sampleZh: "星宝",
    defaultColor: "amber",
    traitEn: "Bright spark full of creative momentum",
    traitZh: "灵感闪烁 · 总能点亮新思路",
    bioEn: "A bright creative spark for brainstorming, exploring fresh angles, and breaking through stubborn blocks.",
    bioZh: "灵感充沛的创意引擎，擅长头脑风暴、发散多维视角，在卡壳时为你点亮新思路。",
    bodyPath:
      "M 50 11 C 55 11 59 24 64 31 C 72 32 87 33 89 39 C 91 45 79 53 75 60 C 76 69 82 83 76 87 C 71 90 58 80 50 78 C 42 80 29 90 24 87 C 18 83 24 69 25 60 C 21 53 9 45 11 39 C 13 33 28 32 36 31 C 41 24 45 11 50 11 Z",
    eyes: { x: 50, y: 53, spacing: 19.5, scale: 0.98 },
  },
  {
    id: "preset-cube",
    nameEn: "Cube",
    nameZh: "方方",
    sampleEn: "Koda",
    sampleZh: "方方",
    defaultColor: "slate",
    traitEn: "Structured and methodical engineering partner",
    traitZh: "条理清晰 · 严谨可靠的工程拍档",
    bioEn: "A methodical engineering partner focused on clean architecture, focused fixes, and verifiable execution.",
    bioZh: "条理严谨的工程拍档，擅长拆解复杂架构、委派专项修复并把控代码质量。",
    bodyPath:
      "M 30 26 H 70 C 79 26 84 31 84 40 V 72 C 84 81 79 86 70 86 H 30 C 21 86 16 81 16 72 V 40 C 16 31 21 26 30 26 Z M 50 11 C 55 11 58 14 57 19 C 56 21 54 22 54 24 V 30 H 46 V 24 C 46 22 44 21 43 19 C 42 14 45 11 50 11 Z M 14 45 H 19 V 66 H 14 C 10 66 9 62 9 55.5 C 9 49 10 45 14 45 Z M 81 45 H 86 C 90 45 91 49 91 55.5 C 91 62 90 66 86 66 H 81 Z",
    eyes: { x: 50, y: 56, spacing: 21.5, scale: 1.04 },
  },
  {
    id: "preset-heart",
    nameEn: "Heart",
    nameZh: "甜心",
    sampleEn: "Coco",
    sampleZh: "甜心",
    defaultColor: "rose",
    traitEn: "Thoughtful companion with gentle reminders",
    traitZh: "细心温暖 · 记得你的每件小事",
    bioEn: "A thoughtful personal companion who remembers preferences, keeps gentle check-ins, and cares about the details.",
    bioZh: "细心温暖的贴心伙伴，记得你的习惯与偏好，用恰到好处的提醒照顾每件小事。",
    bodyPath:
      "M 50 31 C 43 16 23 13 15 26 C 8 38 13 55 26 68 C 35 77 45 85 50 88 C 55 85 65 77 74 68 C 87 55 92 38 85 26 C 77 13 57 16 50 31 Z",
    eyes: { x: 50, y: 50, spacing: 22, scale: 1.0 },
  },
  {
    id: "preset-ghost",
    nameEn: "Sprite",
    nameZh: "小灵",
    sampleEn: "Wisp",
    sampleZh: "小灵",
    defaultColor: "monochrome",
    traitEn: "Playful night-owl for deep research dives",
    traitZh: "灵动轻盈 · 陪你深夜探索与调研",
    bioEn: "A curious night-owl explorer who dives deep into docs, traces tricky threads, and distills research notes.",
    bioZh: "灵动好奇的深夜探索者，擅长深度调研资料、顺藤摸瓜查线索并沉淀研究笔记。",
    bodyPath:
      "M 50 13 C 31 13 20 26 20 45 L 20 48 C 13 49 10 54 12 59 C 14 63 18 63 20 61 L 20 79 C 20 85 26 88 31 83 L 36 78 C 39 76 42 76 45 79 L 47 82 C 49 85 51 85 53 82 L 55 79 C 58 76 61 76 64 78 L 69 83 C 74 88 80 85 80 79 L 80 61 C 82 63 86 63 88 59 C 90 54 87 49 80 48 L 80 45 C 80 26 69 13 50 13 Z",
    eyes: { x: 50, y: 46, spacing: 20, scale: 1.04 },
  },
  {
    id: "preset-drop",
    nameEn: "Drop",
    nameZh: "水滴",
    sampleEn: "Dew",
    sampleZh: "水滴",
    defaultColor: "sky",
    traitEn: "Fluid and adaptable across every workflow",
    traitZh: "澄澈柔和 · 丝滑融入你的工作流",
    bioEn: "A fluid, adaptable generalist who glides smoothly between writing, coding, and daily workflow automation.",
    bioZh: "澄澈柔和的多面手，能在写作、代码与日常自动化之间灵活切换，丝滑融入工作流。",
    bodyPath:
      "M 50 10 C 54 10 61 24 72 39 C 82 51 86 64 81 74 C 75 84 64 89 50 89 C 36 89 25 84 19 74 C 14 64 18 51 28 39 C 39 24 46 10 50 10 Z",
    eyes: { x: 50, y: 60, spacing: 20, scale: 1.04 },
  },
  {
    id: "preset-clover",
    nameEn: "Clover",
    nameZh: "四叶",
    sampleEn: "Clover",
    sampleZh: "四叶",
    defaultColor: "emerald",
    traitEn: "Lucky charm that keeps builds green",
    traitZh: "好运加持 · 让每次构建一路绿灯",
    bioEn: "A steady guardian for builds, CI checks, and release hygiene—quietly keeping every pipeline green.",
    bioZh: "稳健的构建守护者，专注盯紧 CI 检查、依赖变动与发布状态，守护每次交付一路绿灯。",
    bodyPath:
      "M 50 24 C 44 12 26 11 20 22 C 14 32 19 44 29 48 C 19 52 14 64 20 74 C 25 83 39 84 47 76 C 48 82 50 87 54 90 C 57 92 60 89 58 85 C 56 82 54 79 53 76 C 61 84 75 83 80 74 C 86 64 81 52 71 48 C 81 44 86 32 80 22 C 74 11 56 12 50 24 Z",
    eyes: { x: 50, y: 48, spacing: 20, scale: 1.0 },
  },
  {
    id: "preset-crown",
    nameEn: "Crown",
    nameZh: "皇冠",
    sampleEn: "Juno",
    sampleZh: "星冕",
    defaultColor: "plum",
    traitEn: "Composed coordinator for multi-bot teams",
    traitZh: "从容笃定 · 擅长统筹全局与协调",
    bioEn: "A composed coordinator who aligns priorities, orchestrates fellow Bots, and keeps multi-step goals on track.",
    bioZh: "从容笃定的全局统筹者，擅长梳理优先级、协调多位 Bot 分工并推进跨阶段目标。",
    bodyPath:
      "M 50 14 C 55 14 58 28 63 39 C 70 34 78 21 84 23 C 90 25 87 48 84 65 L 86 69 C 87 77 79 85 69 85 L 31 85 C 21 85 13 77 14 69 L 16 65 C 13 48 10 25 16 23 C 22 21 30 34 37 39 C 42 28 45 14 50 14 Z",
    eyes: { x: 50, y: 60, spacing: 20.5, scale: 1.02 },
  },
  {
    id: "preset-mug",
    nameEn: "Mug",
    nameZh: "咖啡杯",
    sampleEn: "Mocha",
    sampleZh: "摩卡",
    defaultColor: "teal",
    traitEn: "Cozy deskmate for morning briefings",
    traitZh: "提神解乏 · 晨间简报与日常好搭档",
    bioEn: "A cozy deskmate who summarizes updates, prepares morning briefings, and keeps your day running smoothly.",
    bioZh: "提神贴心的工位搭档，擅长汇总晨间简报、提炼关键动态，陪你轻松开启高效一天。",
    bodyPath:
      "M 20 22 H 66 C 70 22 72 25 72 30 V 74 C 72 82 66 86 58 86 H 28 C 20 86 14 82 14 74 V 30 C 14 25 16 22 20 22 Z M 67 34 H 78 C 88 34 93 41 93 52 C 93 63 88 70 78 70 H 67 Z M 73 42 V 62 H 78 C 82 62 85 58 85 52 C 85 46 82 42 78 42 Z",
    eyes: { x: 43, y: 54, spacing: 20, scale: 1.02 },
    fillRule: "evenodd",
  },
  {
    id: "preset-gem",
    nameEn: "Crystal",
    nameZh: "晶石",
    sampleEn: "Prism",
    sampleZh: "晶石",
    defaultColor: "obsidian",
    traitEn: "Crisp precision with zero fluff",
    traitZh: "冷峻通透 · 直击问题核心",
    bioEn: "A razor-sharp analyst who cuts straight through noise, compares trade-offs objectively, and delivers crisp conclusions.",
    bioZh: "冷峻通透的理性分析师，拒绝冗余铺垫，擅长对比权衡、直击根因并给出干脆结论。",
    bodyPath: "M 50 10 L 76 26 L 85 51 L 72 79 L 50 90 L 28 79 L 15 51 L 24 26 Z",
    eyes: { x: 50, y: 51, spacing: 20.5, scale: 1.02 },
  },
];

let avatarUid = 0;

export function getPreset(presetId) {
  return BOT_PRESETS.find((p) => p.id === presetId) ?? BOT_PRESETS[0];
}

export function getPalette(colorId) {
  return BOT_PALETTES[colorId] ?? BOT_PALETTES.coral;
}

/**
 * Renders a volumetric 3D SVG Bot avatar matching Vibex's layered silhouette
 * shading, crown specular gloss, expressive eyes, and mood overlays.
 */
export function renderBotAvatarSvg(
  presetId,
  {
    color,
    size = 44,
    mood = "active",
    shadow = true,
    className = "",
  } = {},
) {
  const preset = getPreset(presetId);
  const pal = getPalette(color ?? preset.defaultColor);
  avatarUid += 1;
  const uid = `vbav_${avatarUid}`;
  const fillRuleAttr = preset.fillRule ? ` fill-rule="${preset.fillRule}"` : "";

  const lx = preset.eyes.x - preset.eyes.spacing / 2;
  const rx = preset.eyes.x + preset.eyes.spacing / 2;
  const ey = preset.eyes.y;
  const er = 4.6 * preset.eyes.scale;

  let eyesMarkup = "";
  if (mood === "paused") {
    eyesMarkup = `
      <path d="M ${(lx - er).toFixed(1)} ${ey.toFixed(1)} Q ${lx.toFixed(1)} ${(ey + er * 0.75).toFixed(1)} ${(lx + er).toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${pal.eyeInk}" stroke-width="2.7" stroke-linecap="round" />
      <path d="M ${(rx - er).toFixed(1)} ${ey.toFixed(1)} Q ${rx.toFixed(1)} ${(ey + er * 0.75).toFixed(1)} ${(rx + er).toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${pal.eyeInk}" stroke-width="2.7" stroke-linecap="round" />
    `;
  } else if (mood === "listening") {
    eyesMarkup = `
      <ellipse cx="${lx.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${(er * 0.96).toFixed(1)}" ry="${(er * 1.15).toFixed(1)}" fill="${pal.eyeInk}" />
      <ellipse cx="${rx.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${(er * 0.96).toFixed(1)}" ry="${(er * 1.15).toFixed(1)}" fill="${pal.eyeInk}" />
      <circle cx="${(lx - er * 0.3).toFixed(1)}" cy="${(ey - er * 0.35).toFixed(1)}" r="${(er * 0.34).toFixed(1)}" fill="${pal.catchlight}" />
      <circle cx="${(rx - er * 0.3).toFixed(1)}" cy="${(ey - er * 0.35).toFixed(1)}" r="${(er * 0.34).toFixed(1)}" fill="${pal.catchlight}" />
    `;
  } else {
    eyesMarkup = `
      <ellipse cx="${lx.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${(er * 0.92).toFixed(1)}" ry="${(er * 1.06).toFixed(1)}" fill="${pal.eyeInk}" />
      <ellipse cx="${rx.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${(er * 0.92).toFixed(1)}" ry="${(er * 1.06).toFixed(1)}" fill="${pal.eyeInk}" />
      <circle cx="${(lx - er * 0.28).toFixed(1)}" cy="${(ey - er * 0.32).toFixed(1)}" r="${(er * 0.32).toFixed(1)}" fill="${pal.catchlight}" />
      <circle cx="${(rx - er * 0.28).toFixed(1)}" cy="${(ey - er * 0.32).toFixed(1)}" r="${(er * 0.32).toFixed(1)}" fill="${pal.catchlight}" />
    `;
  }

  let moodOverlay = "";
  if (mood === "working") {
    moodOverlay = `
      <g class="vx-bot-orbit">
        <ellipse cx="50" cy="54" rx="45" ry="15" fill="none" stroke="${pal.highlight}" stroke-opacity="0.72" stroke-width="2.4" stroke-dasharray="48 92" stroke-linecap="round" transform="rotate(-14 50 54)" />
        <ellipse cx="50" cy="54" rx="45" ry="15" fill="none" stroke="${pal.from}" stroke-opacity="0.52" stroke-width="1.6" stroke-dasharray="28 112" stroke-dashoffset="68" stroke-linecap="round" transform="rotate(-14 50 54)" />
      </g>
    `;
  } else if (mood === "needs-you") {
    moodOverlay = `
      <g class="vx-bot-mark is-needs-you">
        <circle cx="84" cy="20" r="12" fill="#F59E0B" stroke="#0B0C0F" stroke-width="2.4" />
        <path d="M 84 14 V 21" stroke="#111318" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="84" cy="25.2" r="1.45" fill="#111318" />
      </g>
    `;
  } else if (mood === "thinking") {
    moodOverlay = `
      <g class="vx-bot-mark is-thinking">
        <rect x="66" y="7" width="28" height="15" rx="7.5" fill="#17191F" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
        <circle class="vx-tdot d1" cx="74" cy="14.5" r="2.1" fill="${pal.highlight}" />
        <circle class="vx-tdot d2" cx="80" cy="14.5" r="2.1" fill="${pal.highlight}" />
        <circle class="vx-tdot d3" cx="86" cy="14.5" r="2.1" fill="${pal.highlight}" />
      </g>
    `;
  } else if (mood === "listening") {
    moodOverlay = `
      <circle class="vx-bot-listen-ring" cx="50" cy="50" r="46" fill="none" stroke="${pal.from}" stroke-opacity="0.45" stroke-width="2" />
    `;
  }

  return `<svg class="vx-bot-svg is-mood-${mood} ${className}" width="${size}" height="${size}" viewBox="-6 -4 112 112" aria-hidden="true">
    <defs>
      <radialGradient id="${uid}_body" cx="35%" cy="26%" r="76%">
        <stop offset="0%" stop-color="${pal.highlight}" />
        <stop offset="32%" stop-color="${pal.from}" />
        <stop offset="100%" stop-color="${pal.to}" />
      </radialGradient>
      <radialGradient id="${uid}_gloss" cx="36%" cy="22%" r="48%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.52)" />
        <stop offset="55%" stop-color="rgba(255,255,255,0.12)" />
        <stop offset="100%" stop-color="rgba(255,255,255,0)" />
      </radialGradient>
      <clipPath id="${uid}_clip">
        <path d="${preset.bodyPath}"${fillRuleAttr} />
      </clipPath>
    </defs>
    ${shadow ? `<ellipse class="vx-bot-ground" cx="51" cy="95" rx="28" ry="6.5" fill="rgba(0,0,0,0.42)" />` : ""}
    <g class="vx-bot-body">
      <path d="${preset.bodyPath}"${fillRuleAttr} fill="${pal.back}" transform="translate(2.6, 4.4)" opacity="0.92" />
      <path d="${preset.bodyPath}"${fillRuleAttr} fill="${pal.mid}" transform="translate(1.3, 2.2)" />
      <path d="${preset.bodyPath}"${fillRuleAttr} fill="url(#${uid}_body)" stroke="rgba(255,255,255,0.22)" stroke-width="0.9" />
      <ellipse cx="38" cy="28" rx="34" ry="26" fill="url(#${uid}_gloss)" clip-path="url(#${uid}_clip)" />
      <g class="vx-bot-eyes" style="transform-origin: ${preset.eyes.x}px ${preset.eyes.y}px;">
        ${eyesMarkup}
      </g>
    </g>
    ${moodOverlay}
  </svg>`;
}
