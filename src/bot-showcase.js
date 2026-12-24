// Flagship Vibex Bot showcase section (#bot) — inspired by grok.com/product/bot's
// expressive, character-forward dark editorial aesthetic while delivering a strict
// 1:1 recreation of Vibex v0.2.0's real Native Shell (nsh) UI:
// - Live 9-Bot interactive open-bot-avatar 3D Parade right on the page
// - Full-width 1280x760 1:1 Vibex Desktop Bot Showcase across 5 real surfaces:
//   1. Bot Space (app.rs sidebar + chat.rs floating 68px header + inspector/hero.rs)
//   2. SayGo (live_pill.rs Stage 1/2/3 floating mascot + 3 translucent subtitles)
//   3. Bot Live Stage (bot_stage.rs zero-IDE 4-in-1 companion stage)
//   4. Multi-Bot Rooms (chat.rs render_room_chat_stage + cross-instance federation)
//   5. Adoption Studio (studio.rs + carousel.rs 15-preset parade & 3D orbit)
// - 4-pillar Bot capability strip

import {
  ALL_PALETTE_IDS,
  BOT_PALETTES,
  BOT_PRESETS,
  botAvatarSlot,
  destroyBotAvatars,
  getMountedAvatar,
  getPalette,
  getPreset,
  hydrateBotAvatars,
} from "./bot-avatars.js";

const BOT_VIEWS = ["workspace", "saygo", "stage", "rooms", "workshop"];
const BOT_VIEW_DURATIONS = {
  workspace: 16000,
  saygo: 16000,
  stage: 16000,
  rooms: 15000,
  workshop: 20000,
};

const PARADE_CAST = [
  { preset: "preset-cloud", color: "sky", state: "idle", mood: "neutral", roleEn: "Researcher", roleZh: "深度调研", nameEn: "Nimbus", nameZh: "云宝", y: 12, size: 78 },
  { preset: "preset-capsule", color: "emerald", state: "working", mood: "happy", roleEn: "Quick Unblocker", roleZh: "快速行动", nameEn: "Kip", nameZh: "小胶囊", y: -4, size: 84 },
  { preset: "preset-kitty", color: "amber", state: "idle", mood: "neutral", roleEn: "Repo Steward", roleZh: "仓库大管家", nameEn: "Milo", nameZh: "橘子", y: 6, size: 92 },
  { preset: "preset-orb", color: "coral", state: "idle", mood: "happy", roleEn: "Release Companion", roleZh: "发布常驻伙伴", nameEn: "Mochi", nameZh: "圆宝", y: -12, size: 108, hero: true },
  { preset: "preset-cube", color: "slate", state: "working", mood: "neutral", roleEn: "Architect", roleZh: "架构拍档", nameEn: "Koda", nameZh: "方方", y: 4, size: 92 },
  { preset: "preset-clover", color: "emerald", state: "idle", mood: "happy", roleEn: "CI Guardian", roleZh: "构建守护", nameEn: "Clover", nameZh: "四叶", y: -6, size: 84 },
  { preset: "preset-crown", color: "plum", state: "idle", mood: "neutral", roleEn: "Coordinator", roleZh: "团队统筹", nameEn: "Juno", nameZh: "星冕", y: 10, size: 80 },
  { preset: "preset-heart", color: "rose", state: "idle", mood: "happy", roleEn: "Daily Digest", roleZh: "贴心简报", nameEn: "Coco", nameZh: "甜心", y: -2, size: 76 },
  { preset: "preset-gem", color: "obsidian", state: "waiting", mood: "neutral", roleEn: "Analyst", roleZh: "理性分析", nameEn: "Prism", nameZh: "晶石", y: 14, size: 74 },
];

const PET_WHISPERS = {
  en: ["Happy to meet you!", "Ready whenever you are.", "Thanks for the pat!", "Let's ship something great."],
  zh: ["摸头收到，很开心认识你", "随时准备出发", "这个名字听起来不错", "一起把事情做好吧"],
};

const PREVIEW_STATES = ["idle", "thinking", "working", "waiting", "done"];

