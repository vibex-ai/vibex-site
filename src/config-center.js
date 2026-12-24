// 1:1 recreation of the redesigned Vibex Config Center (配置中心) matching
// the real top-tabbed desktop architecture:
// - Top header bar: Config Center · Remote runtime | Agents 18 · Provider • 17 ·
//   MCP 1 · Skills 1 · Prompt 5 · Plugins | Gateway :38629
// - Agents 3-column grid (Enabled 18 + Available 41) with live filter & toggle
// - Agent Detail view (< Agents · Google Antigravity) with Native Credentials
//   (Continue with Google active) & Model Sources
// - MCP Server Directory 3-column catalog grid with live install toggle
// - Provider / Skills / Prompt / Plugins interactive views

import { BUILT_IN_AGENTS } from "./agents-catalog.js";

const AGENT_BY_NAME = new Map(BUILT_IN_AGENTS.map((a) => [a.name, a]));

function agentAsset(name) {
  const found = AGENT_BY_NAME.get(name);
  return found ?? { name, logo: null, mono: false };
}

const ENABLED_AGENTS = [
  { id: "antigravity", name: "Google Antigravity", updatable: true, configs: 3, runtime: "managed", version: "v1.5.32", nextVersion: "v1.6.2", desc: "Google's AI coding agent connected through its first-party ACP server" },
  { id: "deepseek-harness", name: "DeepSeek Harness", updatable: true, configs: 8, runtime: "managed", version: "v0.9.1", nextVersion: "v0.9.4", desc: "DeepSeek agentic coding harness connected through ACP" },
  { id: "codex", name: "Codex", updatable: true, configs: 3, runtime: "managed", version: "v0.4.2", nextVersion: "v0.4.5", desc: "OpenAI Codex coding agent running through managed ACP" },
  { id: "amp", name: "Amp", updatable: true, configs: 0, runtime: "managed", version: "v0.3.1", nextVersion: "v0.3.4", desc: "Sourcegraph Amp coding agent connected via ACP" },
  { id: "claude", name: "Claude Code", updatable: false, configs: 2, runtime: "managed", version: "v2.1.8", nextVersion: null, desc: "Anthropic Claude Code connected via first-party ACP runtime" },
  { id: "cline", name: "Cline", updatable: true, configs: 0, runtime: "managed", version: "v1.4.0", nextVersion: "v1.4.2", desc: "Autonomous coding agent with tool approval workflows" },
  { id: "codebuddy", name: "Codebuddy", updatable: true, configs: 0, runtime: "managed", version: "v0.8.0", nextVersion: "v0.8.3", desc: "Codebuddy ACP coding assistant" },
  { id: "cursor", name: "Cursor", updatable: true, configs: 0, runtime: "managed", version: "v1.2.4", nextVersion: "v1.2.7", desc: "Cursor CLI agent managed by Vibex" },
  { id: "devin", name: "Devin CLI", updatable: true, configs: 0, runtime: "managed", version: "v0.6.2", nextVersion: "v0.6.5", desc: "Cognition Devin CLI connected through ACP" },
  { id: "gemini", name: "Gemini CLI", updatable: true, configs: 0, runtime: "managed", version: "v0.19.1", nextVersion: "v0.20.0", desc: "Google Gemini CLI agent runtime" },
  { id: "copilot", name: "GitHub Copilot", updatable: true, configs: 0, runtime: "managed", version: "v1.1.3", nextVersion: "v1.1.6", desc: "GitHub Copilot CLI agent via ACP" },
  { id: "grok", name: "Grok Build", updatable: true, configs: 0, runtime: "managed", version: "v0.5.0", nextVersion: "v0.5.2", desc: "xAI Grok Build coding agent" },
  { id: "hermes", name: "Hermes", updatable: false, configs: 0, runtime: "managed", version: "v0.7.4", nextVersion: null, desc: "Nous Hermes coding agent runtime" },
  { id: "kimi", name: "Kimi Code CLI", updatable: true, configs: 0, runtime: "managed", version: "v0.9.0", nextVersion: "v0.9.3", desc: "Moonshot Kimi Code CLI connected via ACP" },
  { id: "omp", name: "OMP", updatable: true, configs: 0, runtime: "managed", version: "v0.4.1", nextVersion: "v0.4.3", desc: "OMP multi-provider coding runtime" },
  { id: "opencode", name: "OpenCode", updatable: true, configs: 0, runtime: "managed", version: "v0.12.0", nextVersion: "v0.12.4", desc: "Open-source ACP coding agent" },
  { id: "pi", name: "Pi", updatable: true, configs: 2, runtime: "managed", version: "v0.15.2", nextVersion: "v0.15.5", desc: "Lightweight Pi engineering agent runtime" },
  { id: "zcode", name: "ZCode", updatable: true, configs: 0, runtime: "managed", version: "v0.6.0", nextVersion: "v0.6.2", desc: "ZCode managed ACP coding agent" },
];

const AVAILABLE_AGENTS = [
  { id: "aider", name: "Aider", runtime: "local" },
  { id: "auggie", name: "Augment CLI", runtime: "managed" },
  { id: "autodev", name: "AutoDev", runtime: "managed" },
  { id: "autohand", name: "Autohand Code", runtime: "managed" },
  { id: "blackbox", name: "Blackbox AI", runtime: "local" },
  { id: "codewhale", name: "CodeWhale", runtime: "managed" },
  { id: "command-code", name: "Command Code", runtime: "managed" },
  { id: "cortex-code", name: "Cortex Code", runtime: "managed" },
  { id: "corust", name: "Corust Agent", badge: "[R]", runtime: "managed" },
];

