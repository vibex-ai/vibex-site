// Dedicated flagship Vibex Bot showcase section (#bot).
// Renders five interactive scenes mirroring Vibex v0.2.0's Native Shell (nsh)
// Bot Space, SayGo floating voice/vision co-pilot, 4-in-1 Bot Live Stage,
// Multi-Bot Federated Rooms, and the 15-preset 3D Avatar Workshop.

import {
  BOT_PALETTES,
  BOT_PRESETS,
  getPalette,
  getPreset,
  renderBotAvatarSvg,
} from "./bot-avatars.js";

const BOT_VIEWS = ["workspace", "saygo", "stage", "rooms", "workshop"];
const BOT_VIEW_DURATIONS = {
  workspace: 14000,
  saygo: 14000,
  stage: 15000,
  rooms: 14000,
  workshop: 16000,
};

const BOT_COPY = {
  en: {
    eyebrow: "NEW IN v0.2.0 · VIBEX BOT",
    title: "Autonomous bots<br /><em>that stay with your work</em>",
    copy: "Give each assistant a persistent role, 3D avatar, long-term memory, and its own Agent runtime. Chat across parallel topics, detach SayGo to guide your screen by voice, open Browser/Computer/Phone/Canvas inside Bot Live Stage, or coordinate multi-Bot rooms across machines.",
    docLink: "Vibex Bot guide",
    scenes: {
      workspace: {
        title: "IM-first Bot Space & parallel topics",
        desc: "Switch cleanly between Projects and Bots. Each Bot carries pinned favorites, parallel direct topics (/btw fork, /reset undo), persistent memory with DREAM distillation, routines, and isolated Git worktree custody.",
      },
      saygo: {
        title: "SayGo: voice & vision desktop co-pilot",
        desc: "Detach any Bot into a frameless floating 3D companion with offline speech recognition (SenseVoice Small), animated subtitles, and click-through guidance across Guide, CoOp, and Demonstrate modes.",
      },
      stage: {
        title: "Bot Live Stage: four modalities, zero IDE chrome",
        desc: "Keep conversations clean until visuals are needed. Slide open a resizable companion stage hosting interactive Agent Canvas, Embedded Browser, Computer Use, or Android Phone Control.",
      },
      rooms: {
        title: "Multi-Bot rooms & cross-instance federation",
        desc: "Bring specialist Bots into one shared thread with @bot routing and handoff chains—even orchestrating remote workers and Repo Stewards across paired machines.",
      },
      workshop: {
        title: "3D Avatar Workshop & per-Bot runtimes",
        desc: "Adopt a Bot from 15 procedural 3D silhouettes with custom palettes and drag-to-orbit rotation, then pair each Bot with its own Agent, provider, and model.",
      },
    },
    ws: {
      tabProjects: "Projects",
      tabBots: "Bots",
      pinned: "Pinned",
      groupEng: "Engineering",
      roomsHead: "Rooms",
      roomTitle: "Release v0.2.0",
      roomSub: "3 bots · build-linux",
      statusActive: "Active",
      statusWorking: "Working",
      statusNeedsYou: "1 needs you",
      saygoBtn: "SayGo",
      topicMain: "Main",
      topicBtw: "/btw Stream parser",
      topicRelease: "Release notes",
      m1User: "Audit the Remote v2 frame compression PR and spin up a clean worktree if tests fail.",
      m1Bot: "I reviewed PR #415 with @Milo and confirmed binary relay framing cuts payload size by 58%. One flaky timeout showed up in `relay_ack_window`, so I opened an isolated worktree to patch and verify it.",
      m1Btw: "Forked via /btw · context preserved",
      m2Bot: "All 412 remote tests are green now. Ready to push the patch or open the PR check in Repo Hub?",
      custodyLabel: "Managed worktree · feat/relay-ack-fix · 2 files changed",
      custodyBtn: "Take over",
      composerHint: "Message Mochi, /btw to fork topic, @file or @bot…",
      inspTabs: { activity: "Activity", library: "Library", access: "Access" },
      quickActions: { pause: "Pause", topic: "New topic", soul: "SOUL", export: "Export" },
      needsYouTitle: "Needs you",
      needsYouItem: "PR #415 · Approve CI rerun on linux-arm64",
      needsYouApprove: "Approve",
      needsYouApproved: "Approved",
      needsYouOpenPr: "Open PR",
      followUps: "Follow-ups",
      followUp1: "Verify v0.2.0 checksums after nightly build",
      watches: "Pending watches",
      watch1: "PR #418 · Waiting for macOS universal artifact",
      memoryTitle: "Persistent Memory · DREAM",
      memory1: "Prefers conventional commits with English subjects and narrow verification gates.",
      memory2: "Always keeps Remote v2 relay compatibility backward-safe for v0.1.17 clients.",
      routinesTitle: "Scheduled Routines",
      routine1: "Morning release digest · 09:00 · Main",
      routine2: "PR flake patrol · Every 2h · CI triage",
      accessRuntime: "Independent Runtime",
      accessWorktrees: "Managed Worktrees",
      accessCaps: "Capabilities & Guardrails",
      capBrowser: "Browser & Agent Canvas · Allowed",
      capComputer: "Computer Use & SayGo · Confirm risky actions",
      capSteward: "Repo Steward · Auto-approve forbidden",
      mochiRole: "Release & Systems Companion",
      miloRole: "Deep PR Reviewer & Steward",
      kodaRole: "Architecture Partner",
      miloPreview: "PR #415 diff audit ready",
      kodaPreview: "1 managed session active",
    },
    saygo: {
      windowTitle: "vibex-ai/vibex · Actions — GitHub",
      jobHeader: "Workflow: Release v0.2.0 · Run #892",
      job1: "rust-fmt-clippy (ubuntu-latest)",
      job2: "desktop-build (macos-arm64)",
      job3: "remote-v2-e2e (linux-arm64) · Stalled 14m",
      rerunBtn: "Re-run failed jobs",
      calloutGuide: "Click here to retry only the stalled arm64 shard",
      calloutCoop: "CoOp ready · auto-yields on mouse or keyboard",
      calloutDemo: "Recording step 2/3 · Click 'Re-run failed jobs'",
      sttBadge: "SenseVoice Small · Offline",
      modes: { guide: "Guide", coop: "CoOp", demonstrate: "Demonstrate" },
      modeDesc: {
        guide: "Observes & draws click-through guidance — refuses all desktop input",
        coop: "Background accessibility actions with polite auto-yield & confirm gate",
        demonstrate: "Captures semantic steps & keyframes to save into Bot memory",
      },
      subtitles: {
        guide: [
          { role: "user", text: "Why is the release workflow stuck on Linux?" },
          { role: "bot", text: "The linux-arm64 shard timed out waiting for a runner. I've highlighted the targeted rerun button." },
          { role: "bot", text: "Guide mode stays read-only—click the glowing button whenever you're ready." },
        ],
        coop: [
          { role: "user", text: "Cancel the hung job and rerun only the failed shard." },
          { role: "bot", text: "Spotted Run #892 stalled for 14m. Ready to click 'Re-run failed jobs' in background." },
          { role: "confirm", text: "Confirm action: Re-run failed jobs on vibex-ai/vibex?" },
        ],
        demonstrate: [
          { role: "user", text: "Watch how I triage flaky ARM runners so you can automate it." },
          { role: "bot", text: "Recording semantic keyframes: 1) Filter failed jobs → 2) Inspect runner logs → 3) Re-run shard." },
          { role: "bot", text: "Saved 3 verified steps — ready to commit to Routine memory on confirmation." },
        ],
      },
      phase: { guide: "Guiding", coop: "Listening", demonstrate: "Recording" },
      controls: { mute: "Mute", muted: "Muted", pause: "Pause", scope: "Active window" },
    },
    stage: {
      chatHeader: "Mochi · Release Companion",
      chatNote: "Zero IDE chrome — Live Stage opens on demand",
      u1: "Open the release readiness board and check if any flaky CI runs need attention.",
      b1: "Rendered an interactive v0.2.0 readiness canvas on the Live Stage. You can switch to Browser, Computer, or Android Phone at any time.",
      u2: "Also keep the GitHub Actions tab and virtual Android screen ready for final sign-off.",
      b2: "Attached all four modalities to this Bot's Live Stage—click any tab on the right to inspect or take over.",
      tabs: {
        canvas: "Agent Canvas",
        browser: "Browser",
        computer: "Computer",
        phone: "Phone",
      },
      canvasTitle: "v0.2.0 Release Readiness",
      canvasSub: "Sandboxed HTML Canvas · Live metrics",
      kpi1: "Test pass rate",
      kpi2: "Relay p95 latency",
      kpi3: "Built-in Agents",
      kpi4: "Open blockers",
      canvasChartTitle: "Suite duration by platform",
      browserUrl: "https://github.com/vibex-ai/vibex/actions",
      browserStatus: "Bot driving",
      browserTakeOver: "Take over",
      computerTitle: "Isolated Virtual Desktop · :99",
      computerBadge: "CoOp Guarded",
      computerStop: "Emergency Stop",
      phoneTitle: "Pixel 9 Pro · Virtual Display #2",
      phoneBadge: "Main screen untouched",
      phoneHandoff: "Handoff",
    },
    rooms: {
      title: "Release v0.2.0 War Room",
      membersLabel: "3 Bots · 1 Federated Host",
      replyMentions: "@mentions",
      replyAll: "All Bots",
      userMsg: "@Koda @Milo verify the Remote v2 binary frame diff, then @Clover check build-linux CI.",
      kodaName: "Koda",
      kodaTag: "Architect · Local",
      kodaMsg: "Handshake negotiation (`relay_binary_v1` + `frame_deflate_v1`) degrades cleanly to v0.1.17 JSON frames. Passing diff review to @Milo.",
      miloName: "Milo",
      miloTag: "Repo Steward · Local",
      miloMsg: "Audited 14 changed files across `crates/remote` and `apps/relay-server`. Zero unsafe slices, bounded 512 KiB chunking verified. Handing CI verification to @Clover.",
      cloverName: "Clover",
      cloverTag: "CI Guardian · build-linux",
      cloverMsg: "Remote ledger synced from `build-linux` (aarch64): 412/412 transport & soak tests green in 18.4s. Ready for tag `v0.2.0`.",
      boardTitle: "Room Activity",
      chainTitle: "Handoff Chain",
      fedTitle: "Federated Peers",
      fedLocal: "MacBook Pro · Primary",
      fedRemote: "build-linux · Peer Online",
      checkTitle: "Room Checklist",
      check1: "Protocol negotiation verified",
      check2: "PR #415 deep review signed",
      check3: "Linux & macOS release artifacts",
    },
    workshop: {
      title: "Adopt a new Bot",
      sub: "Drag the 3D avatar to orbit · pick any of 15 procedural silhouettes",
      dragHint: "Drag to rotate 3D",
      silhouettes: "Silhouettes (15 presets)",
      palette: "Luminous Palette",
      moodLabel: "Live Mood",
      moods: {
        active: "Active",
        working: "Working",
        thinking: "Thinking",
        "needs-you": "Needs you",
      },
      runtimeLabel: "Independent Agent Runtime",
      adoptBtn: "Adopt Bot",
      adoptedBtn: "Adopted!",
    },
  },
  zh: {
    eyebrow: "v0.2.0 重磅转正 · VIBEX BOT",
    title: "常驻你的工作流<br /><em>有记忆、有形象的自主 Bot</em>",
    copy: "为每位助手赋予长期人设、3D 立体形象、持久记忆与独立 Agent 运行时。支持并行私聊话题、脱离窗口语音控屏的 SayGo、四合一 Bot Live Stage 实时舞台，以及跨机器联邦多 Bot 群聊协作。",
    docLink: "阅读 Vibex Bot 指南",
    scenes: {
      workspace: {
        title: "IM 优先的 Bot 工作区与并行话题",
        desc: "在「项目」与「Bots」间一键切换。每位 Bot 拥有置顶收藏、并行私聊话题（/btw 上下文分叉、/reset 懒重置）、梦境蒸馏持久记忆、定时例程与隔离 Git worktree 项目托管。",
      },
      saygo: {
        title: "SayGo：悬浮语音与视觉桌面协同",
        desc: "让 Bot 化身为屏幕边缘的无边框 3D 悬浮胶囊，内置 SenseVoice Small 离线语音转写、动画悬浮字幕与点击穿透视觉指引，支持 Guide、CoOp 与 Demonstrate 三种模式。",
      },
      stage: {
        title: "Bot Live Stage：四合一实时舞台",
        desc: "默认保持纯粹对话体验，不混入任何 IDE 边栏；需要可视化操作时，右侧按需滑出可拖拽舞台，统一承载 Agent Canvas、内嵌浏览器、电脑操作与 Android 手机控制。",
      },
      rooms: {
        title: "多 Bot 群聊室与跨实例联邦协作",
        desc: "将多位专长不同的 Bot 拉入共享群聊，按 @bot 点名或全员模式接力推进——还能跨越已配对的远程主机调度 Worker 与 Repo Steward。",
      },
      workshop: {
        title: "3D 头像工坊与独立运行时配置",
        desc: "从 15 套程序化 3D 立体预设与明亮色板中自由领养，支持按住拖拽 3D 视角旋转，并为每位 Bot 单独绑定自己的 Agent、模型供应商与思考深度。",
      },
    },
    ws: {
      tabProjects: "项目",
      tabBots: "Bots",
      pinned: "置顶收藏",
      groupEng: "工程协作",
      roomsHead: "群聊房间",
      roomTitle: "v0.2.0 发布室",
      roomSub: "3 位 Bot · build-linux",
      statusActive: "在线",
      statusWorking: "处理中",
      statusNeedsYou: "1 项待确认",
      saygoBtn: "SayGo",
      topicMain: "主话题",
      topicBtw: "/btw 流式解析排查",
      topicRelease: "发布说明梳理",
      m1User: "帮我审一下 Remote v2 二进制帧压缩的 PR，如果测试有问题就拉独立 worktree 修掉。",
      m1Bot: "已和 @橘子 联审 PR #415，确认二进制中继帧可将载荷体积压缩 58%。`relay_ack_window` 出现一次偶发超时，我已创建隔离 worktree 修复并复跑。",
      m1Btw: "通过 /btw 分叉旁路 · 保留上下文",
      m2Bot: "全部 412 项远端传输测试已全绿。要推送补丁，还是在仓库中心打开 PR 详情？",
      custodyLabel: "托管 Worktree · feat/relay-ack-fix · 2 个文件变更",
      custodyBtn: "收回控制",
      composerHint: "给圆宝发消息，/btw 分叉话题，@文件 或 @bot…",
      inspTabs: { activity: "动态", library: "知识库", access: "设备与权限" },
      quickActions: { pause: "暂停", topic: "新话题", soul: "灵魂档案", export: "导出" },
      needsYouTitle: "待确认事项",
      needsYouItem: "PR #415 · 确认重跑 linux-arm64 CI",
      needsYouApprove: "批准",
      needsYouApproved: "已批准",
      needsYouOpenPr: "打开 PR",
      followUps: "跟进事项",
      followUp1: "夜间构建完成后核验 v0.2.0 校验和",
      watches: "待处理监听",
      watch1: "PR #418 · 等待 macOS 通用包产物就绪",
      memoryTitle: "持久记忆 · DREAM 蒸馏",
      memory1: "偏好英文 conventional commit 格式，提交前运行最小相关验证门禁。",
      memory2: "保持 Remote v2 与 v0.1.17 旧客户端双向兼容与安全降级。",
      routinesTitle: "定时例程",
      routine1: "每日发布早报 · 09:00 · 主话题",
      routine2: "CI 抖动巡检 · 每 2 小时 · CI 分诊",
      accessRuntime: "独立运行配置",
      accessWorktrees: "托管 Worktree",
      accessCaps: "能力与安全护栏",
      capBrowser: "内嵌浏览器与 Agent Canvas · 已允许",
      capComputer: "电脑操作与 SayGo · 高风险动作需确认",
      capSteward: "Repo Steward · 严禁自动批准或合并 PR",
      mochiRole: "发布与系统常驻伙伴",
      miloRole: "深度 PR 评审与仓库大管家",
      kodaRole: "架构与工程拍档",
      miloPreview: "PR #415 Diff 评审已完成",
      kodaPreview: "1 个托管会话进行中",
    },
    saygo: {
      windowTitle: "vibex-ai/vibex · Actions — GitHub",
      jobHeader: "工作流：Release v0.2.0 · 运行 #892",
      job1: "rust-fmt-clippy (ubuntu-latest)",
      job2: "desktop-build (macos-arm64)",
      job3: "remote-v2-e2e (linux-arm64) · 已卡住 14 分钟",
      rerunBtn: "重跑失败任务",
      calloutGuide: "点击此处仅重跑卡住的 arm64 分片",
      calloutCoop: "CoOp 就绪 · 移动鼠标或按键即自动礼让",
      calloutDemo: "正在录制步骤 2/3 · 点击「重跑失败任务」",
      sttBadge: "SenseVoice Small · 本地离线",
      modes: { guide: "引导 Guide", coop: "协同 CoOp", demonstrate: "演示录制" },
      modeDesc: {
        guide: "仅观察屏幕并绘制点击穿透视觉指引，绝不执行桌面输入",
        coop: "优先后台辅助功能无感执行，遇物理输入自动礼让、高风险触发确认",
        demonstrate: "记录你的语义化桌面动作与关键帧，经确认后沉淀为 Bot 记忆",
      },
      subtitles: {
        guide: [
          { role: "user", text: "看看这次 Linux 发布流水线为什么一直卡着？" },
          { role: "bot", text: "linux-arm64 分片等待 runner 超时了，我已在页面上标出定向重跑按钮。" },
          { role: "bot", text: "当前为 Guide 只读引导模式，确认无误后直接点击高亮按钮即可。" },
        ],
        coop: [
          { role: "user", text: "取消卡死的任务，只重跑失败的那个分片。" },
          { role: "bot", text: "检测到运行 #892 已卡住 14 分钟，准备在后台触发「重跑失败任务」。" },
          { role: "confirm", text: "确认执行：在 vibex-ai/vibex 上重跑失败任务？" },
        ],
        demonstrate: [
          { role: "user", text: "看我操作一遍 ARM runner 抖动分诊，回头你来自动巡检。" },
          { role: "bot", text: "正在记录语义关键帧：1) 筛选失败任务 → 2) 检查日志 → 3) 定向重跑分片。" },
          { role: "bot", text: "已捕获 3 个可复现步骤，确认后可写入定时例程记忆。" },
        ],
      },
      phase: { guide: "引导中", coop: "聆听中", demonstrate: "录制中" },
      controls: { mute: "静音", muted: "已静音", pause: "暂停", scope: "当前活动窗口" },
    },
    stage: {
      chatHeader: "圆宝 · 发布常驻伙伴",
      chatNote: "零 IDE 干扰 — Live Stage 按需滑出",
      u1: "打开 v0.2.0 发布就绪看板，顺便检查有没有需要处理的抖动 CI。",
      b1: "已在右侧 Live Stage 渲染交互式发布看板。你随时可以切换到内嵌浏览器、电脑操作或 Android 虚拟屏。",
      u2: "把 GitHub Actions 页面和手机虚拟副屏也挂在舞台上，方便终审。",
      b2: "四合一舞台全部就绪——点击右侧顶部标签即可实时查看或人工接管。",
      tabs: {
        canvas: "Agent Canvas",
        browser: "浏览器",
        computer: "电脑操作",
        phone: "手机控制",
      },
      canvasTitle: "v0.2.0 发布就绪度",
      canvasSub: "沙盒 HTML 画布 · 实时指标",
      kpi1: "测试通过率",
      kpi2: "Relay P95 延迟",
      kpi3: "内置 Agent",
      kpi4: "阻塞项",
      canvasChartTitle: "各平台测试套件耗时",
      browserUrl: "https://github.com/vibex-ai/vibex/actions",
      browserStatus: "Bot 驱动中",
      browserTakeOver: "人工接管",
      computerTitle: "独立虚拟桌面 · :99",
      computerBadge: "安全护栏已启用",
      computerStop: "紧急停止",
      phoneTitle: "Pixel 9 Pro · 虚拟副屏 #2",
      phoneBadge: "不打扰主屏",
      phoneHandoff: "主屏接力",
    },
    rooms: {
      title: "v0.2.0 发布作战室",
      membersLabel: "3 位 Bot · 1 台联邦远端主机",
      replyMentions: "@点名回复",
      replyAll: "全员协同",
      userMsg: "@方方 @橘子 核对一下 Remote v2 二进制帧改动，然后 @四叶 看下 build-linux 的 CI。",
      kodaName: "方方",
      kodaTag: "架构师 · 本机",
      kodaMsg: "握手协商（`relay_binary_v1` + `frame_deflate_v1`）对 v0.1.17 客户端可安全回退 JSON 帧。接力给 @橘子 复核 Diff。",
      miloName: "橘子",
      miloTag: "仓库大管家 · 本机",
      miloMsg: "已完成 `crates/remote` 与 `apps/relay-server` 共 14 个文件的深度评审，512 KiB 分片边界无回归。交给 @四叶 确认构建。",
      cloverName: "四叶",
      cloverTag: "构建守护 · build-linux",
      cloverMsg: "远端主机 `build-linux`（aarch64）账本已同步：412/412 项传输与压测 18.4s 全绿，可以打 `v0.2.0` 标签。",
      boardTitle: "房间活动看板",
      chainTitle: "接力链路",
      fedTitle: "跨实例联邦节点",
      fedLocal: "MacBook Pro · 主实例",
      fedRemote: "build-linux · 远端在线",
      checkTitle: "房间清单",
      check1: "协议协商与回退验证",
      check2: "PR #415 深度评审签核",
      check3: "Linux & macOS 发布产物",
    },
    workshop: {
      title: "领养你的专属 Bot",
      sub: "按住拖拽 3D 旋转视角 · 15 套程序化立体预设随心切换",
      dragHint: "拖拽 3D 旋转",
      silhouettes: "立体造型（15 套内置预设）",
      palette: "流光色板",
      moodLabel: "实时状态表情",
      moods: {
        active: "在线",
        working: "处理中",
        thinking: "思考中",
        "needs-you": "待确认",
      },
      runtimeLabel: "独立 Agent 与模型",
      adoptBtn: "立即领养 Bot",
      adoptedBtn: "已领养就绪！",
    },
  },
};