const BOT_COPY = {
  en: {
    eyebrow: "NEW IN v0.2.0 · VIBEX BOT",
    title: "Autonomous bots<br /><em>that stay with your work</em>",
    copy: "Persistent assistants built on the same local-first runtime—each with a volumetric 3D avatar, long-term DREAM memory, parallel topics, its own Agent runtime, SayGo voice co-pilot, and a 4-in-1 Live Stage.",
    paradeHint: "Move cursor to catch their gaze · click any Bot to celebrate",
    docLink: "Read the Vibex Bot guide",
    tabs: {
      workspace: "Bot Space",
      saygo: "SayGo Co-Pilot",
      stage: "Live Stage",
      rooms: "Multi-Bot Rooms",
      workshop: "Adoption Studio",
    },
    captions: {
      workspace: "1:1 Native Shell Bot Space — top nav + Projects/Bots switcher, floating 68px Bot mascot header, parallel /btw topics, worktree custody, and Contact-Sheet Inspector.",
      saygo: "1:1 Vibex Bot SayGo — frameless 68px floating mascot with live voice equalizer, 3 translucent depth-faded subtitles, hover quick bar, and Guide / CoOp / Demonstrate modes.",
      stage: "1:1 Bot Live Stage — conversation-first Bot thread with zero IDE chrome, paired with a resizable 4-in-1 companion stage for Agent Canvas, Browser, Computer, and Phone.",
      rooms: "1:1 Multi-Bot Group Room — floating clustered group avatar, @bot routing & handoff chains, and cross-instance federated Bots working on paired remote machines.",
      workshop: "1:1 Bot Adoption Studio — gliding 15-preset 3D parade with pointer gaze, spring-to-center hero selection, drag-to-orbit 3D rotation, pet reactions, and per-Bot runtime binding.",
    },
    pillars: [
      { title: "15 3D Avatars & Moods", desc: "Powered by open-bot-avatar with real 3D volume, cursor gaze tracking, drag-to-orbit, 6 live agent states, and 11 luminous palettes." },
      { title: "SayGo Offline Voice", desc: "Built-in SenseVoice Small + Silero VAD offline STT, animated floating subtitles, click-through guidance, and polite CoOp auto-yield." },
      { title: "DREAM Memory & /btw", desc: "Split persistent memory cards distilled automatically, parallel direct topics (/btw fork, /reset undo), and scheduled routines." },
      { title: "Zero-Trust Custody", desc: "Managed project sessions run in isolated Git worktrees with a live takeover bar; Repo Steward & SayGo never bypass human approval." },
    ],
    ws: {
      allInstances: "All Instances",
      instLocal: "Office",
      newBot: "New Bot",
      configCenter: "Config Center",
      usage: "Usage Statistics",
      repoHub: "Repo Hub",
      projects: "Projects",
      bots: "Bots",
      rooms: "Rooms",
      roomTitle: "Mochi, Kip, Nimbus",
      roomSub: "3 Bots group room",
      groupEng: "Engineering",
      otherBots: "Other Bots",
      topicMain: "Main",
      topicMainTitle: "Main",
      topicBtw: "/btw Stream parser",
      topicRelease: "Release notes",
      saygoBtn: "Start SayGo",
      newTopicBtn: "New topic",
      evoTag: "Avatar updated",
      evo3d: "3D Silhouette",
      evo1Title: "Mecha Prime",
      evo1Color: "Indigo",
      evo2Title: "Mecha Prime",
      evo2Color: "Amber",
      b1Lead: "Done! New look is 「Mecha Prime」 (revision 3):",
      b1Items: [
        "Added classic head crest and twin side ear antennae",
        "Sculpted angular helmet faceplate and armored chin guard",
        "Finished with shoulder plates in `indigo`",
      ],
      b1Outro: "Sharp enough? Want Bumblebee `amber` or taller antennae? Just say the word~",
      u1: "Switch the finish to Bumblebee yellow",
      b2Lead: "Switched to Bumblebee `amber` (revision 4), keeping the exact mecha silhouette!",
      b2Outro: "Feels even more energetic—want to tweak anything else, or ready to start shipping?",
      turnDone: "Completed 2 actions this turn",
      predictHint: "Looks great, let's get to work",
      runtimePill: "Agent Account/Gemini Helium",
      effortLow: "Low",
      quick: { pause: "Pause", topic: "New chat", soul: "SOUL", export: "Export" },
      inspTabs: { activity: "Activity", library: "Library", access: "Access" },
      welcomeGreet: "Hi! I'm {name}, glad to officially join your companion lineup~",
      welcomeBody: "No repository bound yet—just let me know whenever you're ready. Whether breaking down specs, delegating code tasks, or keeping track of daily chores, I've got you covered. Where should we start today?",
      welcomeChips: [
        "Inspect my current workspace & projects",
        "Set up a daily morning briefing routine",
        "Remember my working preferences first",
        "Chat about what you can take off my plate",
      ],
      actEmptyTitle: "No pending items right now",
      actEmptyDesc: "Tasks, background engineering runs, and scheduled patrols assigned in chat will appear live here.",
      actAutoHead: "Automation & Watches",
      actPatrol: "Proactive Patrol",
      actTopicsHead: "Topics",
      actTopicMeta: "Yesterday 15:00 · 1 message",
      actTodayHead: "Today's Progress (24H)",
      actRefresh: "Refresh",
      actDelivered: "0 delivered",
      actBlockers: "0 blockers",
      libMemTitle: "Long-term Memory",
      libMemStats: "1 / 200 entries · 9 B",
      libMemForget: "Forget by keyword",
      libMemOrganize: "Distill history",
      libSoulTitle: "Personality & Rules",
      libSoulDesc: "Define tone, behavioral boundaries, and collaboration rules",
      libNotesHead: "Topic Notes",
      libNotesDesc: "Capture long-term project or domain references consulted automatically in chat.",
      libFilesHead: "Workspace Files",
      accSaygoSub: "Voice & pointer co-pilot for this desktop",
      accSaygoStart: "Start SayGo",
      accSaygoCfg: "Configure",
      accSaygoModes: ["Guide only", "CoOp", "Demonstrate"],
      accProjHead: "Accessible Projects",
      accProjMore: "Manage 6 more projects",
      accRemoteHead: "Remote Device Access",
      accManage: "Manage",
      accUnauth: "Not granted",
      accHandoff: "Handoff Workspaces",
      accCollab: "Collaborate with Bots",
      accCollabList: "Mochi · Kip",
      setTitle: "Settings",
      setSec1: "Engine & Identity",
      setModel: "Agent & Model",
      setModelVal: "Agent Account/Gemini H...",
      setLook: "Avatar & Behavior",
      setLookVal: "Warm Detailed · Standard",
      setTag: "Tags & Groups",
      setTagVal: "Engineering",
      setEnabled: "Enabled",
      setSec2: "Automation & Memory",
      setPatrol: "Proactive Patrol & Routines",
      setMemOrg: "Memory Distillation & SOUL",
      setSec3: "SayGo & Runtime",
      setSaygoEnv: "SayGo & Local Environment",
      setFollowDef: "Follow default",
      setRemoteVal: "2 devices",
      setExport: "Export backup",
      setCopyPath: "Copy workspace path",
      setDelete: "Delete Bot",
      statusActive: "Online",
      kipRole: "Curious & sharp-eyed companion who catches edge cases and keeps quality tight.",
      nimbusRole: "Calm, clear-headed thinker who distills messy context into structured plans.",
      kittyRole: "Curious & sharp-eyed reviewer who spots edge cases and safeguards quality.",
      novaRole: "Bright creative spark for brainstorming and breaking through blocks.",
      mochiRole: "Warm everyday companion connected to your phone and daily workflows.",
      kipSub: "Switched to Bumblebee amber (v4)…",
      nimbusSub: "Hi, I'm Nimbus—ready to help organize…",
      kittySub: "Hi, I'm Kitty—glad to join your lineup…",
      novaSub: "Hi, I'm Nova—ready to brainstorm…",
      mochiSub: "Connected to your phone PJD110…",
      yesterday: "Yesterday",
    },
    saygo: {
      stageLabels: { s1: "Stage 1 · Floating", s2: "Stage 2 · Hover Bar", s3: "Stage 3 · More Drawer", dock: "Edge Dock" },
      winTitle: "vibex-ai/vibex · Actions — GitHub",
      scope: "Active window",
      wfTitle: "Workflow: Release v0.2.0 · Run #892",
      rerun: "Re-run failed jobs",
      job1: "rust-fmt-clippy (ubuntu-latest)",
      job2: "desktop-build (macos-arm64)",
      job3: "remote-v2-e2e (linux-arm64) · Stalled 14m",
      modes: { guide: "Guide", coop: "CoOp", demonstrate: "Demonstrate" },
      modeHint: {
        guide: "Observes & draws click-through guidance — refuses desktop input",
        coop: "Background accessibility actions · auto-yields on user input",
        demonstrate: "Records semantic desktop steps & keyframes into memory",
      },
      callout: {
        guide: "Guide overlay · Click here to retry only the stalled arm64 shard",
        coop: "CoOp ready · Polite auto-yield & confirmation gate active",
        demonstrate: "Recording step 2/3 · Click 'Re-run failed jobs'",
      },
      subtitles: {
        guide: [
          { role: "user", text: "Why is the Linux release workflow still stuck?" },
          { role: "bot", text: "The linux-arm64 shard timed out waiting for a runner. I highlighted the targeted rerun button." },
          { role: "bot", text: "Guide mode stays strictly read-only—click whenever you're ready.", live: true },
        ],
        coop: [
          { role: "user", text: "Cancel the hung job and rerun only the failed arm64 shard." },
          { role: "bot", text: "Spotted Run #892 stalled for 14m. Ready to trigger 'Re-run failed jobs' in background." },
          { role: "bot", text: "Waiting for your confirmation before clicking the workflow action…", live: true },
        ],
        demonstrate: [
          { role: "user", text: "Watch how I triage flaky ARM runners so you can automate it next time." },
          { role: "bot", text: "Captured keyframes: 1) Filter failed jobs → 2) Inspect runner logs → 3) Re-run shard." },
          { role: "bot", text: "Saved 3 semantic steps — ready to store in Routine memory on confirm.", live: true },
        ],
      },
      quick: { mute: "Mute", muted: "Muted", pause: "Pause", subs: "Subtitles", more: "More" },
      confirmTitle: "Confirm desktop action",
      confirmDesc: "Click 'Re-run failed jobs' inside active browser window",
      confirmAllow: "Confirm",
      confirmDeny: "Cancel",
      sttBadge: "SenseVoice Small · Offline STT",
      hybridHint: "Type a message to Mochi…",
      endBtn: "End co-pilot",
    },
    stage: {
      topic: "Release Readiness",
      u1: "Open the v0.2.0 readiness board and check if any flaky CI runs need attention.",
      b1: "Rendered an interactive readiness canvas on Bot Live Stage. Switch tabs on the right for Browser, Computer, or Android Phone—zero IDE clutter.",
      u2: "Keep the GitHub Actions tab and virtual Android screen ready for final sign-off.",
      b2: "All four Live Stage modalities are attached. Click any tab on the right to inspect or take over.",
      tabs: { canvas: "Canvas", browser: "Browser", computer: "Computer", phone: "Phone" },
      popOut: "Pop out",
      releasePhone: "Release phone",
      canvasTitle: "v0.2.0 Release Readiness",
      canvasSub: "Sandboxed HTML Canvas · Live runtime projection",
      kpis: ["Test pass rate", "Relay p95", "Built-in Agents", "Blockers"],
      chartTitle: "Verification suite duration by platform",
      browserStatus: "Bot driving",
      takeOver: "Take over",
      compTitle: "Isolated Virtual Desktop · :99",
      compGuard: "CoOp Guarded",
      compStop: "Emergency Stop",
      phoneTitle: "Pixel 9 Pro · Virtual Display #2",
      phoneGuard: "Main screen untouched",
      phoneHandoff: "Handoff",
    },
    rooms: {
      title: "Release v0.2.0 War Room",
      replyMentions: "@mentions",
      replyAll: "All Bots",
      userMsg: "@Koda @Milo verify the Remote v2 binary frame diff, then @Clover check build-linux CI.",
      kodaTag: "Architect · Local",
      kodaMsg: "Handshake negotiation (`relay_binary_v1` + `frame_deflate_v1`) degrades cleanly to v0.1.17 JSON frames. Passing diff audit to @Milo.",
      miloTag: "Repo Steward · Local",
      miloMsg: "Audited 14 changed files across `crates/remote` and `apps/relay-server`. Bounded 512 KiB chunking verified. Handing CI verification to @Clover.",
      cloverTag: "CI Guardian · build-linux",
      cloverMsg: "Remote ledger synced from `build-linux` (aarch64): 412/412 transport & soak tests green in 18.4s. Ready for `v0.2.0`.",
      inspTitle: "Room Inspector",
      members: "Members",
      chain: "Handoff Chain",
      fed: "Federated Peers",
      fedLocal: "MacBook Pro · Primary",
      fedRemote: "build-linux · Peer Online",
      checks: "Room Checklist",
      c1: "Protocol negotiation verified",
      c2: "PR #415 deep review signed",
      c3: "Linux & macOS release artifacts",
    },
    workshop: {
      topbarTitle: "Vibex Bots",
      previewPrefix: "Preview",
      states: { idle: "Idle", thinking: "Thinking", working: "Working", waiting: "Waiting", done: "Done" },
      stageTip: "Click any Bot to center · drag centered Bot to orbit 3D · click again to pet",
      namePlaceholder: "Name your companion",
      prefs: ["Claude Code · claude-sonnet-4.5", "Warm & Detailed", "Standard", "Code Worker · On", "Projects · All"],
      adoptPrefix: "Adopt",
      adopted: "Adopted & ready!",
    },
  },
  zh: {
    eyebrow: "v0.2.0 重磅转正 · VIBEX BOT",
    title: "常驻你的工作流<br /><em>有记忆、有形象的自主 Bot</em>",
    copy: "运行在同一本地权威运行时上的自主助手——每位 Bot 拥有 3D 立体形象、DREAM 持久记忆、并行私聊话题、独立 Agent 运行时、SayGo 悬浮语音控屏与四合一 Live Stage 实时舞台。",
    paradeHint: "移动鼠标吸引它们的视线 · 点击任意 Bot 触发庆祝动效",
    docLink: "阅读 Vibex Bot 完整指南",
    tabs: {
      workspace: "Bot 工作区",
      saygo: "SayGo 语音协同",
      stage: "Live Stage 舞台",
      rooms: "多 Bot 群聊室",
      workshop: "领养工坊",
    },
    captions: {
      workspace: "1:1 还原桌面端 Bot 工作区——顶部导航与项目/Bots 切换、顶部居中浮动 68px 3D Bot 头像铭牌、并行 /btw 话题、Worktree 托管条与联系表检查器。",
      saygo: "1:1 还原 Vibex Bot SayGo——无边框 68px 悬浮 3D 伴随形象、动态声波铭牌、3 层半透明浮动字幕、悬停快捷胶囊及 Guide / CoOp / Demonstrate 展开抽屉。",
      stage: "1:1 还原 Bot Live Stage——零 IDE 干扰的纯粹对话界面，右侧按需滑出可调宽舞台，统一承载 Agent Canvas、内嵌浏览器、电脑操作与 Android 手机控制。",
      rooms: "1:1 还原多 Bot 联邦群聊室——顶部居中浮动组合头像与房间铭牌、@bot 点名接力链路，以及跨实例远端主机 Bot 协同。",
      workshop: "1:1 还原 Bot 领养工坊——15 套 open-bot-avatar 3D 立体预设巡游舞台，点击丝滑弹入居中、拖拽真实 3D 旋转、点击摸头庆祝，并独立绑定 Agent 与模型。",
    },
    pillars: [
      { title: "15 套 3D 立体形象", desc: "基于 open-bot-avatar 构建真实立体体积、实时指针视线追踪、3D 拖拽旋转、6 种运行状态动效与 11 种流光色板。" },
      { title: "SayGo 离线语音协同", desc: "内置 SenseVoice Small + Silero VAD 离线语音转写、动画悬浮字幕、点击穿透指引，以及 CoOp 物理输入自动礼让。" },
      { title: "DREAM 记忆与 /btw", desc: "梦境蒸馏自动沉淀分卡长期记忆，支持同 Bot 多条并行私聊话题（/btw 分叉、/reset 一键撤销）与定时例程。" },
      { title: "零信任边界与托管", desc: "托管项目会话在隔离 Git worktree 运行并停靠接管条；Repo Steward 与 SayGo 均严格受人工审批门禁保护。" },
    ],
    ws: {
      allInstances: "全部实例",
      instLocal: "公司",
      newBot: "新建 Bot",
      configCenter: "配置中心",
      usage: "用量统计",
      repoHub: "仓库中心",
      projects: "项目",
      bots: "Bots",
      rooms: "群聊",
      roomTitle: "团子, 胶囊, 云朵",
      roomSub: "3 个 Bot 群聊",
      groupEng: "工程协作",
      otherBots: "其他 Bot",
      topicMain: "主话题",
      topicMainTitle: "主话题",
      topicBtw: "/btw 流式解析排查",
      topicRelease: "发布说明梳理",
      saygoBtn: "开启 SayGo",
      newTopicBtn: "新话题",
      evoTag: "已更新形象",
      evo3d: "3D 轮廓",
      evo1Title: "变形金刚机甲",
      evo1Color: "靛蓝",
      evo2Title: "变形金刚机甲",
      evo2Color: "琥珀",
      b1Lead: "好嘞，已变形！新形象叫「变形金刚机甲」（revision 3）：",
      b1Items: [
        "加上了经典头冠凸起和两侧竖耳天线",
        "脸部做了硬朗的切角头盔 + 面罩下巴",
        "底下配了宽厚的机甲肩甲，配色换成了 `indigo`（靛蓝）",
      ],
      b1Outro: "这下够不够硬核？想换成大黄蜂的 `amber`（琥珀黄）或者再调调耳朵天线高度都可以～",
      u1: "把配色换成大黄蜂的黄色看看",
      b2Lead: "已换成大黄蜂同款 `amber`（琥珀黄）啦（revision 4），机甲造型不变！",
      b2Outro: "感觉比刚才更有活力了，还想微调或者换回蓝色吗？如果满意的话，我们随时可以开始干活～",
      turnDone: "本轮已完成 2 项操作",
      predictHint: "就用这个吧，我们开始干活",
      runtimePill: "Agent 账户/Gemini Helium",
      effortLow: "Low",
      quick: { pause: "暂停", topic: "新对话", soul: "SOUL", export: "导出" },
      inspTabs: { activity: "动态", library: "知识库", access: "设备与权限" },
      welcomeGreet: "嗨！我是 {name}，很高兴正式加入你的搭档阵容~",
      welcomeBody: "现在还没有绑定项目仓库，等你需要时跟我说一声，不管是拆解需求、安排代码任务给后台搭档、还是盯着进度和日常琐事，我都可以帮你打理得井井有条。今天想先从哪件事开始呀？",
      welcomeChips: [
        "看看我当前的工作区和项目",
        "帮我建一个每天早上的简报任务",
        "先记一下我的工作偏好",
        "聊聊你能帮我分担哪些事",
      ],
      actEmptyTitle: "当前暂无待处理事项",
      actEmptyDesc: "在对话中安排任务、后台开发或定时巡检后，实时动态会显示在这里。",
      actAutoHead: "自动化与监听",
      actPatrol: "主动巡检",
      actTopicsHead: "话题列表",
      actTopicMeta: "昨天 15:00 · 1 条消息",
      actTodayHead: "今日进展 (24H)",
      actRefresh: "刷新",
      actDelivered: "0 已交付",
      actBlockers: "0 阻塞项",
      libMemTitle: "长期记忆",
      libMemStats: "已记录 1 / 200 条 · 9 B",
      libMemForget: "按关键词遗忘",
      libMemOrganize: "历史整理",
      libSoulTitle: "性格与原则",
      libSoulDesc: "定义 Bot 的语气风格、行为边界与协作原则",
      libNotesHead: "主题笔记",
      libNotesDesc: "按项目或领域沉淀长期参考资料，对话时 Bot 会自动查阅。",
      libFilesHead: "工作区文件",
      accSaygoSub: "语音与指点协同操作本机桌面",
      accSaygoStart: "启动 SayGo",
      accSaygoCfg: "配置",
      accSaygoModes: ["只指不点", "协同操作", "看我示范"],
      accProjHead: "可访问的项目",
      accProjMore: "管理其余 6 个项目",
      accRemoteHead: "远程设备权限",
      accManage: "管理",
      accUnauth: "未授权",
      accHandoff: "移交工作区",
      accCollab: "协同其他 BOT",
      accCollabList: "团子 · 胶囊",
      setTitle: "设置",
      setSec1: "引擎与身份",
      setModel: "Agent 与模型",
      setModelVal: "Agent 账户/Gemini H...",
      setLook: "形象与行为",
      setLookVal: "温和详尽 · 标准工程",
      setTag: "标签与分组",
      setTagVal: "工程协作",
      setEnabled: "启用状态",
      setSec2: "自动化与记忆",
      setPatrol: "主动巡检与例行任务",
      setMemOrg: "记忆整理与性格",
      setSec3: "SayGo 与运行环境",
      setSaygoEnv: "SayGo 与本机环境",
      setFollowDef: "跟随默认",
      setRemoteVal: "2 台设备",
      setExport: "导出备份",
      setCopyPath: "复制工作区路径",
      setDelete: "删除 Bot",
      statusActive: "在线",
      kipRole: "好奇敏锐的细节捕手，擅长发现隐蔽问题、审视边界情况并帮你把控品质。",
      nimbusRole: "安静松弛的思考伙伴，把纷繁的信息理清脉络并沉淀清晰方案。",
      kittyRole: "好奇敏锐的细节捕手，擅长发现隐蔽问题、审视边界情况并帮你把控品质。",
      novaRole: "灵感充沛的创意伙伴，在卡壳时为你点亮新思路。",
      mochiRole: "温润踏实的日常伙伴，已联动你的手机与常用工作流。",
      kipSub: "已换成大黄蜂同款 amber（琥珀黄）啦…",
      nimbusSub: "嗨，我是云朵，刚搬进来报到～ 平时你可以把…",
      kittySub: "嗨！我是小猫，很高兴正式加入你的搭档阵容…",
      novaSub: "嗨，我是星宝！很高兴以后陪你一起搭档～平…",
      mochiSub: "已经连上你的手机 PJD110 并打开任务…",
      yesterday: "昨天",
    },
    saygo: {
      stageLabels: { s1: "阶段 1 · 悬浮伴随", s2: "阶段 2 · 悬停快捷条", s3: "阶段 3 · 展开控制台", dock: "贴边收起" },
      winTitle: "vibex-ai/vibex · Actions — GitHub",
      scope: "当前活动窗口",
      wfTitle: "工作流：Release v0.2.0 · 运行 #892",
      rerun: "重跑失败任务",
      job1: "rust-fmt-clippy (ubuntu-latest)",
      job2: "desktop-build (macos-arm64)",
      job3: "remote-v2-e2e (linux-arm64) · 已卡住 14 分钟",
      modes: { guide: "引导 Guide", coop: "协同 CoOp", demonstrate: "演示录制" },
      modeHint: {
        guide: "仅观察屏幕并绘制点击穿透视觉指引，绝不执行桌面输入",
        coop: "后台辅助功能无感执行 · 遇物理输入自动礼让",
        demonstrate: "记录你的语义化桌面操作与关键帧并沉淀进记忆",
      },
      callout: {
        guide: "Guide 指引层 · 点击此处仅重跑卡住的 arm64 分片",
        coop: "CoOp 就绪 · 自动礼让与高风险确认门禁已开启",
        demonstrate: "正在录制步骤 2/3 · 点击「重跑失败任务」",
      },
      subtitles: {
        guide: [
          { role: "user", text: "看看这次 Linux 发布流水线为什么一直卡着？" },
          { role: "bot", text: "linux-arm64 分片等待 runner 超时了，我已在页面上标出定向重跑按钮。" },
          { role: "bot", text: "当前为 Guide 只读引导模式，确认后直接点击高亮按钮即可。", live: true },
        ],
        coop: [
          { role: "user", text: "取消卡死的任务，只重跑失败的 arm64 分片。" },
          { role: "bot", text: "检测到运行 #892 已卡住 14 分钟，准备在后台触发「重跑失败任务」。" },
          { role: "bot", text: "正在等待你的确认后再执行工作流重跑…", live: true },
        ],
        demonstrate: [
          { role: "user", text: "看我操作一遍 ARM runner 抖动分诊，回头你来自动巡检。" },
          { role: "bot", text: "已捕获关键帧：1) 筛选失败任务 → 2) 检查日志 → 3) 定向重跑分片。" },
          { role: "bot", text: "已录制 3 个语义步骤，确认后即可写入定时例程记忆。", live: true },
        ],
      },
      quick: { mute: "静音", muted: "已静音", pause: "暂停", subs: "字幕", more: "更多" },
      confirmTitle: "确认桌面动作",
      confirmDesc: "在当前活动浏览器窗口点击「重跑失败任务」",
      confirmAllow: "确认执行",
      confirmDeny: "取消",
      sttBadge: "SenseVoice Small · 本地离线 STT",
      hybridHint: "直接打字补充指令给圆宝…",
      endBtn: "结束协同",
    },
    stage: {
      topic: "发布就绪度",
      u1: "打开 v0.2.0 发布就绪看板，顺便检查有没有需要处理的抖动 CI。",
      b1: "已在右侧 Bot Live Stage 渲染交互式发布看板。点击顶部标签即可切换内嵌浏览器、电脑操作或 Android 手机控制——零 IDE 干扰。",
      u2: "把 GitHub Actions 页面和手机虚拟副屏也挂在舞台上，方便终审。",
      b2: "四合一舞台全部就绪，点击右侧标签即可随时查看或人工接管。",
      tabs: { canvas: "画布", browser: "浏览器", computer: "电脑", phone: "手机" },
      popOut: "弹出浮窗",
      releasePhone: "释放手机",
      canvasTitle: "v0.2.0 发布就绪度",
      canvasSub: "沙盒 HTML 画布 · 实时运行时投影",
      kpis: ["测试通过率", "Relay P95", "内置 Agent", "阻塞项"],
      chartTitle: "各平台验证套件耗时",
      browserStatus: "Bot 驱动中",
      takeOver: "人工接管",
      compTitle: "独立虚拟桌面 · :99",
      compGuard: "安全护栏已启用",
      compStop: "紧急停止",
      phoneTitle: "Pixel 9 Pro · 虚拟副屏 #2",
      phoneGuard: "不打扰主屏",
      phoneHandoff: "主屏接力",
    },
    rooms: {
      title: "v0.2.0 发布作战室",
      replyMentions: "@点名回复",
      replyAll: "全员协同",
      userMsg: "@方方 @橘子 核对一下 Remote v2 二进制帧改动，然后 @四叶 看下 build-linux 的 CI。",
      kodaTag: "架构师 · 本机",
      kodaMsg: "握手协商（`relay_binary_v1` + `frame_deflate_v1`）对 v0.1.17 旧客户端可安全回退 JSON 帧。接力给 @橘子 复核 Diff。",
      miloTag: "仓库大管家 · 本机",
      miloMsg: "已完成 `crates/remote` 与 `apps/relay-server` 共 14 个文件深度评审，512 KiB 分片边界无回归。交给 @四叶 确认构建。",
      cloverTag: "构建守护 · build-linux",
      cloverMsg: "远端主机 `build-linux`（aarch64）账本已同步：412/412 项传输与压测 18.4s 全绿，可以打 `v0.2.0` 标签。",
      inspTitle: "群聊室检查器",
      members: "成员状态",
      chain: "接力链路",
      fed: "跨实例联邦节点",
      fedLocal: "MacBook Pro · 主实例",
      fedRemote: "build-linux · 远端在线",
      checks: "房间清单",
      c1: "协议协商与安全降级验证",
      c2: "PR #415 深度评审签核",
      c3: "Linux 与 macOS 发布产物",
    },
    workshop: {
      topbarTitle: "领养你的第一个 Bot",
      previewPrefix: "试看状态",
      states: { idle: "待机", thinking: "思考中", working: "工作中", waiting: "等待中", done: "完成" },
      stageTip: "点击任意 Bot 弹入居中 · 按住拖拽 3D 旋转 · 再次点击摸头互动",
      namePlaceholder: "给它起个名字",
      prefs: ["Claude Code · claude-sonnet-4.5", "温暖详尽", "标准工程", "编码 Worker · 开", "授权项目 · 全部"],
      adoptPrefix: "领养",
      adopted: "已领养就绪！",
    },
  },
};