const MCP_SERVERS = [
  { id: "colleague", badge: "C", badgeStyle: "is-white", name: "Colleague Meeting Polls", desc: "Create meeting polls, compare time zones, and share voting links. No account needed to start.", host: "colleague.ac", transport: "HTTP" },
  { id: "compare", icon: "plug", name: "compare.ac: US Heat Pump Rebates...", desc: "US heat pump rebates by state and utility, live AC, mini split, heater & dehumidifier prices.", host: "compare.ac", transport: "HTTP" },
  { id: "inference", icon: "plug", name: "inference.sh", desc: "run any ai model. compose agents, stack knowledge, connect tools. one api, pay per run.", host: "api.inference.sh", transport: "HTTP" },
  { id: "mizan", badge: "M", badgeStyle: "is-warm", name: "Mizan", desc: "Player ban records from 560+ game community ban lists, with Steam's own bans. Reads need no...", host: "mizan.ac", transport: "HTTP" },
  { id: "snag", icon: "plug", name: "ac.snag/snag", desc: "Gives your coding agent the captured console, network, replay and screenshot evidence for a bu...", host: "mcp.snag.dev", transport: "HTTP" },
  { id: "tandem", badge: "T", badgeStyle: "is-blue", name: "ac.tandem/docs-mcp", desc: "Remote MCP server for Tandem docs, install guides, SDKs, workflows, and agent setup help.", host: "tandem.ac", transport: "HTTP" },
  { id: "apex", badge: "A", badgeStyle: "is-green", name: "Apex AI Academy", desc: "Co-Learn with your Agent: fact-checked AI lessons with Human and Agent views.", host: "apex.academy", transport: "HTTP" },
  { id: "ase", icon: "plug", name: "Agentic Engineering Periodic System", desc: "Practices for building software with coding agents, each with a test you check on your repo.", host: "ase.academy", transport: "HTTP" },
  { id: "career", icon: "plug", name: "Career Co-Pilot", desc: "NHS careers: live NHS jobs, skills from real job packs, trust intelligence and sponsorship...", host: "careercopilot.academy", transport: "HTTP" },
  { id: "jason", icon: "plug", name: "Jason Lau Academy", desc: "Vibe coding classes for teens in Hong Kong: class info, AI tool age limits, guides, enquiries.", host: "jasonlau.academy", transport: "HTTP" },
  { id: "ads", icon: "plug", name: "MyContent Google Ads", desc: "Google Ads reporting and reviewable change plans using your own Google authorization.", host: "googleads-mcp.mycontent.acad...", transport: "HTTP" },
  { id: "service", badge: "S", badgeStyle: "is-indigo", name: "Service Engineer AI", desc: "Medical equipment troubleshooting and spare parts lookup for biomedical and service engineers.", host: "api.serviceengineer.academy", transport: "HTTP" },
];