const PALETTE_ORDER = [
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

const WORKSHOP_RUNTIMES = [
  { id: "claude", label: "Claude Code · claude-sonnet-4.5" },
  { id: "codex", label: "Codex · gpt-6-astra" },
  { id: "antigravity", label: "Antigravity · gemini-3-pro" },
  { id: "opencode", label: "OpenCode · Local Gateway" },
];

export function botSectionMarkup(docsUrlFn) {
  return `
    <section class="bot-section" id="bot">
      <div class="bot-glow" aria-hidden="true"></div>
      <div class="section-shell bot-shell">
        <div class="bot-head reveal">
          <div class="bot-eyebrow"><span class="live-dot" aria-hidden="true"></span><span data-bot-i18n="eyebrow">NEW IN v0.2.0 · VIBEX BOT</span></div>
          <h2 data-bot-html="title">Autonomous bots<br /><em>that stay with your work</em></h2>
          <p data-bot-i18n="copy">Give each assistant a persistent role, 3D avatar, long-term memory, and its own Agent runtime. Chat across parallel topics, detach SayGo to guide your screen by voice, open Browser/Computer/Phone/Canvas inside Bot Live Stage, or coordinate multi-Bot rooms across machines.</p>
        </div>

        <div class="bot-layout reveal" data-bot-showcase>
          <div class="bot-scenes" role="tablist" aria-label="Vibex Bot showcase" data-bot-tablist>
            <span class="bot-scenes-thumb" data-bot-thumb aria-hidden="true"><span class="bot-scenes-progress" data-bot-progress></span></span>
            ${BOT_VIEWS.map(
              (view, idx) => `
              <button class="bot-scene${idx === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" data-bot-view="${view}">
                <span class="bot-scene-title" data-bot-scene-title="${view}"></span>
                <span class="bot-scene-desc"><span data-bot-scene-desc="${view}"></span></span>
              </button>
            `,
            ).join("")}
            <div class="bot-doc">
              <a class="inline-doc-link" href="${docsUrlFn("vibex-bot")}" data-docs-page="vibex-bot" target="_blank" rel="noreferrer" data-bot-doc><span data-bot-i18n="docLink">Vibex Bot guide</span> <i data-lucide="arrow-up-right"></i></a>
            </div>
          </div>

          <div class="bot-stage-col">
            <div class="bot-stage-viewport" data-bot-viewport>
              <div class="bot-stage-canvas" data-bot-canvas>
                <div class="bot-window" data-bot-window>
                  <div class="bot-panel is-active" data-bot-panel="workspace"></div>
                  <div class="bot-panel" data-bot-panel="saygo" hidden></div>
                  <div class="bot-panel" data-bot-panel="stage" hidden></div>
                  <div class="bot-panel" data-bot-panel="rooms" hidden></div>
                  <div class="bot-panel" data-bot-panel="workshop" hidden></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initBotShowcase({ getLanguage, renderIcons, prefersReducedMotion }) {
  const root = document.querySelector("[data-bot-showcase]");
  if (!root) return { syncLanguage() {} };

  const viewport = root.querySelector("[data-bot-viewport]");
  const canvas = root.querySelector("[data-bot-canvas]");
  const tablist = root.querySelector("[data-bot-tablist]");
  const viewButtons = [...root.querySelectorAll("[data-bot-view]")];
  const panels = new Map(
    [...root.querySelectorAll("[data-bot-panel]")].map((p) => [p.dataset.botPanel, p]),
  );

  const BOT_CANVAS_W = 920;
  const BOT_CANVAS_H = 620;

  const state = {
    view: "workspace",
    // Workspace scene state
    wsBot: "mochi",
    wsTopic: "main",
    wsInspectorTab: "activity",
    wsNeedsApproved: false,
    // SayGo scene state
    saygoMode: "coop",
    saygoMuted: false,
    // Live Stage scene state
    stageModality: "canvas",
    // Rooms scene state
    roomReplyMode: "mentions",
    // Workshop scene state
    workshopPreset: "preset-orb",
    workshopColor: "coral",
    workshopMood: "active",
    workshopRuntime: "claude",
    workshopAdopted: false,
    orbitX: -8,
    orbitY: 12,
    // Auto-rotation state
    paused: false,
    elapsed: 0,
    duration: BOT_VIEW_DURATIONS.workspace,
    lastTick: performance.now(),
  };

  const t = () => BOT_COPY[getLanguage()] ?? BOT_COPY.en;

  function resizeStage() {
    if (!viewport || !canvas) return;
    const width = viewport.clientWidth || BOT_CANVAS_W;
    const scale = width / BOT_CANVAS_W;
    canvas.style.setProperty("--bot-scale", String(scale));
    viewport.style.height = `${Math.ceil(BOT_CANVAS_H * scale)}px`;
  }

  resizeStage();
  if (typeof ResizeObserver === "function" && viewport) {
    new ResizeObserver(resizeStage).observe(viewport);
  }

  function renderWorkspacePanel() {
    const panel = panels.get("workspace");
    if (!panel) return;
    const c = t().ws;
    const isZh = getLanguage() === "zh";

    const bots = [
      {
        id: "mochi",
        name: isZh ? "圆宝" : "Mochi",
        preset: "preset-orb",
        color: "coral",
        mood: state.wsNeedsApproved ? "active" : "needs-you",
        role: c.mochiRole,
        sub: state.wsNeedsApproved ? c.statusActive : c.statusNeedsYou,
        tone: state.wsNeedsApproved ? "ok" : "warn",
        time: isZh ? "刚刚" : "now",
      },
      {
        id: "milo",
        name: isZh ? "橘子" : "Milo",
        preset: "preset-kitty",
        color: "amber",
        mood: "active",
        role: c.miloRole,
        sub: c.miloPreview,
        tone: "muted",
        time: isZh ? "4分钟" : "4m",
      },
      {
        id: "koda",
        name: isZh ? "方方" : "Koda",
        preset: "preset-cube",
        color: "slate",
        mood: "working",
        role: c.kodaRole,
        sub: c.kodaPreview,
        tone: "accent",
        time: isZh ? "12分钟" : "12m",
      },
    ];

    const activeBot = bots.find((b) => b.id === state.wsBot) ?? bots[0];
    const activePal = getPalette(activeBot.color);

    let inspectorBody = "";
    if (state.wsInspectorTab === "activity") {
      inspectorBody = `
        <div class="bs-card ${state.wsNeedsApproved ? "is-resolved" : "is-warn"}">
          <div class="bs-card-head"><i data-lucide="bell"></i><span>${c.needsYouTitle}</span><b>${state.wsNeedsApproved ? "0" : "1"}</b></div>
          <p class="bs-card-text">${c.needsYouItem}</p>
          <div class="bs-card-actions">
            <button class="bs-mini-btn ${state.wsNeedsApproved ? "is-done" : "is-primary"}" type="button" data-bs-approve>
              <i data-lucide="check"></i><span>${state.wsNeedsApproved ? c.needsYouApproved : c.needsYouApprove}</span>
            </button>
            <button class="bs-mini-btn" type="button"><i data-lucide="external-link"></i><span>${c.needsYouOpenPr}</span></button>
          </div>
        </div>
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="list-checks"></i><span>${c.followUps}</span><b>1</b></div>
          <div class="bs-item-row"><span class="bs-dot is-green"></span><span>${c.followUp1}</span></div>
        </div>
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="eye"></i><span>${c.watches}</span><b>1</b></div>
          <div class="bs-item-row"><span class="bs-dot is-blue"></span><span>${c.watch1}</span></div>
        </div>
      `;
    } else if (state.wsInspectorTab === "library") {
      inspectorBody = `
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="sparkles"></i><span>${c.memoryTitle}</span></div>
          <div class="bs-mem-pill">${c.memory1}</div>
          <div class="bs-mem-pill">${c.memory2}</div>
        </div>
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="calendar-clock"></i><span>${c.routinesTitle}</span><b>2</b></div>
          <div class="bs-item-row"><i data-lucide="clock"></i><span>${c.routine1}</span></div>
          <div class="bs-item-row"><i data-lucide="refresh-cw"></i><span>${c.routine2}</span></div>
        </div>
      `;
    } else {
      inspectorBody = `
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="cpu"></i><span>${c.accessRuntime}</span></div>
          <div class="bs-runtime-chip"><i data-lucide="sparkles"></i><span>Claude Code · claude-sonnet-4.5</span></div>
        </div>
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="git-branch"></i><span>${c.accessWorktrees}</span><b>1</b></div>
          <div class="bs-item-row"><span class="bs-dot is-green"></span><code>feat/relay-ack-fix</code></div>
        </div>
        <div class="bs-card">
          <div class="bs-card-head"><i data-lucide="shield-check"></i><span>${c.accessCaps}</span></div>
          <div class="bs-item-row"><i data-lucide="globe"></i><span>${c.capBrowser}</span></div>
          <div class="bs-item-row"><i data-lucide="monitor"></i><span>${c.capComputer}</span></div>
          <div class="bs-item-row"><i data-lucide="lock-keyhole"></i><span>${c.capSteward}</span></div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="bs-shell">
        <aside class="bs-sidebar">
          <div class="bs-mode-tabs">
            <span>${c.tabProjects}</span>
            <span class="is-active">${c.tabBots}<b>1</b></span>
          </div>
          <div class="bs-fav-label">${c.pinned}</div>
          <div class="bs-fav-row">
            ${bots
              .map(
                (b) => `
              <button class="bs-fav-tile${b.id === activeBot.id ? " is-selected" : ""}" type="button" data-bs-bot="${b.id}">
                <span class="bs-fav-av">${renderBotAvatarSvg(b.preset, { color: b.color, size: 42, mood: b.mood })}</span>
                <span>${b.name}</span>
              </button>
            `,
              )
              .join("")}
          </div>
          <div class="bs-group-head"><i data-lucide="chevron-down"></i><span>${c.groupEng}</span><b>3</b></div>
          <div class="bs-bot-list">
            ${bots
              .map(
                (b) => `
              <div class="bs-bot-block">
                <button class="bs-bot-row${b.id === activeBot.id ? " is-selected" : ""}" type="button" data-bs-bot="${b.id}">
                  <span class="bs-row-av">${renderBotAvatarSvg(b.preset, { color: b.color, size: 32, mood: b.mood, shadow: false })}</span>
                  <span class="bs-row-col">
                    <span class="bs-row-top"><strong>${b.name}</strong><small>${b.time}</small></span>
                    <span class="bs-row-sub is-${b.tone}">${b.sub}</span>
                  </span>
                </button>
                ${
                  b.id === activeBot.id
                    ? `
                  <div class="bs-topics">
                    <button class="bs-topic${state.wsTopic === "main" ? " is-active" : ""}" type="button" data-bs-topic="main"><i data-lucide="message-circle"></i><span>${c.topicMain}</span></button>
                    <button class="bs-topic${state.wsTopic === "btw" ? " is-active" : ""}" type="button" data-bs-topic="btw"><i data-lucide="git-branch"></i><span>${c.topicBtw}</span></button>
                    <button class="bs-topic${state.wsTopic === "release" ? " is-active" : ""}" type="button" data-bs-topic="release"><i data-lucide="file-text"></i><span>${c.topicRelease}</span></button>
                  </div>
                `
                    : ""
                }
              </div>
            `,
              )
              .join("")}
          </div>
          <div class="bs-group-head"><i data-lucide="users"></i><span>${c.roomsHead}</span><b>1</b></div>
          <button class="bs-room-mini" type="button" data-bs-jump="rooms">
            <span class="bs-room-stack">
              ${renderBotAvatarSvg("preset-kitty", { color: "amber", size: 22, shadow: false })}
              ${renderBotAvatarSvg("preset-cube", { color: "slate", size: 22, shadow: false })}
            </span>
            <span class="bs-row-col"><strong>${c.roomTitle}</strong><small>${c.roomSub}</small></span>
          </button>
        </aside>

        <div class="bs-chat">
          <header class="bs-chat-head">
            <div class="bs-chat-who">
              <span class="bs-chat-av">${renderBotAvatarSvg(activeBot.preset, { color: activeBot.color, size: 38, mood: activeBot.mood, shadow: false })}</span>
              <div>
                <div class="bs-chat-name">
                  <strong>${activeBot.name}</strong>
                  <span class="bs-status-pill is-${activeBot.tone}"><i></i>${activeBot.tone === "warn" ? c.statusNeedsYou : activeBot.tone === "accent" ? c.statusWorking : c.statusActive}</span>
                </div>
                <small>${activeBot.role}</small>
              </div>
            </div>
            <div class="bs-chat-tools">
              <button class="bs-saygo-launch" type="button" data-bs-jump="saygo"><i data-lucide="radio"></i><span>${c.saygoBtn}</span></button>
              <button class="bs-icon-pill" type="button" data-bs-jump="stage" aria-label="Live Stage"><i data-lucide="panel-right"></i></button>
            </div>
          </header>

          <div class="bs-messages">
            <div class="bs-bubble is-user">${c.m1User}</div>
            <div class="bs-msg-bot">
              <span class="bs-msg-av">${renderBotAvatarSvg(activeBot.preset, { color: activeBot.color, size: 28, shadow: false })}</span>
              <div class="bs-msg-stack">
                <div class="bs-bubble is-bot">${c.m1Bot.replace(/@(Milo|橘子)/g, `<span class="bs-token is-bot">@$1</span>`).replace(/`([^`]+)`/g, `<code>$1</code>`)}</div>
                <div class="bs-btw-chip"><i data-lucide="git-branch"></i><span>${c.m1Btw}</span></div>
                <div class="bs-bubble is-bot">${c.m2Bot}</div>
              </div>
            </div>
          </div>

          <div class="bs-composer-area">
            <div class="bs-custody-bar">
              <span class="bs-custody-left"><i data-lucide="git-branch"></i><span>${c.custodyLabel}</span></span>
              <button class="bs-custody-btn" type="button">${c.custodyBtn}</button>
            </div>
            <div class="bs-composer">
              <span class="bs-composer-plus"><i data-lucide="plus"></i></span>
              <span class="bs-composer-hint">${c.composerHint}</span>
              <span class="bs-composer-mic"><i data-lucide="mic"></i></span>
              <span class="bs-composer-send" style="background:${activePal.accent}"><i data-lucide="arrow-up"></i></span>
            </div>
          </div>
        </div>

        <aside class="bs-inspector">
          <div class="bs-insp-hero">
            <div class="bs-insp-av">${renderBotAvatarSvg(activeBot.preset, { color: activeBot.color, size: 70, mood: activeBot.mood })}</div>
            <strong>${activeBot.name}</strong>
            <small>${activeBot.role}</small>
            <div class="bs-quick-grid">
              <span><i data-lucide="pause"></i><small>${c.quickActions.pause}</small></span>
              <span><i data-lucide="plus"></i><small>${c.quickActions.topic}</small></span>
              <span><i data-lucide="sparkles"></i><small>${c.quickActions.soul}</small></span>
              <span><i data-lucide="share"></i><small>${c.quickActions.export}</small></span>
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
          <div class="bs-insp-body">${inspectorBody}</div>
        </aside>
      </div>
    `;
  }

  function renderSaygoPanel() {
    const panel = panels.get("saygo");
    if (!panel) return;
    const c = t().saygo;
    const isZh = getLanguage() === "zh";
    const mode = state.saygoMode;
    const mood = state.saygoMuted ? "paused" : mode === "coop" ? "listening" : mode === "demonstrate" ? "working" : "active";
    const callout = mode === "guide" ? c.calloutGuide : mode === "coop" ? c.calloutCoop : c.calloutDemo;
    const subs = c.subtitles[mode] ?? c.subtitles.coop;

    panel.innerHTML = `
      <div class="sg-stage">
        <div class="sg-backdrop-win">
          <div class="sg-win-bar">
            <span class="sg-win-dots"><i></i><i></i><i></i></span>
            <span class="sg-win-url"><i data-lucide="globe"></i>${c.windowTitle}</span>
            <span class="sg-scope-pill"><i data-lucide="scan-line"></i>${c.controls.scope}</span>
          </div>
          <div class="sg-win-body">
            <div class="sg-wf-head">
              <strong>${c.jobHeader}</strong>
              <button class="sg-rerun-target is-mode-${mode}" type="button">
                <i data-lucide="rotate-cw"></i><span>${c.rerunBtn}</span>
                <span class="sg-target-ring" aria-hidden="true"></span>
              </button>
            </div>
            <div class="sg-callout is-mode-${mode}">
              <i data-lucide="${mode === "guide" ? "crosshair" : mode === "demonstrate" ? "radio" : "shield-check"}"></i>
              <span>${callout}</span>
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

        <div class="sg-floating-companion">
          <div class="sg-mascot-wrap">
            ${renderBotAvatarSvg("preset-orb", { color: "coral", size: 84, mood })}
          </div>
          <div class="sg-nameplate">
            <strong>${isZh ? "圆宝" : "Mochi"}</strong>
            <span class="sg-eq${state.saygoMuted ? " is-muted" : ""}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
            <span class="sg-phase">${state.saygoMuted ? c.controls.muted : c.phase[mode]}</span>
          </div>
          <div class="sg-stt-chip"><i data-lucide="mic"></i><span>${c.sttBadge}</span></div>

          <div class="sg-subtitles">
            ${subs
              .map(
                (line) => `
              <div class="sg-sub-line is-${line.role}">
                <span class="sg-sub-who">${line.role === "user" ? (isZh ? "你" : "You") : line.role === "confirm" ? (isZh ? "确认" : "Gate") : isZh ? "圆宝" : "Mochi"}</span>
                <span>${line.text}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>

        <div class="sg-control-bar">
          <div class="sg-mode-seg">
            ${["guide", "coop", "demonstrate"]
              .map(
                (m) => `
              <button class="${mode === m ? "is-active" : ""}" type="button" data-sg-mode="${m}">${c.modes[m]}</button>
            `,
              )
              .join("")}
          </div>
          <span class="sg-mode-hint">${c.modeDesc[mode]}</span>
          <button class="sg-mute-btn${state.saygoMuted ? " is-muted" : ""}" type="button" data-sg-mute>
            <i data-lucide="${state.saygoMuted ? "eye-off" : "mic"}"></i>
            <span>${state.saygoMuted ? c.controls.muted : c.controls.mute}</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderStagePanel() {
    const panel = panels.get("stage");
    if (!panel) return;
    const c = t().stage;
    const mod = state.stageModality;

    let stageRightBody = "";
    if (mod === "canvas") {
      stageRightBody = `
        <div class="ls-canvas">
          <div class="ls-canvas-head">
            <div><strong>${c.canvasTitle}</strong><small>${c.canvasSub}</small></div>
            <span class="ls-live-pill"><i></i>HTML Canvas</span>
          </div>
          <div class="ls-kpi-grid">
            <div class="ls-kpi"><small>${c.kpi1}</small><strong class="is-green">99.6%</strong></div>
            <div class="ls-kpi"><small>${c.kpi2}</small><strong>18 ms</strong></div>
            <div class="ls-kpi"><small>${c.kpi3}</small><strong>59</strong></div>
            <div class="ls-kpi"><small>${c.kpi4}</small><strong class="is-green">0</strong></div>
          </div>
          <div class="ls-chart-card">
            <div class="ls-chart-title">${c.canvasChartTitle}</div>
            <div class="ls-bar-row"><span>Linux x86_64</span><div><i style="width:48%"></i></div><b>18.4s</b></div>
            <div class="ls-bar-row"><span>macOS ARM64</span><div><i style="width:62%"></i></div><b>24.1s</b></div>
            <div class="ls-bar-row"><span>Windows x64</span><div><i style="width:74%"></i></div><b>28.9s</b></div>
            <div class="ls-bar-row"><span>Mobile iOS/Android</span><div><i style="width:41%"></i></div><b>15.6s</b></div>
          </div>
        </div>
      `;
    } else if (mod === "browser") {
      stageRightBody = `
        <div class="ls-browser">
          <div class="ls-urlbar">
            <i data-lucide="globe"></i>
            <span>${c.browserUrl}</span>
            <span class="ls-pill is-green">${c.browserStatus}</span>
            <button class="ls-action-btn" type="button">${c.browserTakeOver}</button>
          </div>
          <div class="ls-browser-page">
            <div class="ls-br-row is-head"><span>Workflow</span><span>Branch</span><span>Status</span></div>
            <div class="ls-br-row"><strong>Release v0.2.0</strong><code>main</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-row"><strong>Remote v2 E2E</strong><code>feat/relay-binary</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-row"><strong>Bot SayGo Smoke</strong><code>main</code><span class="ls-tag is-green">Passed</span></div>
            <div class="ls-br-cursor"><i data-lucide="crosshair"></i><span>CDP selector: [data-testid="approve-release"]</span></div>
          </div>
        </div>
      `;
    } else if (mod === "computer") {
      stageRightBody = `
        <div class="ls-computer">
          <div class="ls-comp-bar">
            <span><i data-lucide="monitor"></i>${c.computerTitle}</span>
            <span class="ls-pill is-warn">${c.computerBadge}</span>
            <button class="ls-stop-btn" type="button"><i data-lucide="square"></i>${c.computerStop}</button>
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
            <span class="ls-pill is-green">${c.phoneBadge}</span>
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
      <div class="ls-shell">
        <div class="ls-chat-pane">
          <header class="ls-chat-head">
            ${renderBotAvatarSvg("preset-orb", { color: "coral", size: 32, mood: "working", shadow: false })}
            <div><strong>${c.chatHeader}</strong><small>${c.chatNote}</small></div>
          </header>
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
          </header>
          <div class="ls-stage-body">${stageRightBody}</div>
        </div>
      </div>
    `;
  }

  function renderRoomsPanel() {
    const panel = panels.get("rooms");
    if (!panel) return;
    const c = t().rooms;

    const formatRoomMsg = (str) =>
      str
        .replace(/@(Koda|Milo|Clover|方方|橘子|四叶)/g, `<span class="bs-token is-bot">@$1</span>`)
        .replace(/`([^`]+)`/g, `<code>$1</code>`);

    panel.innerHTML = `
      <div class="rm-shell">
        <div class="rm-main">
          <header class="rm-head">
            <div class="rm-head-left">
              <div class="rm-avatars">
                ${renderBotAvatarSvg("preset-cube", { color: "slate", size: 30, shadow: false })}
                ${renderBotAvatarSvg("preset-kitty", { color: "amber", size: 30, shadow: false })}
                ${renderBotAvatarSvg("preset-clover", { color: "emerald", size: 30, shadow: false })}
              </div>
              <div><strong>${c.title}</strong><small>${c.membersLabel}</small></div>
            </div>
            <div class="rm-policy">
              <button class="${state.roomReplyMode === "mentions" ? "is-active" : ""}" type="button" data-rm-policy="mentions">${c.replyMentions}</button>
              <button class="${state.roomReplyMode === "all" ? "is-active" : ""}" type="button" data-rm-policy="all">${c.replyAll}</button>
            </div>
          </header>

          <div class="rm-thread">
            <div class="bs-bubble is-user">${formatRoomMsg(c.userMsg)}</div>

            <div class="rm-msg">
              <span class="rm-msg-av">${renderBotAvatarSvg("preset-cube", { color: "slate", size: 34, shadow: false })}</span>
              <div class="rm-msg-col">
                <div class="rm-msg-meta"><strong>${c.kodaName}</strong><span>${c.kodaTag}</span></div>
                <div class="bs-bubble is-bot">${formatRoomMsg(c.kodaMsg)}</div>
              </div>
            </div>

            <div class="rm-msg">
              <span class="rm-msg-av">${renderBotAvatarSvg("preset-kitty", { color: "amber", size: 34, shadow: false })}</span>
              <div class="rm-msg-col">
                <div class="rm-msg-meta"><strong>${c.miloName}</strong><span>${c.miloTag}</span></div>
                <div class="bs-bubble is-bot">${formatRoomMsg(c.miloMsg)}</div>
              </div>
            </div>

            <div class="rm-msg is-federated">
              <span class="rm-msg-av">${renderBotAvatarSvg("preset-clover", { color: "emerald", size: 34, mood: "working", shadow: false })}</span>
              <div class="rm-msg-col">
                <div class="rm-msg-meta"><strong>${c.cloverName}</strong><span class="rm-fed-badge"><i data-lucide="server"></i>${c.cloverTag}</span></div>
                <div class="bs-bubble is-bot">${formatRoomMsg(c.cloverMsg)}</div>
              </div>
            </div>
          </div>
        </div>

        <aside class="rm-board">
          <div class="rm-board-title">${c.boardTitle}</div>
          <div class="bs-card">
            <div class="bs-card-head"><i data-lucide="route"></i><span>${c.chainTitle}</span></div>
            <div class="rm-chain">
              <span>${c.kodaName}</span><i data-lucide="arrow-right"></i>
              <span>${c.miloName}</span><i data-lucide="arrow-right"></i>
              <span class="is-green">${c.cloverName}</span>
            </div>
          </div>
          <div class="bs-card">
            <div class="bs-card-head"><i data-lucide="network"></i><span>${c.fedTitle}</span></div>
            <div class="bs-item-row"><span class="bs-dot is-green"></span><span>${c.fedLocal}</span></div>
            <div class="bs-item-row"><span class="bs-dot is-blue"></span><span>${c.fedRemote}</span></div>
          </div>
          <div class="bs-card">
            <div class="bs-card-head"><i data-lucide="list-checks"></i><span>${c.checkTitle}</span><b>3/3</b></div>
            <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.check1}</span></div>
            <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.check2}</span></div>
            <div class="bs-item-row"><i data-lucide="circle-check"></i><span>${c.check3}</span></div>
          </div>
        </aside>
      </div>
    `;
  }

  function renderWorkshopPanel() {
    const panel = panels.get("workshop");
    if (!panel) return;
    const c = t().workshop;
    const isZh = getLanguage() === "zh";
    const preset = getPreset(state.workshopPreset);
    const pal = getPalette(state.workshopColor);

    panel.innerHTML = `
      <div class="wk-shell">
        <div class="wk-preview">
          <div class="wk-preview-top">
            <span class="wk-drag-pill"><i data-lucide="rotate-cw"></i>${c.dragHint}</span>
            <div class="wk-mood-pills">
              ${["active", "working", "thinking", "needs-you"]
                .map(
                  (m) => `
                <button class="${state.workshopMood === m ? "is-active" : ""}" type="button" data-wk-mood="${m}">${c.moods[m]}</button>
              `,
                )
                .join("")}
            </div>
          </div>

          <div class="wk-stage-orb" data-wk-orbit style="--wk-ring:${pal.ring}">
            <div class="wk-avatar-3d" data-wk-3d style="transform: perspective(640px) rotateX(${state.orbitX}deg) rotateY(${state.orbitY}deg)">
              ${renderBotAvatarSvg(preset.id, { color: state.workshopColor, size: 174, mood: state.workshopMood })}
            </div>
          </div>

          <div class="wk-meta">
            <div class="wk-name-row">
              <strong>${isZh ? preset.sampleZh : preset.sampleEn}</strong>
              <span class="wk-preset-tag">${isZh ? preset.nameZh : preset.nameEn}</span>
            </div>
            <p class="wk-trait">${isZh ? preset.traitZh : preset.traitEn}</p>
            <p class="wk-bio">${isZh ? preset.bioZh : preset.bioEn}</p>
          </div>
        </div>

        <div class="wk-controls">
          <div class="wk-head">
            <strong>${c.title}</strong>
            <small>${c.sub}</small>
          </div>

          <div class="wk-section">
            <div class="wk-label">${c.silhouettes}</div>
            <div class="wk-preset-grid">
              ${BOT_PRESETS.map(
                (p) => `
                <button class="wk-preset-btn${p.id === preset.id ? " is-selected" : ""}" type="button" data-wk-preset="${p.id}" title="${isZh ? p.nameZh : p.nameEn}">
                  ${renderBotAvatarSvg(p.id, { color: p.defaultColor, size: 36, shadow: false })}
                  <span>${isZh ? p.nameZh : p.nameEn}</span>
                </button>
              `,
              ).join("")}
            </div>
          </div>

          <div class="wk-section">
            <div class="wk-label">${c.palette}</div>
            <div class="wk-swatches">
              ${PALETTE_ORDER.map((cid) => {
                const p = BOT_PALETTES[cid];
                return `<button class="wk-swatch${cid === state.workshopColor ? " is-selected" : ""}" type="button" data-wk-color="${cid}" title="${isZh ? p.labelZh : p.labelEn}" style="background:linear-gradient(135deg, ${p.from}, ${p.to})"></button>`;
              }).join("")}
            </div>
          </div>

          <div class="wk-section">
            <div class="wk-label">${c.runtimeLabel}</div>
            <div class="wk-runtime-row">
              ${WORKSHOP_RUNTIMES.map(
                (rt) => `
                <button class="wk-rt-pill${rt.id === state.workshopRuntime ? " is-selected" : ""}" type="button" data-wk-runtime="${rt.id}">${rt.label}</button>
              `,
              ).join("")}
            </div>
          </div>

          <div class="wk-foot">
            <button class="wk-adopt-btn${state.workshopAdopted ? " is-adopted" : ""}" type="button" data-wk-adopt>
              <i data-lucide="${state.workshopAdopted ? "circle-check" : "sparkles"}"></i>
              <span>${state.workshopAdopted ? c.adoptedBtn : c.adoptBtn}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderActivePanel() {
    if (state.view === "workspace") renderWorkspacePanel();
    else if (state.view === "saygo") renderSaygoPanel();
    else if (state.view === "stage") renderStagePanel();
    else if (state.view === "rooms") renderRoomsPanel();
    else if (state.view === "workshop") renderWorkshopPanel();
    renderIcons();
  }

  function renderAllPanels() {
    renderWorkspacePanel();
    renderSaygoPanel();
    renderStagePanel();
    renderRoomsPanel();
    renderWorkshopPanel();
    renderIcons();
  }

  function syncThumb() {
    const thumb = tablist?.querySelector("[data-bot-thumb]");
    const active = tablist?.querySelector("[data-bot-view].is-active");
    if (!thumb || !active) return;
    thumb.style.height = `${active.offsetHeight}px`;
    thumb.style.transform = `translateY(${active.offsetTop}px)`;
    thumb.style.opacity = "1";
  }

  function resetProgress() {
    state.duration = BOT_VIEW_DURATIONS[state.view] ?? 14000;
    state.elapsed = 0;
    state.lastTick = performance.now();
  }

  function setView(viewKey) {
    const view = BOT_VIEWS.includes(viewKey) ? viewKey : "workspace";
    state.view = view;
    viewButtons.forEach((btn) => {
      const active = btn.dataset.botView === view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    panels.forEach((panel, key) => {
      const active = key === view;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    renderActivePanel();
    syncThumb();
    window.setTimeout(syncThumb, 260);
    resetProgress();
  }

  function syncLanguage() {
    const c = t();
    const section = document.querySelector("#bot");
    if (!section) return;
    section.querySelectorAll("[data-bot-i18n]").forEach((el) => {
      const val = c[el.dataset.botI18n];
      if (typeof val === "string") el.textContent = val;
    });
    section.querySelectorAll("[data-bot-html]").forEach((el) => {
      const val = c[el.dataset.botHtml];
      if (typeof val === "string") el.innerHTML = val;
    });
    BOT_VIEWS.forEach((v) => {
      const titleEl = section.querySelector(`[data-bot-scene-title="${v}"]`);
      const descEl = section.querySelector(`[data-bot-scene-desc="${v}"]`);
      if (titleEl) titleEl.textContent = c.scenes[v].title;
      if (descEl) descEl.textContent = c.scenes[v].desc;
    });
    renderAllPanels();
    syncThumb();
    window.setTimeout(syncThumb, 260);
  }

  // Click delegation for all interactive controls inside the Bot showcase
  root.addEventListener("click", (event) => {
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
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const bsTopic = event.target.closest("[data-bs-topic]");
    if (bsTopic) {
      state.wsTopic = bsTopic.dataset.bsTopic;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    const bsInsp = event.target.closest("[data-bs-insp]");
    if (bsInsp) {
      state.wsInspectorTab = bsInsp.dataset.bsInsp;
      renderWorkspacePanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-bs-approve]")) {
      state.wsNeedsApproved = !state.wsNeedsApproved;
      renderWorkspacePanel();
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
    const lsMod = event.target.closest("[data-ls-mod]");
    if (lsMod) {
      state.stageModality = lsMod.dataset.lsMod;
      renderStagePanel();
      renderIcons();
      return;
    }
    const rmPolicy = event.target.closest("[data-rm-policy]");
    if (rmPolicy) {
      state.roomReplyMode = rmPolicy.dataset.rmPolicy;
      renderRoomsPanel();
      renderIcons();
      return;
    }
    const wkPreset = event.target.closest("[data-wk-preset]");
    if (wkPreset) {
      const p = getPreset(wkPreset.dataset.wkPreset);
      state.workshopPreset = p.id;
      state.workshopColor = p.defaultColor;
      state.workshopAdopted = false;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    const wkColor = event.target.closest("[data-wk-color]");
    if (wkColor) {
      state.workshopColor = wkColor.dataset.wkColor;
      state.workshopAdopted = false;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    const wkMood = event.target.closest("[data-wk-mood]");
    if (wkMood) {
      state.workshopMood = wkMood.dataset.wkMood;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    const wkRt = event.target.closest("[data-wk-runtime]");
    if (wkRt) {
      state.workshopRuntime = wkRt.dataset.wkRuntime;
      renderWorkshopPanel();
      renderIcons();
      return;
    }
    if (event.target.closest("[data-wk-adopt]")) {
      state.workshopAdopted = true;
      state.workshopMood = "working";
      renderWorkshopPanel();
      renderIcons();
      return;
    }
  });

  // Pause auto-rotation while hovering inside the interactive stage so users
  // can customize avatars, inspect tabs, or toggle SayGo modes uninterrupted.
  viewport?.addEventListener("mouseenter", () => {
    state.paused = true;
  });
  viewport?.addEventListener("mouseleave", () => {
    state.paused = false;
    state.lastTick = performance.now();
  });

  // 3D drag-to-orbit inside the Avatar Workshop
  let draggingOrbit = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let startOrbitX = state.orbitX;
  let startOrbitY = state.orbitY;

  root.addEventListener("pointerdown", (event) => {
    const orb = event.target.closest("[data-wk-orbit]");
    if (!orb) return;
    draggingOrbit = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    startOrbitX = state.orbitX;
    startOrbitY = state.orbitY;
    orb.setPointerCapture?.(event.pointerId);
  });

  window.addEventListener("pointermove", (event) => {
    if (!draggingOrbit) return;
    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    state.orbitY = Math.max(-38, Math.min(38, startOrbitY + dx * 0.35));
    state.orbitX = Math.max(-28, Math.min(28, startOrbitX - dy * 0.28));
    const el = root.querySelector("[data-wk-3d]");
    if (el) {
      el.style.transform = `perspective(640px) rotateX(${state.orbitX}deg) rotateY(${state.orbitY}deg)`;
    }
  });

  window.addEventListener("pointerup", () => {
    draggingOrbit = false;
  });

  // Auto-rotation progress loop (matches Mobile & TUI sections)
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
        fill.style.transform = `scaleY(${Math.min(state.elapsed / state.duration, 1)})`;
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