function desktopTitlebarHtml(titleText = "") {
  return `
    <header class="vx-titlebar bs-real-titlebar">
      <div class="vx-titlebar-side">
        <span class="vx-chrome-btn" aria-hidden="true"><i data-lucide="panel-left"></i></span>
        <div class="vx-titlebar-nav">
          <span class="vx-chrome-btn is-disabled" aria-hidden="true"><i data-lucide="arrow-left"></i></span>
          <span class="vx-chrome-btn is-disabled" aria-hidden="true"><i data-lucide="arrow-right"></i></span>
        </div>
      </div>
      <div class="vx-titlebar-main">
        ${titleText ? `<div class="vx-titlebar-session"><span class="vx-session-title">${titleText}</span></div>` : ""}
      </div>
      <div class="vx-titlebar-actions">
        <span class="bs-titlebar-updates" aria-hidden="true"><i data-lucide="arrow-down"></i><b>16</b></span>
        <span class="vx-chrome-btn is-lg" aria-hidden="true"><i data-lucide="search"></i></span>
        <span class="vx-chrome-btn is-lg vx-pair" aria-hidden="true"><span class="vx-pair-glyph"><span class="vx-pair-dot"></span></span></span>
        <span class="vx-chrome-btn is-lg" aria-hidden="true"><i data-lucide="settings"></i></span>
      </div>
      <span class="vx-titlebar-hairline" aria-hidden="true"></span>
    </header>
  `;
}

export function botSectionMarkup(docsUrlFn) {
  return `
    <section class="bot-section" id="bot" data-bot-section data-bot-theme="workspace">
      <div class="bot-ambient-glow" aria-hidden="true"></div>
      <div class="section-shell bot-shell">
        <div class="bot-hero-head reveal">
          <div class="bot-eyebrow"><span class="live-dot" aria-hidden="true"></span><span data-bot-i18n="eyebrow">NEW IN v0.2.0 · VIBEX BOT</span></div>
          <h2 data-bot-html="title">Autonomous bots<br /><em>that stay with your work</em></h2>
          <p data-bot-i18n="copy">Persistent assistants built on the same local-first runtime—each with a volumetric 3D avatar, long-term DREAM memory, parallel topics, its own Agent runtime, SayGo voice co-pilot, and a 4-in-1 Live Stage.</p>
        </div>

        <div class="bot-parade-wrap reveal" data-bot-parade-wrap>
          <div class="bot-parade-stage" data-bot-parade></div>
          <div class="bot-parade-hint">
            <span class="bot-parade-dot" aria-hidden="true"></span>
            <span data-bot-i18n="paradeHint">Move cursor to catch their gaze · click any Bot to celebrate</span>
          </div>
        </div>

        <div class="bot-showcase reveal" data-bot-showcase>
          <div class="bot-tabs-bar">
            <div class="bot-tabs" role="tablist" aria-label="Vibex Bot surfaces" data-bot-tablist>
              <span class="bot-tabs-thumb" data-bot-thumb aria-hidden="true"><span class="bot-tabs-progress" data-bot-progress></span></span>
              ${BOT_VIEWS.map(
                (v, i) => `
                <button class="bot-tab${i === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-bot-view="${v}">
                  <i data-lucide="${v === "workspace" ? "bot" : v === "saygo" ? "radio" : v === "stage" ? "layout-dashboard" : v === "rooms" ? "users" : "sparkles"}"></i>
                  <span data-bot-tab-label="${v}"></span>
                </button>
              `,
              ).join("")}
            </div>
            <div class="bot-appearance-toggle" role="group" aria-label="Preview appearance">
              <button class="is-active" type="button" data-bot-mode="dark" aria-label="Dark mode"><i data-lucide="moon"></i></button>
              <button type="button" data-bot-mode="light" aria-label="Light mode"><i data-lucide="sun-medium"></i></button>
            </div>
          </div>

          <div class="bot-stage-viewport" data-bot-viewport>
            <div class="bot-stage-canvas" data-bot-canvas>
              <div class="bot-desktop-frame" data-bot-frame>
                <div class="bot-panel is-active" data-bot-panel="workspace"></div>
                <div class="bot-panel" data-bot-panel="saygo" hidden></div>
                <div class="bot-panel" data-bot-panel="stage" hidden></div>
                <div class="bot-panel" data-bot-panel="rooms" hidden></div>
                <div class="bot-panel" data-bot-panel="workshop" hidden></div>
              </div>
            </div>
          </div>

          <div class="bot-stage-foot">
            <p class="bot-stage-caption" data-bot-caption></p>
            <a class="inline-doc-link" href="${docsUrlFn("vibex-bot")}" data-docs-page="vibex-bot" target="_blank" rel="noreferrer"><span data-bot-i18n="docLink">Read the Vibex Bot guide</span> <i data-lucide="arrow-up-right"></i></a>
          </div>
        </div>

        <div class="bot-pillars reveal" data-bot-pillars></div>
      </div>
    </section>
  `;
}