const COPY = {
  zh: {
    title: "配置中心",
    remoteBadge: "远程运行时",
    tabs: { agents: "Agents", providers: "Provider", mcp: "MCP", skills: "Skills", prompts: "Prompt", plugins: "插件" },
    agentsTitle: "Agents",
    agentsMeta: "已启用 18 个 · 共 59 个",
    addCustom: "添加自定义 Agent",
    filterAll: "全部",
    filterEnabled: "已启用 18",
    filterManaged: "托管",
    filterLocal: "本地 CLI",
    filterUpdatable: "可更新 16",
    searchAgent: "搜索 Agent",
    secEnabled: "已启用 18",
    secAvailable: "可添加 41",
    updatable: "可更新",
    managedRuntime: "托管运行时",
    localCli: "本地 CLI",
    hasUpdate: "有可用更新",
    available: "可用",
    configsUnit: (n) => `${n} 个配置`,
    addBtn: "添加",
    addedBtn: "已添加",
    // Detail
    enabledLabel: "已启用",
    managedAcp: "Vibex 托管 ACP",
    updateBtn: (v) => `更新 ${v}`,
    updatedTag: "已是最新",
    rollbackBtn: "回滚",
    uninstallBtn: "卸载",
    statStatus: "运行状态",
    statStatusUpdate: "有可用更新",
    statStatusOk: "运行正常",
    statRuntime: "运行时",
    statRuntimeVal: (v) => `托管 ${v}`,
    statCreds: "原生凭证",
    statCredsVal: "已登录",
    statSources: "模型来源",
    statSourcesVal: (n) => `${n} 个配置 · 0 个路由组`,
    curRuntime: "当前运行时",
    curRuntimeVal: (v) => `Vibex 托管副本 (${v}) · /home/peatboy/.vibex/desktop-preview/acp-agents/agents/antigravity/1.5.32`,
    launchPref: "启动来源偏好",
    launchPrefDesc: "选择启动时优先使用本地 CLI 还是 Vibex 托管运行时。",
    prefLocal: "优先本地",
    prefManaged: "优先托管",
    credsHead: "原生凭证",
    credsSub: "使用此 Agent 探测并上报的认证方式登录。",
    signOut: "退出登录",
    signedIn: "已登录",
    sharedCli: "Agent 原生账号 · 与外部 Agent CLI 共用",
    googleSignedDesc: "已通过此原生凭证方式完成登录",
    reauthNote: "切换到此方式需要重新认证",
    signInBtn: "登录",
    openTermBtn: "打开登录终端",
    sourcesHead: "模型来源",
    sourcesSub: "管理此 Agent 使用的默认模型路由组与供应商配置。",
    addSource: "添加",
    defaultSource: "默认模型来源",
    noDefaultSource: "尚未设置默认模型源",
    routeGroups: "路由组",
    bindRoute: "绑定模型路由组",
    bindRouteDesc: "通过路由组在多个模型供应商之间自动容灾或负载均衡。",
    modelProviders: "模型供应商",
    modelsUnit: (n) => `${n} 个模型`,
    // MCP
    mcpTitle: "MCP 服务器",
    mcpMeta: "已安装 1 个 · 支持本地 stdio 与远程服务",
    importBtn: "导入",
    newServerBtn: "新建服务",
    mcpCatalog: "目录",
    mcpInstalled: "已安装 1",
    mcpRemote: "远程",
    mcpLocal: "本地",
    searchMcp: "搜索 MCP 目录",
    installBtn: "安装",
    installedBtn: "已安装",
    // Secondary tabs
    provTitle: "模型供应商与本地网关",
    provMeta: "17 个共享供应商 · Gateway :38629 运行中",
    provNew: "新建供应商",
    gwDesc: "统一对外暴露 OpenAI / Anthropic 兼容本地端点，支持自动容灾与路由组别名映射。",
    skillsTitle: "Skills 技能库",
    skillsMeta: "已安装 1 个 · 跨全部 Agent 自动发现",
    promptsTitle: "Prompt 模板",
    promptsMeta: "共 5 条 · 支持 / 命令快速触发",
    pluginsTitle: "插件中心",
    pluginsMeta: "按需扩展工具栏、自定义主题与工作流钩子",
  },
  en: {
    title: "Config Center",
    remoteBadge: "Remote runtime",
    tabs: { agents: "Agents", providers: "Provider", mcp: "MCP", skills: "Skills", prompts: "Prompt", plugins: "Plugins" },
    agentsTitle: "Agents",
    agentsMeta: "18 enabled · 59 total",
    addCustom: "Add custom Agent",
    filterAll: "All",
    filterEnabled: "Enabled 18",
    filterManaged: "Managed",
    filterLocal: "Local CLI",
    filterUpdatable: "Updatable 16",
    searchAgent: "Search Agents",
    secEnabled: "Enabled 18",
    secAvailable: "Available 41",
    updatable: "Update",
    managedRuntime: "Managed runtime",
    localCli: "Local CLI",
    hasUpdate: "Update available",
    available: "Ready",
    configsUnit: (n) => `${n} profiles`,
    addBtn: "Add",
    addedBtn: "Added",
    enabledLabel: "Enabled",
    managedAcp: "Vibex Managed ACP",
    updateBtn: (v) => `Update ${v}`,
    updatedTag: "Up to date",
    rollbackBtn: "Rollback",
    uninstallBtn: "Uninstall",
    statStatus: "Status",
    statStatusUpdate: "Update available",
    statStatusOk: "Healthy",
    statRuntime: "Runtime",
    statRuntimeVal: (v) => `Managed ${v}`,
    statCreds: "Native credentials",
    statCredsVal: "Signed in",
    statSources: "Model sources",
    statSourcesVal: (n) => `${n} profiles · 0 route groups`,
    curRuntime: "Active runtime",
    curRuntimeVal: (v) => `Vibex managed copy (${v}) · ~/.vibex/acp-agents/agents/antigravity/1.5.32`,
    launchPref: "Launch source preference",
    launchPrefDesc: "Choose whether to prefer local CLI or Vibex managed runtime on startup.",
    prefLocal: "Prefer local",
    prefManaged: "Prefer managed",
    credsHead: "Native credentials",
    credsSub: "Sign in using authentication methods discovered from this Agent.",
    signOut: "Sign out",
    signedIn: "Signed in",
    sharedCli: "Agent-native account · shared with external CLI",
    googleSignedDesc: "Authenticated via this native credential flow",
    reauthNote: "Switching to this method requires re-authentication",
    signInBtn: "Sign in",
    openTermBtn: "Open login terminal",
    sourcesHead: "Model sources",
    sourcesSub: "Manage default model route groups and provider profiles for this Agent.",
    addSource: "Add",
    defaultSource: "Default model source",
    noDefaultSource: "No default model source set",
    routeGroups: "Route groups",
    bindRoute: "Bind model route group",
    bindRouteDesc: "Failover or load-balance automatically across multiple model providers.",
    modelProviders: "Model providers",
    modelsUnit: (n) => `${n} model${n === 1 ? "" : "s"}`,
    mcpTitle: "MCP Servers",
    mcpMeta: "1 installed · supports local stdio & remote HTTP",
    importBtn: "Import",
    newServerBtn: "New server",
    mcpCatalog: "Catalog",
    mcpInstalled: "Installed 1",
    mcpRemote: "Remote",
    mcpLocal: "Local",
    searchMcp: "Search MCP catalog",
    installBtn: "Install",
    installedBtn: "Installed",
    provTitle: "Providers & Local Gateway",
    provMeta: "17 shared providers · Gateway :38629 running",
    provNew: "New provider",
    gwDesc: "Expose one local OpenAI/Anthropic-compatible endpoint with automatic failover and route group aliases.",
    skillsTitle: "Skills",
    skillsMeta: "1 installed · auto-discovered across all Agents",
    promptsTitle: "Prompt Templates",
    promptsMeta: "5 templates · trigger via / commands",
    pluginsTitle: "Plugins",
    pluginsMeta: "Extend toolbars, themes, and local workflow hooks on demand",
  },
};