export function initBotShowcase({ getLanguage, renderIcons, prefersReducedMotion }) {
  const section = document.querySelector("[data-bot-section]");
  const root = document.querySelector("[data-bot-showcase]");
  if (!section || !root) return { syncLanguage() {} };

  const paradeEl = section.querySelector("[data-bot-parade]");
  const pillarsEl = section.querySelector("[data-bot-pillars]");
  const viewport = root.querySelector("[data-bot-viewport]");
  const canvas = root.querySelector("[data-bot-canvas]");
  const tablist = root.querySelector("[data-bot-tablist]");
  const captionEl = root.querySelector("[data-bot-caption]");
  const tabButtons = [...root.querySelectorAll("[data-bot-view]")];
  const panels = new Map(
    [...root.querySelectorAll("[data-bot-panel]")].map((p) => [p.dataset.botPanel, p]),
  );

  const CANVAS_W = 1280;
  const CANVAS_H = 760;

  const state = {
    view: "workspace",
    dark: true,
    // Workspace (1:1 Bot Space matching real Vibex Dark, Light & 4-View Inspector screenshots)
    wsBot: "kip",
    wsEvoColor: "amber",
    wsTopic: "main",
    wsInspectorOpen: true,
    wsInspectorTab: "library", // activity | library | access
    wsInspectorSettings: false,
    wsToggles: { enabled: true, patrol: false, proj0: false, proj1: false, proj2: false },
    // SayGo (1:1 BotLivePillRoot)
    saygoStage: "s2", // s1 | s2 | s3 | dock
    saygoMode: "coop", // guide | coop | demonstrate
    saygoMuted: false,
    saygoSubtitles: true,
    // Live Stage (1:1 bot_stage.rs)
    stageModality: "canvas",
    // Rooms (1:1 render_room_chat_stage)
    roomReplyMode: "mentions",
    // Adoption Studio (1:1 studio.rs + carousel.rs)
    studioIdx: 0,
    studioColor: "coral",
    studioState: "idle",
    studioName: "",
    studioNameStep: 0,
    studioWhisper: "",
    studioAdopted: false,
    studioOrbitYaw: 0,
    studioOrbitPitch: 0,
    // Rotation
    paused: false,
    elapsed: 0,
    duration: BOT_VIEW_DURATIONS.workspace,
    lastTick: performance.now(),
  };

  const t = () => BOT_COPY[getLanguage()] ?? BOT_COPY.en;

  function resizeStage() {
    if (!viewport || !canvas) return;
    const width = viewport.clientWidth || CANVAS_W;
    const scale = width / CANVAS_W;
    canvas.style.setProperty("--bot-scale", String(scale));
    viewport.style.height = `${Math.ceil(CANVAS_H * scale)}px`;
  }
  resizeStage();
  if (typeof ResizeObserver === "function" && viewport) {
    new ResizeObserver(resizeStage).observe(viewport);
  }

  // --- 1. Live 9-Bot Interactive Parade on the page ---
  function renderParade() {
    if (!paradeEl) return;
    const isZh = getLanguage() === "zh";
    destroyBotAvatars(paradeEl);
    paradeEl.innerHTML = PARADE_CAST.map((item, idx) => {
      const pal = getPalette(item.color);
      return `
        <button class="bp-card${item.hero ? " is-hero" : ""}" type="button" data-bp-idx="${idx}" style="--bp-y:${item.y}px;--bp-glow:${pal.glow};--bp-tint:${pal.softTint};--bp-delay:${idx * 0.28}s">
          <span class="bp-whisper" data-bp-whisper="${idx}" hidden></span>
          <span class="bp-aura" aria-hidden="true"></span>
          <span class="bp-avatar">
            ${botAvatarSlot(item.preset, {
              color: item.color,
              size: item.size,
              state: item.state,
              mood: item.mood,
              followPointer: true,
              depth: 7,
              attrs: `data-bp-slot="${idx}"`,
            })}
          </span>
          <span class="bp-pill">
            <strong>${isZh ? item.nameZh : item.nameEn}</strong>
            <small>${isZh ? item.roleZh : item.roleEn}</small>
          </span>
        </button>
      `;
    }).join("");
    hydrateBotAvatars(paradeEl, { reducedMotion: prefersReducedMotion });
  }

  function renderPillars() {
    if (!pillarsEl) return;
    const list = t().pillars;
    const icons = ["sparkles", "mic", "brain", "shield-check"];
    pillarsEl.innerHTML = list
      .map(
        (p, i) => `
      <div class="bot-pillar">
        <div class="bot-pillar-icon"><i data-lucide="${icons[i]}"></i></div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
    `,
      )
      .join("");
  }

  // --- 2. Shared 1:1 Vibex Desktop Sidebar in Bots Mode (matches real Dark/Light screenshots) ---
  function renderDesktopBotSidebarHtml({ activeRoom = false } = {}) {
    const c = t().ws;
    const isZh = getLanguage() === "zh";
    const bots = [
      {
        id: "kip",
        name: isZh ? "胶囊" : "Kip",
        preset: "preset-crown",
        color: state.wsEvoColor,
        state: "idle",
        mood: "neutral",
        role: c.kipRole,
        sub: c.kipSub,
        time: "3h",
        fav: true,
        group: "other",
      },
      {
        id: "nimbus",
        name: isZh ? "云朵" : "Nimbus",
        preset: "preset-cloud",
        color: "sky",
        state: "idle",
        mood: "neutral",
        role: c.nimbusRole,
        sub: c.nimbusSub,
        time: c.yesterday,
        fav: true,
        group: "other",
      },
      {
        id: "kitty",
        name: isZh ? "小猫" : "Kitty",
        preset: "preset-kitty",
        color: "monochrome",
        state: "idle",
        mood: "neutral",
        role: c.kittyRole,
        sub: c.kittySub,
        time: c.yesterday,
        fav: false,
        group: "eng",
      },
      {
        id: "nova",
        name: isZh ? "星宝" : "Nova",
        preset: "preset-star",
        color: "amber",
        state: "idle",
        mood: "neutral",
        role: c.novaRole,
        sub: c.novaSub,
        time: c.yesterday,
        fav: false,
        group: "other",
      },
      {
        id: "mochi",
        name: isZh ? "团子" : "Mochi",
        preset: "preset-orb",
        color: "monochrome",
        state: "idle",
        mood: "neutral",
        role: c.mochiRole,
        sub: c.mochiSub,
        time: c.yesterday,
        fav: false,
        group: "other",
      },
    ];
    const activeBot = bots.find((b) => b.id === state.wsBot) ?? bots[0];
    const favBots = bots.filter((b) => b.fav);
    const engBots = bots.filter((b) => b.group === "eng");
    const otherBots = bots.filter((b) => b.group === "other");

    const renderRow = (b) => `
      <button class="bs-bot-row${!activeRoom && b.id === activeBot.id ? " is-selected" : ""}" type="button" data-bs-bot="${b.id}">
        <span class="bs-row-av">${botAvatarSlot(b.preset, { color: b.color, size: 32, state: b.state, mood: b.mood, depth: 5 })}</span>
        <span class="bs-row-col">
          <span class="bs-row-top"><strong>${b.name}</strong><small>${b.time}</small></span>
          <span class="bs-row-sub">${b.sub}</span>
        </span>
      </button>
    `;

    const html = `
      <aside class="bs-desktop-sidebar">
        <div class="bs-top-nav">
          <div class="bs-nav-row"><i data-lucide="layers"></i><span>${c.allInstances}</span><span class="bs-inst-count">3/3 <i data-lucide="chevron-down"></i></span><i class="bs-inst-tail" data-lucide="layers"></i></div>
          <button class="bs-nav-row" type="button" data-bs-jump="workshop"><i data-lucide="plus"></i><span>${c.newBot}</span></button>
          <div class="bs-nav-row"><i data-lucide="settings"></i><span>${c.configCenter}</span><span class="bs-update-badge">16</span></div>
          <div class="bs-nav-row"><i data-lucide="activity"></i><span>${c.usage}</span></div>
          <div class="bs-nav-row"><i data-lucide="git-branch"></i><span>${c.repoHub}</span></div>
        </div>

        <div class="bs-sidebar-sep"></div>

        <div class="bs-inst-bar">
          <span class="bs-inst-chip is-active"><i data-lucide="laptop"></i><span>${c.instLocal}</span></span>
          <span class="bs-inst-chip"><i data-lucide="server"></i><span>dev-home</span></span>
          <span class="bs-inst-chip"><i data-lucide="server"></i><span>txy</span></span>
        </div>

        <div class="bs-mode-tabs">
          <span><i data-lucide="message-square"></i>${c.projects}</span>
          <span class="is-active"><i data-lucide="bot"></i>${c.bots}</span>
        </div>

        <div class="bs-bots-header">
          <strong>${c.bots}</strong>
          <div class="bs-bots-header-actions">
            <span><i data-lucide="list-filter"></i></span>
            <span><i data-lucide="search"></i></span>
            <button type="button" data-bs-jump="workshop" aria-label="New Bot"><i data-lucide="plus"></i></button>
          </div>
        </div>

        <div class="bs-fav-row is-two">
          ${favBots
            .map(
              (b) => `
            <button class="bs-fav-tile${!activeRoom && b.id === activeBot.id ? " is-selected" : ""}" type="button" data-bs-bot="${b.id}" style="--fav-tint:${getPalette(b.color).softTint}">
              ${botAvatarSlot(b.preset, { color: b.color, size: 46, state: b.state, mood: b.mood, depth: 6 })}
              <span>${b.name}</span>
            </button>
          `,
            )
            .join("")}
        </div>

        <div class="bs-sec-label">${c.rooms}</div>
        <button class="bs-room-mini${activeRoom ? " is-selected" : ""}" type="button" data-bs-jump="rooms">
          <span class="bs-room-stack">
            ${botAvatarSlot("preset-orb", { color: "monochrome", size: 22, depth: 5 })}
            ${botAvatarSlot("preset-crown", { color: "amber", size: 22, depth: 5 })}
            ${botAvatarSlot("preset-cloud", { color: "sky", size: 22, depth: 5 })}
          </span>
          <span class="bs-row-col">
            <span class="bs-row-top"><strong>${c.roomTitle}</strong><small>21h</small></span>
            <span class="bs-row-sub">${c.roomSub}</span>
          </span>
        </button>

        <div class="bs-group-head"><i data-lucide="chevron-down"></i><span>${c.groupEng}</span></div>
        <div class="bs-bot-list">${engBots.map(renderRow).join("")}</div>

        <div class="bs-sec-label">${c.otherBots}</div>
        <div class="bs-bot-list">${otherBots.map(renderRow).join("")}</div>
      </aside>
    `;
    return { html, bots, activeBot };
  }

  // --- Scene 1: 1:1 Bot Space (matches real Dark & Light screenshots!) ---
  function renderWorkspacePanel() {
    const panel = panels.get("workspace");
    if (!panel) return;
    destroyBotAvatars(panel);
    const c = t().ws;
    const { html: sidebarHtml, activeBot } = renderDesktopBotSidebarHtml({ activeRoom: false });
    const topicTitle =
      state.wsTopic === "btw"
        ? c.topicBtw
        : state.wsTopic === "release"
          ? c.topicRelease
          : c.topicMainTitle;

    const fmtCode = (s) => s.replace(/`([^`]+)`/g, `<code>$1</code>`);
    const projCount = [state.wsToggles.proj0, state.wsToggles.proj1, state.wsToggles.proj2].filter(Boolean).length;
    const toggleBtn = (key) =>
      `<button class="bs-switch${state.wsToggles[key] ? " is-on" : ""}" type="button" role="switch" aria-checked="${state.wsToggles[key]}" data-bs-switch="${key}"><i></i></button>`;

    let inspectorPanelHtml = "";
    if (state.wsInspectorOpen) {
      if (state.wsInspectorSettings) {
        // 1:1 Image 2: `< 小猫 / 设置` grouped Apple-Settings sheet
        inspectorPanelHtml = `
          <aside class="bs-inspector is-settings">
            <div class="bs-set-head">
              <button class="bs-insp-icon" type="button" data-bs-settings="0" aria-label="Back"><i data-lucide="chevron-left"></i></button>
              <div class="bs-set-crumb"><span>${activeBot.name}</span><em>/</em><strong>${c.setTitle}</strong></div>
              <button class="bs-insp-icon" type="button" data-bs-toggle-insp aria-label="Close"><i data-lucide="x"></i></button>
            </div>
            <div class="bs-set-body">
              <div class="bs-set-sec">${c.setSec1}</div>
              <div class="bs-set-group">
                <div class="bs-set-row"><i data-lucide="cpu"></i><span>${c.setModel}</span><small>${c.setModelVal}</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
                <div class="bs-set-row"><i data-lucide="sliders-horizontal"></i><span>${c.setLook}</span><small>${c.setLookVal}</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
                <div class="bs-set-row"><i data-lucide="tag"></i><span>${c.setTag}</span><small>${c.setTagVal}</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
                <div class="bs-set-row"><i data-lucide="zap"></i><span>${c.setEnabled}</span>${toggleBtn("enabled")}</div>
              </div>

              <div class="bs-set-sec">${c.setSec2}</div>
              <div class="bs-set-group">
                <div class="bs-set-row"><i data-lucide="eye"></i><span>${c.setPatrol}</span>${toggleBtn("patrol")}</div>
                <div class="bs-set-row"><i data-lucide="brain"></i><span>${c.setMemOrg}</span><small>1/200</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
              </div>

              <div class="bs-set-sec">${c.setSec3}</div>
              <div class="bs-set-group">
                <div class="bs-set-row"><i data-lucide="mic"></i><span>${c.setSaygoEnv}</span><small>${c.setFollowDef}</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
                <div class="bs-set-row"><i data-lucide="server"></i><span>${c.accRemoteHead}</span><small>${c.setRemoteVal}</small><i class="bs-chev" data-lucide="chevron-right"></i></div>
              </div>

              <div class="bs-set-group">
                <div class="bs-set-row"><i data-lucide="upload"></i><span>${c.setExport}</span></div>
                <div class="bs-set-row"><i data-lucide="copy"></i><span>${c.setCopyPath}</span></div>
              </div>

              <button class="bs-set-danger" type="button"><i data-lucide="trash-2"></i><span>${c.setDelete}</span></button>
            </div>
          </aside>
        `;
      } else {
        let inspectorBody = "";
        if (state.wsInspectorTab === "activity") {
          // 1:1 Image 3: 动态 (Activity)
          inspectorBody = `
            <div class="bs-card">
              <div class="bs-empty-head"><i data-lucide="list-checks"></i><strong>${c.actEmptyTitle}</strong></div>
              <p class="bs-card-sub">${c.actEmptyDesc}</p>
            </div>
            <div class="bs-card">
              <div class="bs-card-head"><span>${c.actAutoHead}</span><i data-lucide="chevron-down"></i><span class="bs-card-plus"><i data-lucide="plus"></i></span></div>
              <div class="bs-toggle-row"><span class="bs-toggle-label"><i data-lucide="eye"></i>${c.actPatrol}</span>${toggleBtn("patrol")}</div>
            </div>
            <div class="bs-card">
              <div class="bs-card-head"><span>${c.actTopicsHead} 1</span><i data-lucide="chevron-down"></i><span class="bs-card-plus"><i data-lucide="message-square-plus"></i></span></div>
              <div class="bs-topic-inset">
                <i data-lucide="check"></i>
                <div><strong>${c.topicMain}</strong><small>${c.actTopicMeta}</small></div>
                <em>${c.topicMain}</em>
              </div>
            </div>
            <div class="bs-card">
              <div class="bs-today-head"><span>${c.actTodayHead} <i data-lucide="chevron-right"></i></span><button class="bs-refresh-pill" type="button">${c.actRefresh}</button></div>
              <div class="bs-stat-pills">
                <span class="is-green">${c.actDelivered}</span>
                <span>${c.actBlockers}</span>
              </div>
            </div>
          `;
        } else if (state.wsInspectorTab === "library") {
          // 1:1 Image 4: 知识库 (Library — iconic amber MEMORY.md + indigo SOUL.md cards!)
          inspectorBody = `
            <div class="bs-card is-memory">
              <div class="bs-lib-top">
                <span class="bs-lib-icon is-amber"><i data-lucide="book-open"></i></span>
                <div class="bs-lib-titles"><strong>${c.libMemTitle}</strong><small>MEMORY.md</small></div>
                <div class="bs-lib-tools"><i data-lucide="sparkles"></i><i data-lucide="pencil"></i></div>
              </div>
              <div class="bs-mem-bar"><i></i></div>
              <div class="bs-lib-foot">
                <span>${c.libMemStats}</span>
                <div class="bs-lib-links"><span>${c.libMemForget}</span><span>${c.libMemOrganize}</span></div>
              </div>
            </div>

            <div class="bs-card is-soul">
              <div class="bs-lib-top">
                <span class="bs-lib-icon is-indigo"><i data-lucide="sparkles"></i></span>
                <div class="bs-lib-titles">
                  <div class="bs-soul-row"><strong>${c.libSoulTitle}</strong><span>SOUL.md</span></div>
                  <small>${c.libSoulDesc}</small>
                </div>
                <i class="bs-soul-chev" data-lucide="chevron-right"></i>
              </div>
            </div>

            <div class="bs-card">
              <div class="bs-card-head"><span>${c.libNotesHead}</span><i data-lucide="chevron-down"></i><span class="bs-card-plus"><i data-lucide="plus"></i></span></div>
              <p class="bs-card-sub">${c.libNotesDesc}</p>
            </div>

            <div class="bs-card is-compact-row">
              <span>${c.libFilesHead} <b>4</b></span>
              <i data-lucide="chevron-right"></i>
            </div>
          `;
        } else {
          // 1:1 Image 1: 设备与权限 (Access — BOT SAYGO + Accessible Projects + Remote Devices + Handoff + Collab)
          const projects = [
            { key: "proj0", name: "ayi-ai-project", path: "~/code/ayi-ai-project" },
            { key: "proj1", name: "flink-job", path: "~/code/hyperpaas/flink-job" },
            { key: "proj2", name: "flink-mes", path: "~/code/hyperpaas/flink-mes" },
          ];
          inspectorBody = `
            <div class="bs-card">
              <div class="bs-card-head"><span class="bs-caps">BOT SAYGO</span><button class="bs-link-more" type="button" data-bs-jump="saygo">${c.accSaygoCfg} <i data-lucide="chevron-right"></i></button></div>
              <div class="bs-saygo-row">
                <span>${c.accSaygoSub}</span>
                <button class="bs-saygo-launch" type="button" data-bs-jump="saygo"><i data-lucide="mic"></i><span>${c.accSaygoStart}</span></button>
              </div>
              <div class="bs-mode-chips">
                ${c.accSaygoModes.map((m) => `<span>${m}</span>`).join("")}
              </div>
            </div>

            <div class="bs-card">
              <div class="bs-card-head"><span>${c.accProjHead} <b>${projCount}/9</b></span><i data-lucide="chevron-down"></i></div>
              <div class="bs-proj-list">
                ${projects
                  .map(
                    (pr) => `
                  <div class="bs-proj-row">
                    <i data-lucide="folder"></i>
                    <div><strong>${pr.name}</strong><small>${pr.path}</small></div>
                    ${toggleBtn(pr.key)}
                  </div>
                `,
                  )
                  .join("")}
              </div>
              <button class="bs-proj-more" type="button">${c.accProjMore}</button>
            </div>

            <div class="bs-card">
              <div class="bs-card-head"><span>${c.accRemoteHead} <b>2</b></span><span class="bs-link-more">${c.accManage} <i data-lucide="chevron-right"></i></span></div>
              <div class="bs-remote-row"><span class="bs-dot is-green"></span><strong>dev-home</strong><small>${c.accUnauth} <i data-lucide="chevron-right"></i></small></div>
              <div class="bs-remote-row"><span class="bs-dot is-green"></span><strong>VM-0-10-ubuntu</strong><small>${c.accUnauth} <i data-lucide="chevron-right"></i></small></div>
            </div>

            <div class="bs-card is-compact-row"><span>${c.accHandoff} <b>22</b></span><i data-lucide="chevron-right"></i></div>
            <div class="bs-card is-compact-row"><span>${c.accCollab} <b>${c.accCollabList}</b></span><i data-lucide="chevron-right"></i></div>
          `;
        }

        inspectorPanelHtml = `
          <aside class="bs-inspector">
            <div class="bs-insp-top">
              <button class="bs-insp-icon" type="button" aria-label="Favorite"><i data-lucide="star"></i></button>
              <button class="bs-insp-icon" type="button" data-bs-settings="1" aria-label="Settings"><i data-lucide="settings"></i></button>
              <button class="bs-insp-icon" type="button" data-bs-toggle-insp aria-label="Close"><i data-lucide="x"></i></button>
            </div>
            <div class="bs-insp-hero">
              <div class="bs-insp-av">
                ${botAvatarSlot(activeBot.preset, {
                  color: activeBot.color,
                  size: 76,
                  state: activeBot.state,
                  mood: activeBot.mood,
                  followPointer: true,
                  depth: 7,
                })}
              </div>
              <div class="bs-insp-name-row">
                <strong>${activeBot.name}</strong>
                <span class="bs-status-pill is-ok">${c.statusActive}</span>
              </div>
              <small>${activeBot.role}</small>
              <div class="bs-quick-grid">
                <span><i data-lucide="pause"></i><small>${c.quick.pause}</small></span>
                <span><i data-lucide="message-square-plus"></i><small>${c.quick.topic}</small></span>
                <span><i data-lucide="sparkles"></i><small>${c.quick.soul}</small></span>
                <span><i data-lucide="upload"></i><small>${c.quick.export}</small></span>
              </div>
            </div>
            <div class="bs-insp-tabs">
              ${["activity", "library", "access"]
                .map(
                  (tab) => `
                <button class="${state.wsInspectorTab === tab ? "is-active" : ""}" type="button" data-bs-insp="${tab}">${c.inspTabs[tab]}</button>
              `,
                )
                .join("")}
            </div>
            <div class="bs-insp-divider"></div>
            <div class="bs-insp-body">${inspectorBody}</div>
          </aside>
        `;
      }
    }

    const showWelcomeChat = activeBot.id === "kitty";
    const messagesHtml = showWelcomeChat
      ? `
        <div class="bs-time-stamp">15:00</div>
        <div class="bs-bubble is-bot bs-welcome-bubble">
          <p>${c.welcomeGreet.replace("{name}", `<span class="bs-inline-bot">${botAvatarSlot(activeBot.preset, { color: activeBot.color, size: 15, depth: 4 })} ${activeBot.name}</span>`)}</p>
          <p>${c.welcomeBody}</p>
        </div>
        <div class="bs-welcome-chips">
          ${c.welcomeChips
            .map(
              (chip, idx) => `
            <span class="bs-welcome-chip"><i data-lucide="${idx === 0 ? "folder" : idx === 1 ? "clock" : idx === 2 ? "sparkles" : "users"}"></i><span>${chip}</span></span>
          `,
            )
            .join("")}
        </div>
      `
      : `
        <button class="bs-evo-card" type="button" data-bs-evo="indigo">
          <span class="bs-evo-av">${botAvatarSlot("preset-crown", { color: "indigo", size: 44, state: "idle", depth: 6 })}</span>
          <span class="bs-evo-meta">
            <small class="is-indigo"><i data-lucide="sparkles"></i>${c.evoTag}</small>
            <strong>${c.evo1Title}</strong>
            <span class="bs-evo-tags"><i class="bs-evo-dot" style="background:#6366F1"></i>${c.evo1Color} <em class="is-indigo">${c.evo3d}</em> <b>v3</b></span>
          </span>
          <i class="bs-evo-chev" data-lucide="chevron-right"></i>
        </button>

        <div class="bs-bot-row-msg">
          <div class="bs-bubble is-bot">
            <p>${fmtCode(c.b1Lead)}</p>
            <ul class="bs-bot-list-ul">
              ${c.b1Items.map((it) => `<li>${fmtCode(it)}</li>`).join("")}
            </ul>
            <p>${fmtCode(c.b1Outro)}</p>
          </div>
          <div class="bs-msg-tools" aria-hidden="true">
            <span><i data-lucide="undo-2"></i></span>
            <span><i data-lucide="copy"></i></span>
          </div>
        </div>

        <div class="bs-user-wrap">
          <div class="bs-bubble is-user">${c.u1}</div>
          <span class="bs-reaction-chip" aria-hidden="true">🤖</span>
        </div>

        <button class="bs-evo-card" type="button" data-bs-evo="amber">
          <span class="bs-evo-av">${botAvatarSlot("preset-crown", { color: "amber", size: 44, state: "idle", depth: 6 })}</span>
          <span class="bs-evo-meta">
            <small class="is-amber"><i data-lucide="sparkles"></i>${c.evoTag}</small>
            <strong>${c.evo2Title}</strong>
            <span class="bs-evo-tags"><i class="bs-evo-dot" style="background:#F59E0B"></i>${c.evo2Color} <em class="is-amber">${c.evo3d}</em> <b>v4</b></span>
          </span>
          <i class="bs-evo-chev" data-lucide="chevron-right"></i>
        </button>

        <div class="bs-bot-row-msg">
          <div class="bs-bubble is-bot">
            <p>${fmtCode(c.b2Lead)}</p>
            <p>${fmtCode(c.b2Outro)}</p>
          </div>
        </div>
      `;

    panel.innerHTML = `
      <div class="bs-desktop-wrap">
        ${desktopTitlebarHtml("")}
        <div class="bs-shell${state.wsInspectorOpen ? "" : " is-inspector-closed"}">
          ${sidebarHtml}

          <div class="bs-chat">
            <div class="bs-floating-top-left">
              <div class="bs-topic-pill">
                <i class="bs-topic-dot"></i>
                <span>${topicTitle}</span>
                ${state.wsTopic === "main" ? `<em>${c.topicMain}</em>` : ""}
                <i class="bs-topic-edit" data-lucide="pencil"></i>
              </div>
            </div>

            ${
              state.wsInspectorOpen
                ? ""
                : `
              <button class="bs-floating-center-capsule" type="button" data-bs-toggle-insp title="Open Inspector">
                ${botAvatarSlot(activeBot.preset, {
                  color: activeBot.color,
                  size: 68,
                  state: activeBot.state,
                  mood: activeBot.mood,
                  followPointer: true,
                  depth: 7,
                  attrs: 'data-bs-center-av="1"',
                })}
                <span class="bs-center-nameplate">
                  <strong>${activeBot.name}</strong>
                </span>
              </button>
            `
            }

            <div class="bs-floating-top-right">
              <button class="bs-float-pill" type="button" data-bs-jump="saygo">
                <i data-lucide="mic"></i>
                <span>${c.saygoBtn}</span>
              </button>
              <button class="bs-float-pill" type="button" data-bs-topic="btw">
                <i data-lucide="plus"></i>
                <span>${c.newTopicBtn}</span>
              </button>
              ${
                state.wsInspectorOpen
                  ? ""
                  : `<button class="bs-float-icon" type="button" data-bs-toggle-insp aria-label="Open Inspector"><i data-lucide="panel-right"></i></button>`
              }
            </div>

            <div class="bs-messages${state.wsInspectorOpen ? " is-insp-open" : ""}">
              ${messagesHtml}
            </div>

            <div class="bs-composer-area">
              ${
                showWelcomeChat
                  ? ""
                  : `
                <div class="bs-turn-pill">
                  ${botAvatarSlot(activeBot.preset, { color: activeBot.color, size: 18, state: "idle", depth: 5 })}
                  <span>${c.turnDone}</span>
                  <b>2</b>
                  <i data-lucide="chevron-up"></i>
                </div>
              `
              }
              <div class="bs-composer">
                <span class="bs-composer-plus"><i data-lucide="plus"></i></span>
                <span class="bs-composer-hint">${c.predictHint}</span>
                <span class="bs-tab-cap">Tab</span>
                <span class="bs-composer-tool"><i data-lucide="paperclip"></i></span>
                <span class="bs-composer-tool"><i data-lucide="mic"></i></span>
                <span class="bs-composer-rt"><i data-lucide="sparkles"></i><span>${c.runtimePill}</span><em>${c.effortLow}</em><i data-lucide="chevron-down"></i></span>
                <span class="bs-composer-send"><i data-lucide="arrow-up"></i></span>
              </div>
            </div>
          </div>

          ${inspectorPanelHtml}
        </div>
      </div>
    `;
    hydrateBotAvatars(panel, { reducedMotion: prefersReducedMotion, dark: state.dark });
  }

  // --- Scene 2: 1:1 SayGo Floating Companion (live_pill.rs) ---
  function renderSaygoPanel() {
    const panel = panels.get("saygo");
    if (!panel) return;
    destroyBotAvatars(panel);
    const c = t().saygo;
    const isZh = getLanguage() === "zh";
    const mode = state.saygoMode;
    const stg = state.saygoStage;
    const botName = isZh ? "圆宝" : "Mochi";
    const pal = getPalette("coral");

    const avatarState = state.saygoMuted
      ? "waiting"
      : mode === "demonstrate"
        ? "working"
        : mode === "coop"
          ? "idle"
          : "idle";
    const avatarMood = state.saygoMuted ? "neutral" : "happy";
    const subs = c.subtitles[mode] ?? c.subtitles.coop;

    let companionHtml = "";
    if (stg === "dock") {
      companionHtml = `
        <button class="sg-dock-tab" type="button" data-sg-stage="s2" title="Expand SayGo">
          <span class="sg-dock-dot"></span>
          ${botAvatarSlot("preset-orb", { color: "coral", size: 32, state: "idle", mood: "happy", depth: 6 })}
          <span class="sg-dock-bar"></span>
        </button>
      `;
    } else {
      const showQuick = stg === "s2" || stg === "s3";
      const showDrawer = stg === "s3";
      const showSubs = state.saygoSubtitles && !showDrawer;

      companionHtml = `
        <div class="sg-pill-root">
          <div class="sg-mascot-wrap">
            ${botAvatarSlot("preset-orb", {
              color: "coral",
              size: 72,
              state: avatarState,
              mood: avatarMood,
              followPointer: true,
              depth: 7,
            })}
          </div>
          <button class="sg-nameplate is-mode-${mode}${state.saygoMuted ? " is-muted" : ""}" type="button" data-sg-stage="${showQuick ? "s1" : "s2"}">
            <span class="sg-eq${state.saygoMuted ? " is-muted" : ""}" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <strong>${botName}</strong>
          </button>

          ${
            showQuick
              ? `
            <div class="sg-quick-capsule">
              <button class="${state.saygoMuted ? "is-danger" : ""}" type="button" data-sg-mute>
                <i data-lucide="${state.saygoMuted ? "eye-off" : "mic"}"></i><span>${state.saygoMuted ? c.quick.muted : c.quick.mute}</span>
              </button>
              <button type="button" data-sg-stage="dock"><i data-lucide="pause"></i><span>${c.quick.pause}</span></button>
              <button class="${state.saygoSubtitles ? "is-on" : ""}" type="button" data-sg-subs><i data-lucide="message-square"></i><span>${c.quick.subs}</span></button>
              <button class="${showDrawer ? "is-on" : ""}" type="button" data-sg-stage="${showDrawer ? "s2" : "s3"}"><i data-lucide="sliders-horizontal"></i><span>${c.quick.more}</span></button>
            </div>
          `
              : ""
          }

          ${
            showSubs
              ? `
            <div class="sg-subtitles">
              ${subs
                .map((line, i) => {
                  const age = subs.length - 1 - i;
                  const isBot = line.role === "bot";
                  return `
                  <div class="sg-sub-card is-age-${age}${isBot ? " is-bot" : " is-user"}" style="--sg-accent:${isBot ? pal.color : "#e4e4e7"}">
                    <span class="sg-sub-bar" aria-hidden="true"></span>
                    <div class="sg-sub-content">
                      <div class="sg-sub-who">
                        <span>${isBot ? botName : isZh ? "你" : "You"}</span>
                        ${line.live ? `<i class="sg-sub-pulse"></i>` : ""}
                      </div>
                      <p>${line.text}</p>
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>
          `
              : ""
          }

          ${
            showDrawer
              ? `
            <div class="sg-more-drawer">
              <div class="sg-drawer-modes">
                ${["guide", "coop", "demonstrate"]
                  .map(
                    (m) => `
                  <button class="${mode === m ? "is-active" : ""}" type="button" data-sg-mode="${m}">${c.modes[m]}</button>
                `,
                  )
                  .join("")}
              </div>
              <div class="sg-drawer-hint">${c.modeHint[mode]}</div>
              <div class="sg-confirm-gate">
                <div class="sg-gate-head"><i data-lucide="shield-alert"></i><strong>${c.confirmTitle}</strong></div>
                <p>${c.confirmDesc}</p>
                <div class="sg-gate-actions">
                  <button class="sg-gate-btn" type="button">${c.confirmDeny}</button>
                  <button class="sg-gate-btn is-primary" type="button">${c.confirmAllow}</button>
                </div>
              </div>
              <div class="sg-drawer-meta">
                <span><i data-lucide="mic"></i>${c.sttBadge}</span>
                <span><i data-lucide="scan-line"></i>${c.scope}</span>
              </div>
              <div class="sg-hybrid-row">
                <span>${c.hybridHint}</span>
                <button class="sg-end-btn" type="button" data-sg-stage="s1">${c.endBtn}</button>
              </div>
            </div>
          `
              : ""
          }
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="sg-stage">
        <div class="sg-desktop-bg">
          <div class="sg-win-bar">
            <span class="sg-win-dots"><i></i><i></i><i></i></span>
            <span class="sg-win-url"><i data-lucide="globe"></i>${c.winTitle}</span>
            <span class="sg-scope-pill"><i data-lucide="scan-line"></i>${c.scope}</span>
          </div>
          <div class="sg-win-body">
            <div class="sg-wf-head">
              <strong>${c.wfTitle}</strong>
              <button class="sg-rerun-target is-mode-${mode}" type="button">
                <i data-lucide="rotate-cw"></i><span>${c.rerun}</span>
                <span class="sg-target-ring" aria-hidden="true"></span>
              </button>
            </div>
            <div class="sg-callout is-mode-${mode}">
              <i data-lucide="${mode === "guide" ? "crosshair" : mode === "demonstrate" ? "radio" : "shield-check"}"></i>
              <span>${c.callout[mode]}</span>
            </div>
            <div class="sg-jobs">
              <div class="sg-job is-pass"><i data-lucide="circle-check"></i><span>${c.job1}</span><b>1m 14s</b></div>
              <div class="sg-job is-pass"><i data-lucide="circle-check"></i><span>${c.job2}</span><b>4m 38s</b></div>
              <div class="sg-job is-warn"><i data-lucide="triangle-alert"></i><span>${c.job3}</span><b>14m 02s</b></div>
            </div>
            <div class="sg-log-snippet">
              <code>[runner:linux-arm64] waiting for lease heartbeat (attempt 4/4)…</code>
              <code>[steward] classified as runner-stall flake · safe single-shard rerun</code>
            </div>
          </div>
        </div>

        <div class="sg-companion-anchor${stg === "dock" ? " is-docked" : ""}">${companionHtml}</div>

        <div class="sg-switcher-bar">
          <div class="sg-stage-pills">
            ${["s1", "s2", "s3", "dock"]
              .map(
                (s) => `
              <button class="${stg === s ? "is-active" : ""}" type="button" data-sg-stage="${s}">${c.stageLabels[s]}</button>
            `,
              )
              .join("")}
          </div>
          <div class="sg-mode-pills">
            ${["guide", "coop", "demonstrate"]
              .map(
                (m) => `
              <button class="${mode === m ? "is-active" : ""}" type="button" data-sg-mode="${m}">${c.modes[m]}</button>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
    hydrateBotAvatars(panel, { reducedMotion: prefersReducedMotion, dark: state.dark });
  }

  // --- Scene 3: 1:1 Bot Live Stage (bot_stage.rs) ---
  function renderStagePanel() {
    const panel = panels.get("stage");
    if (!panel) return;
    destroyBotAvatars(panel);
    const c = t().stage;
    const isZh = getLanguage() === "zh";
    const mod = state.stageModality;

    let stageRightBody = "";
    if (mod === "canvas") {
      stageRightBody = `
        <div class="ls-canvas">
          <div class="ls-canvas-head">
            <div><strong>${c.canvasTitle}</strong><small>${c.canvasSub}</small></div>
            <span class="ls-live-pill"><i></i>Agent Canvas</span>
          </div>
          <div class="ls-kpi-grid">
            <div class="ls-kpi"><small>${c.kpis[0]}</small><strong class="is-green">99.6%</strong></div>
            <div class="ls-kpi"><small>${c.kpis[1]}</small><strong>18 ms</strong></div>
            <div class="ls-kpi"><small>${c.kpis[2]}</small><strong>59</strong></div>
            <div class="ls-kpi"><small>${c.kpis[3]}</small><strong class="is-green">0</strong></div>
          </div>
          <div class="ls-chart-card">
            <div class="ls-chart-title">${c.chartTitle}</div>
            <div class="ls-bar-row"><span>Linux x86_64</span><div><i style="width:48%"></i></div><b>18.4s</b></div>
            <div class="ls-bar-row"><span>macOS ARM64</span><div><i style="width:62%"></i></div><b>24.1s</b></div>
            <div class="ls-bar-row"><span>Windows x64</span><div><i style="width:74%"></i></div><b>28.9s</b></div>
            <div class="ls-bar-row"><span>iOS &amp; Android</span><div><i style="width:41%"></i></div><b>15.6s</b></div>
          </div>
        </div>
      `;
    } else if (mod === "browser") {
      stageRightBody = `
        <div class="ls-browser">
          <div class="ls-urlbar">
            <i data-lucide="globe"></i>
            <span>https://github.com/vibex-ai/vibex/actions</span>
            <span class="ls-pill is-green">${c.browserStatus}</span>
            <button class="ls-action-btn" type="button">${c.takeOver}</button>
          </div>
          <div class="ls-browser-page">
            <div class="ls-br-row is-head"><span>Workflow</span><span>Branch</span><span>Status</span></div>
            <div class="ls-br-row"><strong>Release v0.2.0</strong><code>main</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-row"><strong>Remote v2 E2E</strong><code>feat/relay-binary</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-row"><strong>Bot SayGo Smoke</strong><code>main</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-cursor"><i data-lucide="crosshair"></i><span>CDP target · [data-testid="approve-release"]</span></div>
          </div>
        </div>
      `;
    } else if (mod === "computer") {
      stageRightBody = `
        <div class="ls-computer">
          <div class="ls-comp-bar">
            <span><i data-lucide="monitor"></i>${c.compTitle}</span>
            <span class="ls-pill is-warn">${c.compGuard}</span>
            <button class="ls-stop-btn" type="button"><i data-lucide="square"></i>${c.compStop}</button>
          </div>
          <div class="ls-comp-screen">
            <div class="ls-comp-mock">
              <div class="ls-comp-win-head"><span>Release Signer · Virtual Desktop</span></div>
              <div class="ls-comp-win-body">
                <div class="ls-comp-line"><span>✓</span> Verify SHA-256 manifest</div>
                <div class="ls-comp-line"><span>✓</span> Package .deb / .rpm / .dmg / .exe</div>
                <div class="ls-comp-line is-active"><span>▸</span> Checking notarization receipt…</div>
              </div>
              <span class="ls-comp-pointer" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      `;
    } else {
      stageRightBody = `
        <div class="ls-phone">
          <div class="ls-comp-bar">
            <span><i data-lucide="smartphone"></i>${c.phoneTitle}</span>
            <span class="ls-pill is-green">${c.phoneGuard}</span>
            <button class="ls-action-btn" type="button">${c.phoneHandoff}</button>
          </div>
          <div class="ls-phone-wrap">
            <div class="ls-phone-mock">
              <div class="ls-phone-notch"></div>
              <div class="ls-phone-card">
                <strong>Vibex Mobile v0.2.0</strong>
                <small>Virtual Display · 1080×2400</small>
                <div class="ls-phone-item"><i data-lucide="circle-check"></i><span>Bot Room sync OK</span></div>
                <div class="ls-phone-item"><i data-lucide="circle-check"></i><span>Agent Canvas inline OK</span></div>
                <div class="ls-phone-item"><i data-lucide="circle-check"></i><span>Relay binary frame OK</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="bs-desktop-wrap">
        ${desktopTitlebarHtml(`${isZh ? "圆宝" : "Mochi"} · Bot Live Stage`)}
        <div class="ls-shell">
          <div class="ls-chat-pane">
            <div class="bs-floating-top-left">
              <div class="bs-topic-pill"><i class="bs-topic-dot" style="background:#F97316"></i><span>${c.topic}</span></div>
            </div>
            <div class="bs-floating-center-capsule is-compact">
              ${botAvatarSlot("preset-orb", { color: "coral", size: 58, state: "working", mood: "happy", followPointer: true, depth: 7 })}
              <span class="bs-center-nameplate"><strong>${isZh ? "圆宝" : "Mochi"}</strong><i class="bs-live-dot is-ok"></i></span>
            </div>
            <div class="ls-chat-msgs">
              <div class="bs-bubble is-user">${c.u1}</div>
              <div class="bs-bubble is-bot">${c.b1}</div>
              <div class="bs-bubble is-user">${c.u2}</div>
              <div class="bs-bubble is-bot">${c.b2}</div>
            </div>
          </div>

          <div class="ls-divider" aria-hidden="true"><span></span></div>

          <div class="ls-stage-pane">
            <header class="ls-stage-head">
              <div class="ls-mod-tabs">
                ${[
                  { id: "canvas", icon: "layout-dashboard" },
                  { id: "browser", icon: "globe" },
                  { id: "computer", icon: "monitor" },
                  { id: "phone", icon: "smartphone" },
                ]
                  .map(
                    (m) => `
                  <button class="${mod === m.id ? "is-active" : ""}" type="button" data-ls-mod="${m.id}">
                    <i data-lucide="${m.icon}"></i><span>${c.tabs[m.id]}</span>
                  </button>
                `,
                  )
                  .join("")}
              </div>
              <div class="ls-stage-chrome">
                ${
                  mod === "browser"
                    ? `<button class="ls-chrome-btn" type="button" aria-label="New tab"><i data-lucide="plus"></i></button>`
                    : mod === "computer"
                      ? `<button class="ls-stop-btn" type="button"><i data-lucide="square"></i><span>${c.compStop}</span></button><button class="ls-chrome-text" type="button">${c.popOut}</button>`
                      : mod === "phone"
                        ? `<button class="ls-chrome-text" type="button">${c.releasePhone}</button><button class="ls-chrome-text" type="button">${c.popOut}</button>`
                        : ""
                }
                <span class="ls-chrome-btn"><i data-lucide="maximize-2"></i></span>
                <span class="ls-chrome-btn"><i data-lucide="x"></i></span>
              </div>
            </header>
            <div class="ls-stage-body">${stageRightBody}</div>
          </div>
        </div>
      </div>
    `;
    hydrateBotAvatars(panel, { reducedMotion: prefersReducedMotion, dark: state.dark });
  }

  // --- Scene 4: 1:1 Multi-Bot Rooms (chat.rs render_room_chat_stage) ---
  function renderRoomsPanel() {
    const panel = panels.get("rooms");
    if (!panel) return;
    destroyBotAvatars(panel);
    const c = t().rooms;
    const isZh = getLanguage() === "zh";
    const { html: sidebarHtml } = renderDesktopBotSidebarHtml({ activeRoom: true });

    const fmt = (str) =>
      str
        .replace(/@(Koda|Milo|Clover|方方|橘子|四叶)/g, `<span class="bs-token is-bot">@$1</span>`)
        .replace(/`([^`]+)`/g, `<code>$1</code>`);

    panel.innerHTML = `
      <div class="bs-desktop-wrap">
        ${desktopTitlebarHtml(c.title)}
        <div class="rm-shell">
          ${sidebarHtml}
          <div class="rm-main">
            <div class="bs-floating-top-left">
              <div class="rm-policy">
                <button class="${state.roomReplyMode === "mentions" ? "is-active" : ""}" type="button" data-rm-policy="mentions">${c.replyMentions}</button>
                <button class="${state.roomReplyMode === "all" ? "is-active" : ""}" type="button" data-rm-policy="all">${c.replyAll}</button>
              </div>
            </div>

            <div class="bs-floating-center-capsule">
              <div class="rm-group-cluster">
                ${botAvatarSlot("preset-cube", { color: "slate", size: 42, state: "idle", depth: 6 })}
                ${botAvatarSlot("preset-kitty", { color: "amber", size: 46, state: "idle", mood: "happy", depth: 6 })}
                ${botAvatarSlot("preset-clover", { color: "emerald", size: 42, state: "working", depth: 6 })}
              </div>
              <span class="bs-center-nameplate"><strong>${c.title}</strong><i class="bs-live-dot is-ok"></i></span>
            </div>

            <div class="rm-thread">
              <div class="bs-bubble is-user">${fmt(c.userMsg)}</div>
              <div class="rm-msg">
                <span class="rm-msg-av">${botAvatarSlot("preset-cube", { color: "slate", size: 36, state: "idle", depth: 5 })}</span>
                <div class="rm-msg-col">
                  <div class="rm-msg-meta"><strong>${isZh ? "方方" : "Koda"}</strong><span>${c.kodaTag}</span></div>
                  <div class="bs-bubble is-bot">${fmt(c.kodaMsg)}</div>
                </div>
              </div>
              <div class="rm-msg">
                <span class="rm-msg-av">${botAvatarSlot("preset-kitty", { color: "amber", size: 36, state: "idle", mood: "happy", depth: 5 })}</span>
                <div class="rm-msg-col">
                  <div class="rm-msg-meta"><strong>${isZh ? "橘子" : "Milo"}</strong><span>${c.miloTag}</span></div>
                  <div class="bs-bubble is-bot">${fmt(c.miloMsg)}</div>
                </div>
              </div>
              <div class="rm-msg">
                <span class="rm-msg-av">${botAvatarSlot("preset-clover", { color: "emerald", size: 36, state: "working", depth: 5 })}</span>
                <div class="rm-msg-col">
                  <div class="rm-msg-meta"><strong>${isZh ? "四叶" : "Clover"}</strong><span class="rm-fed-badge"><i data-lucide="server"></i>${c.cloverTag}</span></div>
                  <div class="bs-bubble is-bot">${fmt(c.cloverMsg)}</div>
                </div>
              </div>
            </div>
          </div>

          <aside class="rm-board">
            <div class="rm-board-title">${c.inspTitle}</div>
            <div class="bs-card">
              <div class="bs-card-head"><i data-lucide="route"></i><span>${c.chain}</span></div>
              <div class="rm-chain">
                <span>${isZh ? "方方" : "Koda"}</span><i data-lucide="arrow-right"></i>
                <span>${isZh ? "橘子" : "Milo"}</span><i data-lucide="arrow-right"></i>
                <span class="is-green">${isZh ? "四叶" : "Clover"}</span>
              </div>
            </div>
            <div class="bs-card">
              <div class="bs-card-head"><i data-lucide="network"></i><span>${c.fed}</span></div>
              <div class="bs-item-row"><span class="bs-dot is-green"></span><span>${c.fedLocal}</span></div>
              <div class="bs-item-row"><span class="bs-dot is-blue"></span><span>${c.fedRemote}</span></div>
            </div>
            <div class="bs-card">
              <div class="bs-card-head"><i data-lucide="list-checks"></i><span>${c.checks}</span><b>3/3</b></div>
              <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.c1}</span></div>
              <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.c2}</span></div>
              <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.c3}</span></div>
            </div>
          </aside>
        </div>
      </div>
    `;
    hydrateBotAvatars(panel, { reducedMotion: prefersReducedMotion, dark: state.dark });
  }

  // --- Scene 5: 1:1 Bot Adoption Studio (studio.rs + carousel.rs) ---
  function renderWorkshopPanel() {
    const panel = panels.get("workshop");
    if (!panel) return;
    destroyBotAvatars(panel);
    const c = t().workshop;
    const isZh = getLanguage() === "zh";
    const total = BOT_PRESETS.length;
    const centerIdx = ((state.studioIdx % total) + total) % total;
    const activePreset = BOT_PRESETS[centerIdx];
    const activePal = getPalette(state.studioColor);
    const displayName =
      state.studioName.trim() ||
      (isZh ? activePreset.sampleNamesZh[0] : activePreset.sampleNamesEn[0]);

    // Show 7 visible parade slots centered around `centerIdx` (-3..+3), mirroring
    // carousel.rs's spring-to-center hero (1.38x) & dimmed wing companions (0.80x, 0.34 alpha).
    const offsets = [-3, -2, -1, 0, 1, 2, 3];
    const paradeItemsHtml = offsets
      .map((off) => {
        const idx = (centerIdx + off + total) % total;
        const p = BOT_PRESETS[idx];
        const isHero = off === 0;
        const colorId = isHero ? state.studioColor : p.defaultColor;
        const pal = getPalette(colorId);
        return `
          <button
            class="st-slot${isHero ? " is-hero" : ""}${Math.abs(off) === 1 ? " is-near" : ""}${Math.abs(off) >= 2 ? " is-wing" : ""}"
            type="button"
            data-st-pick="${idx}"
            style="--st-off:${off};--st-y:${isHero ? 0 : p.stageYBias}px;--st-tilt:${isHero ? 0 : p.stageTiltBias}deg;--st-glow:${pal.glow}"
          >
            ${isHero && state.studioWhisper ? `<span class="st-whisper">${state.studioWhisper}</span>` : ""}
            <span class="st-slot-av"${isHero ? ' data-st-orbit="1"' : ""}>
              ${botAvatarSlot(p.id, {
                color: colorId,
                size: isHero ? 148 : 96,
                state: isHero ? state.studioState : "idle",
                mood: isHero ? "happy" : "neutral",
                followPointer: true,
                depth: isHero ? 8 : 6,
                attrs: isHero ? 'data-st-hero-slot="1"' : "",
              })}
            </span>
            <span class="st-slot-label">${isZh ? p.nameZh : p.nameEn}</span>
          </button>
        `;
      })
      .join("");

    panel.innerHTML = `
      <div class="bs-desktop-wrap">
        ${desktopTitlebarHtml(c.topbarTitle)}
        <div class="st-studio">
          <div class="st-topbar">
            <span class="st-topbar-title">${c.topbarTitle}</span>
            <div class="st-topbar-right">
              <button class="st-quiet-chip${state.studioState !== "idle" ? " is-active" : ""}" type="button" data-st-cycle-state>
                <i data-lucide="eye"></i>
                <span>${c.previewPrefix} · ${c.states[state.studioState]}</span>
              </button>
            </div>
          </div>

          <div class="st-parade-stage">
            <button class="st-arrow is-left" type="button" data-st-step="-1" aria-label="Previous Bot"><i data-lucide="chevron-left"></i></button>
            <div class="st-parade-track">${paradeItemsHtml}</div>
            <button class="st-arrow is-right" type="button" data-st-step="1" aria-label="Next Bot"><i data-lucide="chevron-right"></i></button>
            <div class="st-stage-tip">${c.stageTip}</div>
          </div>

          <div class="st-sheet">
            <div class="st-name-row">
              <span class="st-name-spacer" aria-hidden="true"></span>
              <input class="st-name-input" type="text" value="${displayName}" placeholder="${c.namePlaceholder}" data-st-name-input aria-label="Bot name" />
              <button class="st-shuffle-btn" type="button" data-st-shuffle aria-label="Shuffle name"><i data-lucide="refresh-cw"></i></button>
            </div>

            <p class="st-bio">${isZh ? activePreset.bioZh : activePreset.bioEn}</p>

            <div class="st-color-row">
              ${ALL_PALETTE_IDS.map((cid) => {
                const p = BOT_PALETTES[cid];
                return `<button class="st-color-dot${cid === state.studioColor ? " is-selected" : ""}${cid === "monochrome" ? " is-mono" : ""}" type="button" data-st-color="${cid}" title="${isZh ? p.labelZh : p.labelEn}"><i style="background:${p.color}"></i></button>`;
              }).join("")}
              <button class="st-color-dot st-color-wheel" type="button" data-st-color="plum" title="Custom color"><i></i></button>
            </div>

            <div class="st-pref-bar">
              ${c.prefs
                .map(
                  (label, i) => `
                <span class="st-quiet-chip">${i === 3 ? `<i class="st-chip-dot" style="background:${activePal.color}"></i>` : `<i data-lucide="${i === 0 ? "sparkles" : i === 1 ? "message-circle" : i === 2 ? "shield-check" : "folder"}"></i>`}<span>${label}</span></span>
              `,
                )
                .join("")}
            </div>

            <button class="st-adopt-cta${state.studioAdopted ? " is-adopted" : ""}" type="button" data-st-adopt>
              ${state.studioAdopted ? `<i data-lucide="circle-check"></i>` : `<span class="st-adopt-dot" style="background:${activePal.color}"></span>`}
              <span>${state.studioAdopted ? c.adopted : `${c.adoptPrefix} ${displayName}`}</span>
            </button>
          </div>
        </div>
      </div>
    `;
    hydrateBotAvatars(panel, { reducedMotion: prefersReducedMotion, dark: state.dark });
  }

  function renderActivePanel() {
    if (state.view === "workspace") renderWorkspacePanel();
    else if (state.view === "saygo") renderSaygoPanel();
    else if (state.view === "stage") renderStagePanel();
    else if (state.view === "rooms") renderRoomsPanel();
    else if (state.view === "workshop") renderWorkshopPanel();
    renderIcons();
  }

  function syncThumb() {
    const thumb = tablist?.querySelector("[data-bot-thumb]");
    const active = tablist?.querySelector("[data-bot-view].is-active");
    if (!thumb || !active) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft}px)`;
    thumb.style.opacity = "1";
  }

  function resetProgress() {
    state.duration = BOT_VIEW_DURATIONS[state.view] ?? 16000;
    state.elapsed = 0;
    state.lastTick = performance.now();
  }

  function setView(viewKey) {
    const view = BOT_VIEWS.includes(viewKey) ? viewKey : "workspace";
    const prevPanel = panels.get(state.view);
    if (prevPanel && state.view !== view) {
      destroyBotAvatars(prevPanel);
    }
    state.view = view;
    section.dataset.botTheme = view;
    tabButtons.forEach((btn) => {
      const active = btn.dataset.botView === view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    panels.forEach((panel, key) => {
      const active = key === view;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    if (captionEl) captionEl.textContent = t().captions[view];
    renderActivePanel();
    syncThumb();
    window.setTimeout(syncThumb, 180);
    resetProgress();
  }

  function syncLanguage() {
    const c = t();
    section.querySelectorAll("[data-bot-i18n]").forEach((el) => {
      const val = c[el.dataset.botI18n];
      if (typeof val === "string") el.textContent = val;
    });
    section.querySelectorAll("[data-bot-html]").forEach((el) => {
      const val = c[el.dataset.botHtml];
      if (typeof val === "string") el.innerHTML = val;
    });
    BOT_VIEWS.forEach((v) => {
      const lbl = section.querySelector(`[data-bot-tab-label="${v}"]`);
      if (lbl) lbl.textContent = c.tabs[v];
    });
    if (captionEl) captionEl.textContent = c.captions[state.view];
    renderParade();
    renderPillars();
    renderActivePanel();
    syncThumb();
  }

  // --- Parade hover & click interactions (real open-bot-avatar live updates!) ---
  let whisperStep = 0;
  paradeEl?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-bp-idx]");
    if (!card) return;
    const idx = Number(card.dataset.bpIdx);
    const slot = card.querySelector(`[data-bp-slot="${idx}"]`);
    const handle = getMountedAvatar(slot);
    const item = PARADE_CAST[idx];
    if (handle) {
      handle.update({ state: "done", mood: "happy" });
      window.setTimeout(() => {
        handle.update({ state: item.state, mood: item.mood });
      }, 3400);
    }
    const wh = card.querySelector(`[data-bp-whisper="${idx}"]`);
    if (wh) {
      const lines = PET_WHISPERS[getLanguage()] ?? PET_WHISPERS.en;
      wh.textContent = lines[whisperStep % lines.length];
      whisperStep += 1;
      wh.hidden = false;
      wh.classList.add("is-show");
      window.setTimeout(() => {
        wh.classList.remove("is-show");
        wh.hidden = true;
      }, 2400);
    }
  });

  paradeEl?.addEventListener("pointerover", (event) => {
    const card = event.target.closest("[data-bp-idx]");
    if (!card) return;
    const idx = Number(card.dataset.bpIdx);
    const handle = getMountedAvatar(card.querySelector(`[data-bp-slot="${idx}"]`));
    handle?.update({ mood: "happy" });
  });

  paradeEl?.addEventListener("pointerout", (event) => {
    const card = event.target.closest("[data-bp-idx]");
    if (!card || card.contains(event.relatedTarget)) return;
    const idx = Number(card.dataset.bpIdx);
    const item = PARADE_CAST[idx];
    const handle = getMountedAvatar(card.querySelector(`[data-bp-slot="${idx}"]`));
    if (item && handle) handle.update({ mood: item.mood });
  });

  // --- Showcase click & input delegation ---
  root.addEventListener("click", (event) => {
    const modeBtn = event.target.closest("[data-bot-mode]");
    if (modeBtn) {
      const nextDark = modeBtn.dataset.botMode !== "light";
      state.dark = nextDark;
      const frame = root.querySelector("[data-bot-frame]");
      frame?.classList.toggle("is-light", !nextDark);
      root.querySelectorAll("[data-bot-mode]").forEach((btn) => {
        btn.classList.toggle("is-active", (btn.dataset.botMode !== "light") === nextDark);
      });
      renderActivePanel();
      return;
    }
    const evoBtn = event.target.closest("[data-bs-evo]");
    if (evoBtn) {
      state.wsBot = "kip";
      state.wsEvoColor = evoBtn.dataset.bsEvo;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const viewBtn = event.target.closest("[data-bot-view]");
    if (viewBtn) {
      setView(viewBtn.dataset.botView);
      return;
    }
    const jump = event.target.closest("[data-bs-jump]");
    if (jump) {
      setView(jump.dataset.bsJump);
      return;
    }
    const bsBot = event.target.closest("[data-bs-bot]");
    if (bsBot) {
      state.wsBot = bsBot.dataset.bsBot;
      state.wsTopic = "main";
      if (state.view !== "workspace") setView("workspace");
      else {
        renderWorkspacePanel();
        renderIcons();
      }
      return;
    }
    const bsTopic = event.target.closest("[data-bs-topic]");
    if (bsTopic) {
      state.wsTopic = bsTopic.dataset.bsTopic;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-bs-toggle-insp]")) {
      state.wsInspectorOpen = !state.wsInspectorOpen;
      state.wsInspectorSettings = false;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const bsSet = event.target.closest("[data-bs-settings]");
    if (bsSet) {
      state.wsInspectorSettings = bsSet.dataset.bsSettings === "1";
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const bsSwitch = event.target.closest("[data-bs-switch]");
    if (bsSwitch) {
      const k = bsSwitch.dataset.bsSwitch;
      state.wsToggles[k] = !state.wsToggles[k];
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const bsInsp = event.target.closest("[data-bs-insp]");
    if (bsInsp) {
      state.wsInspectorTab = bsInsp.dataset.bsInsp;
      state.wsInspectorSettings = false;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    // SayGo controls
    const sgStage = event.target.closest("[data-sg-stage]");
    if (sgStage) {
      state.saygoStage = sgStage.dataset.sgStage;
      renderSaygoPanel();
      renderIcons();
      return;
    }
    const sgMode = event.target.closest("[data-sg-mode]");
    if (sgMode) {
      state.saygoMode = sgMode.dataset.sgMode;
      renderSaygoPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-sg-mute]")) {
      state.saygoMuted = !state.saygoMuted;
      renderSaygoPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-sg-subs]")) {
      state.saygoSubtitles = !state.saygoSubtitles;
      renderSaygoPanel();
      renderIcons();
      return;
    }
    // Live Stage modalities
    const lsMod = event.target.closest("[data-ls-mod]");
    if (lsMod) {
      state.stageModality = lsMod.dataset.lsMod;
      renderStagePanel();
      renderIcons();
      return;
    }
    // Rooms reply mode
    const rmPolicy = event.target.closest("[data-rm-policy]");
    if (rmPolicy) {
      state.roomReplyMode = rmPolicy.dataset.rmPolicy;
      renderRoomsPanel();
      renderIcons();
      return;
    }
    // Adoption Studio controls
    const stPick = event.target.closest("[data-st-pick]");
    if (stPick) {
      if (orbitDragged) {
        orbitDragged = false;
        return;
      }
      const idx = Number(stPick.dataset.stPick);
      const total = BOT_PRESETS.length;
      const centerIdx = ((state.studioIdx % total) + total) % total;
      if (idx === centerIdx) {
        // Petting the centered hero Bot!
        const lines = PET_WHISPERS[getLanguage()] ?? PET_WHISPERS.en;
        state.studioWhisper = lines[whisperStep % lines.length];
        whisperStep += 1;
        state.studioState = "done";
        renderWorkshopPanel();
        renderIcons();
        window.setTimeout(() => {
          if (state.view === "workshop" && state.studioState === "done") {
            state.studioState = "idle";
            const hero = getMountedAvatar(root.querySelector('[data-st-hero-slot="1"]'));
            hero?.update({ state: "idle", mood: "happy" });
          }
        }, 2800);
      } else {
        state.studioIdx = idx;
        state.studioColor = BOT_PRESETS[idx].defaultColor;
        state.studioName = "";
        state.studioWhisper = "";
        state.studioAdopted = false;
        state.studioState = "idle";
        renderWorkshopPanel();
        renderIcons();
      }
      return;
    }
    const stStep = event.target.closest("[data-st-step]");
    if (stStep) {
      const delta = Number(stStep.dataset.stStep);
      const total = BOT_PRESETS.length;
      state.studioIdx = (state.studioIdx + delta + total) % total;
      state.studioColor = BOT_PRESETS[state.studioIdx].defaultColor;
      state.studioName = "";
      state.studioWhisper = "";
      state.studioAdopted = false;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-st-cycle-state]")) {
      const i = PREVIEW_STATES.indexOf(state.studioState);
      state.studioState = PREVIEW_STATES[(i + 1) % PREVIEW_STATES.length];
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    const stColor = event.target.closest("[data-st-color]");
    if (stColor) {
      state.studioColor = stColor.dataset.stColor;
      state.studioAdopted = false;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-st-shuffle]")) {
      const p = BOT_PRESETS[state.studioIdx % BOT_PRESETS.length];
      const names = getLanguage() === "zh" ? p.sampleNamesZh : p.sampleNamesEn;
      state.studioNameStep += 1;
      state.studioName = names[state.studioNameStep % names.length];
      state.studioAdopted = false;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-st-adopt]")) {
      state.studioAdopted = true;
      state.studioState = "done";
      const lines = PET_WHISPERS[getLanguage()] ?? PET_WHISPERS.en;
      state.studioWhisper = lines[3];
      renderWorkshopPanel();
      renderIcons();
      return;
    }
  });

  // Live typing in Adoption Studio name field
  root.addEventListener("input", (event) => {
    const inp = event.target.closest("[data-st-name-input]");
    if (!inp) return;
    state.studioName = inp.value;
    const ctaSpan = root.querySelector("[data-st-adopt] span");
    if (ctaSpan && !state.studioAdopted) {
      const c = t().workshop;
      const p = BOT_PRESETS[state.studioIdx % BOT_PRESETS.length];
      const fallback = getLanguage() === "zh" ? p.sampleNamesZh[0] : p.sampleNamesEn[0];
      ctaSpan.textContent = `${c.adoptPrefix} ${inp.value.trim() || fallback}`;
    }
  });

  // Hovering Adopt CTA makes the centered hero Bot eagerly glance down at the button!
  root.addEventListener("pointerover", (event) => {
    if (event.target.closest("[data-st-adopt]")) {
      const hero = getMountedAvatar(root.querySelector('[data-st-hero-slot="1"]'));
      hero?.update({ lookAt: { x: 0, y: 0.82 }, mood: "happy" });
    }
  });
  root.addEventListener("pointerout", (event) => {
    const btn = event.target.closest("[data-st-adopt]");
    if (btn && !btn.contains(event.relatedTarget)) {
      const hero = getMountedAvatar(root.querySelector('[data-st-hero-slot="1"]'));
      hero?.update({ lookAt: null });
    }
  });

  // Real 3D volumetric drag-to-orbit on centered Adoption Studio hero via open-bot-avatar's `view: { yaw, pitch }`!
  let orbiting = false;
  let orbitDragged = false;
  let orbitStartX = 0;
  let orbitStartY = 0;
  let baseYaw = 0;
  let basePitch = 0;

  root.addEventListener("pointerdown", (event) => {
    const target = event.target.closest("[data-st-orbit]");
    if (!target) return;
    orbiting = true;
    orbitDragged = false;
    orbitStartX = event.clientX;
    orbitStartY = event.clientY;
    baseYaw = state.studioOrbitYaw;
    basePitch = state.studioOrbitPitch;
    target.setPointerCapture?.(event.pointerId);
  });

  window.addEventListener("pointermove", (event) => {
    if (!orbiting) return;
    const dx = event.clientX - orbitStartX;
    const dy = event.clientY - orbitStartY;
    if (Math.hypot(dx, dy) > 5) orbitDragged = true;
    state.studioOrbitYaw = Math.max(-0.95, Math.min(0.95, baseYaw + dx * 0.012));
    state.studioOrbitPitch = Math.max(-0.65, Math.min(0.65, basePitch + dy * 0.01));
    const hero = getMountedAvatar(root.querySelector('[data-st-hero-slot="1"]'));
    hero?.update({ holdGaze: true, view: { yaw: state.studioOrbitYaw, pitch: state.studioOrbitPitch } });
  });

  window.addEventListener("pointerup", () => {
    if (!orbiting) return;
    orbiting = false;
    state.studioOrbitYaw = 0;
    state.studioOrbitPitch = 0;
    const hero = getMountedAvatar(root.querySelector('[data-st-hero-slot="1"]'));
    hero?.update({ holdGaze: false, view: { yaw: 0, pitch: 0 } });
  });

  // Pause auto-rotation while hovering inside the stage
  viewport?.addEventListener("mouseenter", () => {
    state.paused = true;
  });
  viewport?.addEventListener("mouseleave", () => {
    state.paused = false;
    state.lastTick = performance.now();
  });

  if (!prefersReducedMotion) {
    const step = (now) => {
      if (!state.paused) {
        state.elapsed += Math.min(now - state.lastTick, 250);
      }
      state.lastTick = now;
      if (state.elapsed >= state.duration) {
        const next = BOT_VIEWS[(BOT_VIEWS.indexOf(state.view) + 1) % BOT_VIEWS.length];
        setView(next);
      }
      const fill = tablist?.querySelector("[data-bot-progress]");
      if (fill) {
        fill.style.transform = `scaleX(${Math.min(state.elapsed / state.duration, 1)})`;
      }
      window.requestAnimationFrame(step);
    };
    state.lastTick = performance.now();
    window.requestAnimationFrame(step);
  }

  if (typeof ResizeObserver === "function" && tablist) {
    new ResizeObserver(syncThumb).observe(tablist);
  }
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      resizeStage();
      syncThumb();
    });
  }
  window.addEventListener("resize", () => {
    resizeStage();
    syncThumb();
  });

  syncLanguage();
  setView("workspace");

  return { syncLanguage, setView };
}