export function createConfigCenter({ getLanguage, renderIcons }) {
  const state = {
    tab: "agents", // agents | providers | mcp | skills | prompts | plugins
    agentDetailId: null, // null = 3-col grid, string = detail view
    scopeFilter: "all", // all | enabled
    typeFilter: "all", // all | managed | local | updatable
    mcpTab: "catalog", // catalog | installed
    mcpKind: "all", // all | remote | local
    launchPref: "managed",
    upgradedIds: new Set(),
    disabledIds: new Set(),
    addedIds: new Set(),
    installedMcps: new Set(),
    userInteracted: false,
  };

  let hostEl = null;

  function c() {
    return COPY[getLanguage()] ?? COPY.en;
  }

  function renderAgentIcon(name, badge, size = 20) {
    if (badge) {
      return `<span class="vx-cc-badge-icon">${badge}</span>`;
    }
    const asset = agentAsset(name);
    if (!asset.logo) {
      return `<span class="vx-cc-badge-icon">${name.slice(0, 2)}</span>`;
    }
    return `<span class="vx-cc-agent-icon${asset.mono ? " is-mono" : ""}" style="width:${size}px;height:${size}px"><img src="${asset.logo}" alt="" /></span>`;
  }

  function renderTopBar() {
    const t = c();
    const tabs = [
      { id: "agents", icon: "bot", label: t.tabs.agents, count: "18" },
      { id: "providers", icon: "server", label: t.tabs.providers, dot: true, count: "17" },
      { id: "mcp", icon: "plug", label: t.tabs.mcp, count: String(1 + state.installedMcps.size) },
      { id: "skills", icon: "sparkles", label: t.tabs.skills, count: "1" },
      { id: "prompts", icon: "file-text", label: t.tabs.prompts, count: "5" },
      { id: "plugins", icon: "boxes", label: t.tabs.plugins },
    ];
    return `
      <header class="vx-cc-topbar">
        <div class="vx-cc-brand">
          <strong>${t.title}</strong>
          <span class="vx-cc-remote-pill"><i></i>${t.remoteBadge}</span>
        </div>
        <nav class="vx-cc-nav" role="tablist" aria-label="${t.title}">
          ${tabs
            .map(
              (item) => `
            <button class="vx-cc-nav-btn${state.tab === item.id ? " is-active" : ""}" type="button" role="tab" data-cc-tab="${item.id}">
              <i data-lucide="${item.icon}"></i>
              <span>${item.label}</span>
              ${item.dot ? `<em class="vx-cc-dot"></em>` : ""}
              ${item.count ? `<b>${item.count}</b>` : ""}
            </button>
          `,
            )
            .join("")}
        </nav>
        <div class="vx-cc-gw-status">
          <i></i><span>Gateway :38629</span>
        </div>
      </header>
    `;
  }

  function renderAgentsGrid() {
    const t = c();
    const enabledFiltered = ENABLED_AGENTS.filter((a) => {
      if (state.typeFilter === "local") return a.runtime === "local";
      if (state.typeFilter === "updatable") return a.updatable && !state.upgradedIds.has(a.id);
      return true;
    });
    const availFiltered =
      state.scopeFilter === "enabled" || state.typeFilter === "updatable"
        ? []
        : AVAILABLE_AGENTS.filter((a) => {
            if (state.typeFilter === "local") return a.runtime === "local";
            if (state.typeFilter === "managed") return a.runtime === "managed";
            return true;
          });

    return `
      <div class="vx-cc-wrap">
        <div class="vx-cc-head">
          <div class="vx-cc-head-left">
            <h3>${t.agentsTitle}</h3>
            <span>${t.agentsMeta}</span>
          </div>
          <button class="vx-cc-ghost-btn" type="button"><i data-lucide="plus"></i><span>${t.addCustom}</span></button>
        </div>

        <div class="vx-cc-toolbar">
          <div class="vx-cc-seg">
            <button class="${state.scopeFilter === "all" ? "is-active" : ""}" type="button" data-cc-scope="all">${t.filterAll}</button>
            <button class="${state.scopeFilter === "enabled" ? "is-active" : ""}" type="button" data-cc-scope="enabled">${t.filterEnabled}</button>
          </div>
          <div class="vx-cc-seg">
            <button class="${state.typeFilter === "all" ? "is-active" : ""}" type="button" data-cc-type="all">${t.filterAll}</button>
            <button class="${state.typeFilter === "managed" ? "is-active" : ""}" type="button" data-cc-type="managed">${t.filterManaged}</button>
            <button class="${state.typeFilter === "local" ? "is-active" : ""}" type="button" data-cc-type="local">${t.filterLocal}</button>
            <button class="${state.typeFilter === "updatable" ? "is-active" : ""}" type="button" data-cc-type="updatable">${t.filterUpdatable}</button>
          </div>
          <div class="vx-cc-search"><i data-lucide="search"></i><span>${t.searchAgent}</span></div>
        </div>

        <div class="vx-cc-sec-label">${t.secEnabled}</div>
        <div class="vx-cc-grid">
          ${enabledFiltered
            .map((a) => {
              const isUpd = a.updatable && !state.upgradedIds.has(a.id);
              const isOn = !state.disabledIds.has(a.id);
              const sub =
                a.configs > 0
                  ? `${t.managedRuntime} · ${t.configsUnit(a.configs)}`
                  : isUpd
                    ? `${t.managedRuntime} · ${t.hasUpdate}`
                    : `${t.managedRuntime} · ${t.available}`;
              return `
              <div class="vx-cc-card" data-cc-open-agent="${a.id}" role="button" tabindex="0">
                <div class="vx-cc-card-top">
                  ${renderAgentIcon(a.name, null, 20)}
                  <strong>${a.name}</strong>
                  ${isUpd ? `<span class="vx-cc-upd-pill">${t.updatable}</span>` : ""}
                </div>
                <div class="vx-cc-card-foot">
                  <small>${sub}</small>
                  <button class="vx-cc-switch${isOn ? " is-on" : ""}" type="button" data-cc-toggle-agent="${a.id}" aria-label="Toggle ${a.name}"><span></span></button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>

        ${
          availFiltered.length
            ? `
          <div class="vx-cc-sec-label">${t.secAvailable}</div>
          <div class="vx-cc-grid">
            ${availFiltered
              .map((a) => {
                const added = state.addedIds.has(a.id);
                return `
                <div class="vx-cc-card is-avail">
                  <div class="vx-cc-card-top">
                    ${renderAgentIcon(a.name, a.badge, 20)}
                    <strong>${a.name}</strong>
                  </div>
                  <div class="vx-cc-card-foot">
                    <small>${a.runtime === "local" ? t.localCli : t.managedRuntime}</small>
                    <button class="vx-cc-add-btn${added ? " is-done" : ""}" type="button" data-cc-add-avail="${a.id}">${added ? t.addedBtn : t.addBtn}</button>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  function renderAgentDetail() {
    const t = c();
    const agent = ENABLED_AGENTS.find((a) => a.id === state.agentDetailId) ?? ENABLED_AGENTS[0];
    const isUpgraded = state.upgradedIds.has(agent.id);
    const hasUpdate = Boolean(agent.nextVersion) && !isUpgraded;
    const activeVer = isUpgraded && agent.nextVersion ? agent.nextVersion : agent.version;
    const isOn = !state.disabledIds.has(agent.id);

    return `
      <div class="vx-cc-wrap is-detail">
        <div class="vx-cc-crumb">
          <button class="vx-cc-back" type="button" data-cc-back><i data-lucide="chevron-left"></i><span>Agents</span></button>
          <strong>${agent.name}</strong>
          <div class="vx-cc-crumb-right">
            <span>${t.enabledLabel}</span>
            <button class="vx-cc-switch${isOn ? " is-on" : ""}" type="button" data-cc-toggle-agent="${agent.id}" aria-label="Toggle"><span></span></button>
          </div>
        </div>

        <div class="vx-cc-hero">
          <div class="vx-cc-hero-left">
            ${renderAgentIcon(agent.name, null, 34)}
            <div>
              <div class="vx-cc-hero-title">
                <h3>${agent.name}</h3>
                ${
                  hasUpdate
                    ? `<span class="vx-cc-upd-pill">${t.updatable} ${agent.nextVersion}</span>`
                    : `<span class="vx-cc-upd-pill">${t.updatedTag}</span>`
                }
              </div>
              <small class="vx-cc-hero-kind">${t.managedAcp}</small>
              <p>${agent.desc}</p>
            </div>
          </div>
          <div class="vx-cc-hero-actions">
            ${
              hasUpdate
                ? `<button class="vx-cc-act-btn is-blue" type="button" data-cc-upgrade="${agent.id}"><i data-lucide="arrow-up"></i><span>${t.updateBtn(agent.nextVersion)}</span></button>`
                : ""
            }
            <button class="vx-cc-act-btn" type="button"><i data-lucide="rotate-ccw"></i><span>${t.rollbackBtn}</span></button>
            <button class="vx-cc-act-btn is-danger" type="button"><i data-lucide="trash-2"></i><span>${t.uninstallBtn}</span></button>
          </div>
        </div>

        <div class="vx-cc-stats">
          <div class="vx-cc-stat">
            <small>${t.statStatus}</small>
            <span class="vx-cc-status-pill"><i></i>${hasUpdate ? t.statStatusUpdate : t.statStatusOk}</span>
          </div>
          <div class="vx-cc-stat">
            <small>${t.statRuntime}</small>
            <strong>${t.statRuntimeVal(activeVer)}</strong>
          </div>
          <div class="vx-cc-stat">
            <small>${t.statCreds}</small>
            <strong>${t.statCredsVal}</strong>
          </div>
          <div class="vx-cc-stat">
            <small>${t.statSources}</small>
            <strong>${t.statSourcesVal(agent.configs || 3)}</strong>
          </div>
        </div>

        <div class="vx-cc-runtime-line">
          <span>${t.curRuntime}</span>
          <code>${t.curRuntimeVal(activeVer)}</code>
        </div>

        <div class="vx-cc-pref-row">
          <div>
            <strong>${t.launchPref}</strong>
            <small>${t.launchPrefDesc}</small>
          </div>
          <div class="vx-cc-seg">
            <button class="${state.launchPref === "local" ? "is-active" : ""}" type="button" data-cc-pref="local">${t.prefLocal}</button>
            <button class="${state.launchPref === "managed" ? "is-active" : ""}" type="button" data-cc-pref="managed">${t.prefManaged}</button>
          </div>
        </div>

        <div class="vx-cc-block">
          <div class="vx-cc-block-head">
            <div>
              <h4>${t.credsHead}</h4>
              <small>${t.credsSub}</small>
            </div>
            <div class="vx-cc-block-tools">
              <span class="vx-cc-ic"><i data-lucide="rotate-ccw"></i></span>
              <span class="vx-cc-ic"><i data-lucide="sparkles"></i></span>
              <span class="vx-cc-ic"><i data-lucide="pencil"></i></span>
              <button class="vx-cc-act-btn is-danger is-xs" type="button"><i data-lucide="external-link"></i><span>${t.signOut}</span></button>
            </div>
          </div>

          <div class="vx-cc-creds-box">
            <div class="vx-cc-cred-status">
              <span class="vx-cc-signed-pill"><i></i>${t.signedIn}</span>
              <small>${t.sharedCli}</small>
            </div>
            <div class="vx-cc-cred-email">impeatboy@gmail.com · Google Account</div>

            <div class="vx-cc-auth-row is-active">
              <div>
                <strong><i data-lucide="circle-check"></i> Continue with Google</strong>
                <small>Log in with your Google account</small>
                <em>${t.googleSignedDesc}</em>
              </div>
              <span class="vx-cc-signed-pill">${t.signedIn}</span>
            </div>

            <div class="vx-cc-auth-row">
              <div>
                <strong>Gemini API key</strong>
                <small>Use an API key with Gemini Developer API · ${t.reauthNote}</small>
              </div>
              <button class="vx-cc-mini-btn" type="button">${t.signInBtn}</button>
            </div>

            <div class="vx-cc-auth-row">
              <div>
                <strong>Log in from the terminal</strong>
                <small>Log in with your Google account by pasting a code in a terminal; works over SSH</small>
              </div>
              <button class="vx-cc-mini-btn" type="button"><i data-lucide="square-terminal"></i><span>${t.openTermBtn}</span></button>
            </div>
          </div>
        </div>

        <div class="vx-cc-block">
          <div class="vx-cc-block-head">
            <div>
              <h4>${t.sourcesHead}</h4>
              <small>${t.sourcesSub}</small>
            </div>
            <button class="vx-cc-primary-btn" type="button"><i data-lucide="plus"></i><span>${t.addSource}</span></button>
          </div>

          <div class="vx-cc-default-box">
            <small>${t.defaultSource}</small>
            <strong>${t.noDefaultSource}</strong>
          </div>

          <div class="vx-cc-subhead"><span><i data-lucide="route"></i>${t.routeGroups}</span><b>0</b></div>
          <div class="vx-cc-list-row">
            <i data-lucide="route"></i>
            <div><strong>${t.bindRoute}</strong><small>${t.bindRouteDesc}</small></div>
            <i data-lucide="chevron-right"></i>
          </div>

          <div class="vx-cc-subhead"><span><i data-lucide="server"></i>${t.modelProviders}</span><b>3</b></div>
          <div class="vx-cc-prov-stack">
            <div class="vx-cc-prov-item">
              <i data-lucide="sparkles"></i>
              <div><strong>any</strong><small>https://anyrouter.top/v1beta · ${t.modelsUnit(1)}</small></div>
              <span class="vx-cc-prov-acts"><i data-lucide="arrow-up"></i><i data-lucide="arrow-down"></i><i data-lucide="star"></i><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i><i data-lucide="trash-2"></i></span>
            </div>
            <div class="vx-cc-prov-item">
              <i data-lucide="sparkles"></i>
              <div><strong>Magpie</strong><small>http://127.0.0.1:3425 · ${t.modelsUnit(1)}</small></div>
              <span class="vx-cc-prov-acts"><i data-lucide="arrow-up"></i><i data-lucide="arrow-down"></i><i data-lucide="star"></i><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i><i data-lucide="trash-2"></i></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMcpCatalog() {
    const t = c();
    const list =
      state.mcpTab === "installed"
        ? MCP_SERVERS.filter((m) => state.installedMcps.has(m.id) || m.id === "snag")
        : MCP_SERVERS;

    return `
      <div class="vx-cc-wrap">
        <div class="vx-cc-head">
          <div class="vx-cc-head-left">
            <h3>${t.mcpTitle}</h3>
            <span>${t.mcpMeta}</span>
          </div>
          <div class="vx-cc-head-actions">
            <button class="vx-cc-ghost-btn" type="button"><i data-lucide="import"></i><span>${t.importBtn}</span></button>
            <button class="vx-cc-act-btn is-blue" type="button"><i data-lucide="plus"></i><span>${t.newServerBtn}</span></button>
          </div>
        </div>

        <div class="vx-cc-toolbar">
          <div class="vx-cc-seg">
            <button class="${state.mcpTab === "catalog" ? "is-active" : ""}" type="button" data-cc-mcptab="catalog">${t.mcpCatalog}</button>
            <button class="${state.mcpTab === "installed" ? "is-active" : ""}" type="button" data-cc-mcptab="installed">${t.mcpInstalled}</button>
          </div>
          <div class="vx-cc-seg">
            <button class="${state.mcpKind === "all" ? "is-active" : ""}" type="button" data-cc-mcpkind="all">${t.filterAll}</button>
            <button class="${state.mcpKind === "remote" ? "is-active" : ""}" type="button" data-cc-mcpkind="remote">${t.mcpRemote}</button>
            <button class="${state.mcpKind === "local" ? "is-active" : ""}" type="button" data-cc-mcpkind="local">${t.mcpLocal}</button>
          </div>
          <div class="vx-cc-search"><i data-lucide="search"></i><span>${t.searchMcp}</span></div>
        </div>

        <div class="vx-cc-grid is-mcp">
          ${list
            .map((m) => {
              const inst = state.installedMcps.has(m.id);
              return `
              <div class="vx-cc-mcp-card">
                <div class="vx-cc-mcp-head">
                  ${
                    m.badge
                      ? `<span class="vx-cc-mcp-badge ${m.badgeStyle || ""}">${m.badge}</span>`
                      : `<span class="vx-cc-mcp-ic"><i data-lucide="${m.icon}"></i></span>`
                  }
                  <strong>${m.name}</strong>
                </div>
                <p>${m.desc}</p>
                <div class="vx-cc-mcp-foot">
                  <span>${m.transport} · ${m.host}</span>
                  <button class="vx-cc-add-btn${inst ? " is-done" : ""}" type="button" data-cc-install-mcp="${m.id}">${inst ? t.installedBtn : t.installBtn}</button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderSecondaryTab() {
    const t = c();
    const isZh = getLanguage() === "zh";
    if (state.tab === "providers") {
      return `
        <div class="vx-cc-wrap">
          <div class="vx-cc-head">
            <div class="vx-cc-head-left"><h3>${t.provTitle}</h3><span>${t.provMeta}</span></div>
            <button class="vx-cc-primary-btn" type="button"><i data-lucide="plus"></i><span>${t.provNew}</span></button>
          </div>
          <div class="vx-cc-gw-banner">
            <div>
              <strong><i data-lucide="server"></i> Local Gateway · 127.0.0.1:38629</strong>
              <small>${t.gwDesc}</small>
            </div>
            <span class="vx-cc-signed-pill"><i></i>${isZh ? "运行中" : "Running"}</span>
          </div>
          <div class="vx-cc-grid">
            ${[
              { n: "OpenAI", u: "api.openai.com/v1", m: 6 },
              { n: "Anthropic", u: "api.anthropic.com/v1", m: 4 },
              { n: "Google Vertex", u: "aiplatform.googleapis.com", m: 5 },
              { n: "OpenRouter", u: "openrouter.ai/api/v1", m: 12 },
              { n: "any", u: "anyrouter.top/v1beta", m: 3 },
              { n: "Magpie Local", u: "127.0.0.1:3425/v1", m: 2 },
            ]
              .map(
                (p) => `
              <div class="vx-cc-card is-avail">
                <div class="vx-cc-card-top"><i data-lucide="server"></i><strong>${p.n}</strong></div>
                <div class="vx-cc-card-foot"><small>${p.u} · ${t.modelsUnit(p.m)}</small><span class="vx-cc-upd-pill">${t.available}</span></div>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `;
    }
    if (state.tab === "skills") {
      return `
        <div class="vx-cc-wrap">
          <div class="vx-cc-head">
            <div class="vx-cc-head-left"><h3>${t.skillsTitle}</h3><span>${t.skillsMeta}</span></div>
            <button class="vx-cc-ghost-btn" type="button"><i data-lucide="import"></i><span>${t.importBtn}</span></button>
          </div>
          <div class="vx-cc-grid">
            ${[
              { n: "cua-driver", d: isZh ? "通过无障碍树驱动原生桌面 GUI 应用" : "Drive native desktop GUI apps via accessibility tree" },
              { n: "office-transform", d: isZh ? "无损提取与编辑 xlsx / docx / pdf / pptx" : "Lossless extract & edit for Office documents" },
              { n: "skill-creator", d: isZh ? "创建、评测与优化 Agent 技能包" : "Create, evaluate, and benchmark agent skills" },
            ]
              .map(
                (s) => `
              <div class="vx-cc-mcp-card">
                <div class="vx-cc-mcp-head"><span class="vx-cc-mcp-ic"><i data-lucide="sparkles"></i></span><strong>${s.n}</strong></div>
                <p>${s.d}</p>
                <div class="vx-cc-mcp-foot"><span>SKILL.md · 18 Agents</span><span class="vx-cc-upd-pill">${t.installedBtn}</span></div>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `;
    }
    if (state.tab === "prompts") {
      return `
        <div class="vx-cc-wrap">
          <div class="vx-cc-head">
            <div class="vx-cc-head-left"><h3>${t.promptsTitle}</h3><span>${t.promptsMeta}</span></div>
            <button class="vx-cc-primary-btn" type="button"><i data-lucide="plus"></i><span>${isZh ? "新建 Prompt" : "New Prompt"}</span></button>
          </div>
          <div class="vx-cc-prov-stack">
            ${[
              { k: "/review", d: isZh ? "提交前差异审查，标注风险块与验证结论" : "Pre-commit diff review with risk callouts" },
              { k: "/worktree-handoff", d: isZh ? "汇总隔离 worktree 改动并生成合并清单" : "Summarize isolated worktree changes for merge" },
              { k: "/release-notes", d: isZh ? "根据提交历史生成中英双语发布日志" : "Draft bilingual release notes from git log" },
              { k: "/bot-retro", d: isZh ? "触发 Bot 梦境复盘并整理 MEMORY.md 卡片" : "Run Bot DREAM distillation into MEMORY.md" },
              { k: "/ci-triage", d: isZh ? "定位抖动 CI 作业并给出最小复现步骤" : "Diagnose flaky CI jobs with minimal repro" },
            ]
              .map(
                (p) => `
              <div class="vx-cc-prov-item">
                <i data-lucide="file-text"></i>
                <div><strong>${p.k}</strong><small>${p.d}</small></div>
                <span class="vx-cc-upd-pill">18 Agents</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `;
    }
    return `
      <div class="vx-cc-wrap">
        <div class="vx-cc-head">
          <div class="vx-cc-head-left"><h3>${t.pluginsTitle}</h3><span>${t.pluginsMeta}</span></div>
          <button class="vx-cc-ghost-btn" type="button"><i data-lucide="plus"></i><span>${isZh ? "安装插件" : "Install plugin"}</span></button>
        </div>
        <div class="vx-cc-grid">
          ${[
            { n: "Vibex Operator MCP", d: isZh ? "对外暴露统一工具接口，支持外部 Agent 控制" : "Expose unified Operator MCP endpoint" },
            { n: "Phone Virtual Screen", d: isZh ? "Android 虚拟副屏控制与主屏无打扰接力" : "Android virtual secondary display control" },
            { n: "Grafana Telemetry", d: isZh ? "直连 Loki 日志与 Prometheus 指标面板" : "Query Loki logs & Prometheus metrics inline" },
          ]
            .map(
              (pl) => `
            <div class="vx-cc-mcp-card">
              <div class="vx-cc-mcp-head"><span class="vx-cc-mcp-ic"><i data-lucide="boxes"></i></span><strong>${pl.n}</strong></div>
              <p>${pl.d}</p>
              <div class="vx-cc-mcp-foot"><span>Vibex Plugin API v1</span><span class="vx-cc-upd-pill">${t.enabledLabel}</span></div>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function render() {
    if (!hostEl) return;
    let bodyHtml = "";
    if (state.tab === "agents") {
      bodyHtml = state.agentDetailId ? renderAgentDetail() : renderAgentsGrid();
    } else if (state.tab === "mcp") {
      bodyHtml = renderMcpCatalog();
    } else {
      bodyHtml = renderSecondaryTab();
    }
    hostEl.innerHTML = `
      ${renderTopBar()}
      <div class="vx-cc-body">${bodyHtml}</div>
    `;
    renderIcons();
  }

  function bind(el) {
    hostEl = el;
    if (!hostEl) return;
    hostEl.addEventListener("click", (event) => {
      state.userInteracted = true;

      const tabBtn = event.target.closest("[data-cc-tab]");
      if (tabBtn) {
        state.tab = tabBtn.dataset.ccTab;
        if (state.tab === "agents") state.agentDetailId = null;
        render();
        return;
      }
      if (event.target.closest("[data-cc-back]")) {
        state.agentDetailId = null;
        render();
        return;
      }
      const toggleBtn = event.target.closest("[data-cc-toggle-agent]");
      if (toggleBtn) {
        event.stopPropagation();
        const id = toggleBtn.dataset.ccToggleAgent;
        if (state.disabledIds.has(id)) state.disabledIds.delete(id);
        else state.disabledIds.add(id);
        render();
        return;
      }
      const openCard = event.target.closest("[data-cc-open-agent]");
      if (openCard) {
        state.agentDetailId = openCard.dataset.ccOpenAgent;
        render();
        return;
      }
      const scopeBtn = event.target.closest("[data-cc-scope]");
      if (scopeBtn) {
        state.scopeFilter = scopeBtn.dataset.ccScope;
        render();
        return;
      }
      const typeBtn = event.target.closest("[data-cc-type]");
      if (typeBtn) {
        state.typeFilter = typeBtn.dataset.ccType;
        render();
        return;
      }
      const addAvail = event.target.closest("[data-cc-add-avail]");
      if (addAvail) {
        const id = addAvail.dataset.ccAddAvail;
        if (state.addedIds.has(id)) state.addedIds.delete(id);
        else state.addedIds.add(id);
        render();
        return;
      }
      const upg = event.target.closest("[data-cc-upgrade]");
      if (upg) {
        state.upgradedIds.add(upg.dataset.ccUpgrade);
        render();
        return;
      }
      const pref = event.target.closest("[data-cc-pref]");
      if (pref) {
        state.launchPref = pref.dataset.ccPref;
        render();
        return;
      }
      const mcpTab = event.target.closest("[data-cc-mcptab]");
      if (mcpTab) {
        state.mcpTab = mcpTab.dataset.ccMcptab;
        render();
        return;
      }
      const mcpKind = event.target.closest("[data-cc-mcpkind]");
      if (mcpKind) {
        state.mcpKind = mcpKind.dataset.ccMcpkind;
        render();
        return;
      }
      const instMcp = event.target.closest("[data-cc-install-mcp]");
      if (instMcp) {
        const id = instMcp.dataset.ccInstallMcp;
        if (state.installedMcps.has(id)) state.installedMcps.delete(id);
        else state.installedMcps.add(id);
        render();
      }
    });
    render();
  }

  function reset({ tab = "agents", detail = null } = {}) {
    state.tab = tab;
    state.agentDetailId = detail;
    state.scopeFilter = "all";
    state.typeFilter = "all";
    state.mcpTab = "catalog";
    state.mcpKind = "all";
    state.userInteracted = false;
    render();
  }

  function showStep({ tab, detail = null }) {
    if (state.userInteracted) return;
    state.tab = tab;
    state.agentDetailId = detail;
    render();
  }

  return { bind, render, reset, showStep };
}
