import {
  Activity,
  AtSign,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowUpToLine,
  ArrowDown,
  ArrowDownWideNarrow,
  Battery,
  BookOpen,
  Bot,
  Brain,
  Braces,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsDownUp,
  ChevronsRight,
  ChevronsRightLeft,
  CircleAlert,
  CircleDot,
  CircleCheck,
  CircleUser,
  CircleHelp,
  CircleX,
  ClipboardPaste,
  History,
  SlidersHorizontal,
  Clock3,
  Clipboard,
  Code2,
  Copy,
  Cpu,
  Crosshair,
  Clock,
  Database,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  File,
  FileCode,
  FileCog,
  FileDiff,
  FileJson,
  FileKey,
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  Gauge,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  Github,
  Globe,
  Ellipsis,
  GripVertical,
  KeyRound,
  Globe2,
  Layers3,
  ListChecks,
  ListFilter,
  LoaderCircle,
  Laptop,
  LockKeyhole,
  Maximize2,
  Minimize2,
  Menu,
  Minus,
  Monitor,
  Moon,
  Map,
  MessageSquare,
  MessageSquarePlus,
  Network,
  Pause,
  PanelLeft,
  PanelLeftClose,
  PanelRightClose,
  Paperclip,
  Pencil,
  Play,
  Plug,
  PlugZap,
  Plus,
  Redo2,
  RefreshCw,
  Radio,
  RotateCcw,
  Route,
  Search,
  ScanLine,
  Server,
  Settings,
  Share,
  ShieldCheck,
  ShieldAlert,
  Signal,
  Smartphone,
  Square,
  Sparkles,
  Star,
  Settings2,
  SquareTerminal,
  SunMedium,
  Tag,
  Trash2,
  TriangleAlert,
  Undo2,
  Upload,
  UserRound,
  Users,
  Wifi,
  X,
  Zap,
  Mic,
  ChartColumn,
  CalendarClock,
  Bell,
  FolderTree,
  Files,
  Image as ImageIcon,
  ChartPie,
  LayoutDashboard,
  HardDrive,
  Inbox,
  Import as ImportIcon,
  Info,
  ListTree,
  Layers,
  RotateCw,
  // Chrome glyphs the real app draws from its own icon bundle.
  Boxes,
  Columns2,
  Maximize,
  PanelRight,
  Pin,
  Calendar,
  Equal,
  Gift,
  Lightbulb,
  MessageCircle,
  Newspaper,
  Phone,
  SquareCheck,
  createIcons,
} from "lucide";
import "./styles.css";
import "./tui.css";
import "./tui-frames.css";
import "./bot.css";
import { BUILT_IN_AGENTS } from "./agents-catalog.js";
import {
  botAvatarSlot,
  destroyBotAvatars,
  getMountedAvatar,
  hydrateBotAvatars,
} from "./bot-avatars.js";
import { botSectionMarkup, initBotShowcase } from "./bot-showcase.js";
import { TUI_FRAME_COLUMNS, TUI_FRAME_ROWS, TUI_FRAMES } from "./tui-frames.js";
import {
  getInitialLanguage,
  storeLanguage,
  translate,
} from "./i18n.js";
import antigravity from "./assets/agents/antigravity.svg";
import claude from "./assets/agents/claude.svg";
import cline from "./assets/agents/cline.svg";
import clineLight from "./assets/agents/cline-light.svg";
import codebuddyCode from "./assets/agents/codebuddy-code.svg";
import copilot from "./assets/agents/copilot.svg";
import copilotLight from "./assets/agents/copilot-light.svg";
import cursor from "./assets/agents/cursor.svg";
import cursorLight from "./assets/agents/cursor-light.svg";
import deepseekHarness from "./assets/agents/deepseek-harness.svg";
import devin from "./assets/agents/devin.svg";
import devinLight from "./assets/agents/devin-light.svg";
import gemini from "./assets/agents/gemini.svg";
import grok from "./assets/agents/grok.svg";
import grokLight from "./assets/agents/grok-light.svg";
import hermes from "./assets/agents/hermes.svg";
import hermesLight from "./assets/agents/hermes-light.svg";
import kimi from "./assets/agents/kimi.svg";
import openai from "./assets/agents/openai.svg";
import openaiLight from "./assets/agents/openai-light.svg";
import opencode from "./assets/agents/opencode.svg";
import pi from "./assets/agents/pi.svg";
import piLight from "./assets/agents/pi-light.svg";
import zcode from "./assets/agents/zcode.svg";
import zcodeLight from "./assets/agents/zcode-light.svg";
import importIcon from "./assets/icons/import.svg";
import vibexMark from "./assets/vibex-mark.svg";
import vibexMarkDark from "./assets/vibex-mark-dark.svg";
import vibexMarkTightDark from "./assets/vibex-mark-tight-dark.svg";
import vibexMarkTightLight from "./assets/vibex-mark-tight-light.svg";
import vibexStartupMark from "./assets/vibex-startup-mark.svg";
import vibexStartupMarkDark from "./assets/vibex-startup-mark-dark.svg";

const githubUrl = "https://github.com/vibex-ai/vibex";
const docsBaseUrl = "https://vibex-ai.dev/docs";

// Docs serve zh-CN at the root and prefix the English tree with /en/, so
// mirror the landing page's current language onto documentation links.
function docsUrl(path = "") {
  const languagePrefix = currentLanguage === "zh" ? "" : "/en";
  return `${docsBaseUrl}${languagePrefix}${path ? `/${path}` : ""}`;
}

// Detect the visitor's desktop platform so the hero CTA can read
// "Download for macOS" instead of assuming Linux. Mobile browsers and
// unknown environments fall back to the platform-neutral wording.
function detectDownloadPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    return null;
  }
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
  if (/Linux|X11|CrOS/i.test(ua)) return "Linux";
  return null;
}

const downloadPlatform = detectDownloadPlatform();

// Full 59 user-visible built-in & catalog Agents (crates/core/src/agent_config.rs).
const builtInAgents = BUILT_IN_AGENTS;

// Partition the 59 built-in & catalog agents across three marquee rows (20 + 20 + 19)
// so every agent appears once without vertical duplication, each row looping seamlessly.
function agentTileSet(items, { reversed = false, duplicate = false } = {}) {
  const ordered = reversed ? [...items].reverse() : items;
  const tiles = ordered
    .map(
      ({ name, logo, mono }) =>
        `<li class="agent-tile${mono ? " is-mono" : ""}" title="${name}"><img src="${logo}" alt="${name}" /></li>`,
    )
    .join("");
  return `<ul class="agent-track-set"${duplicate ? ' aria-hidden="true"' : ""}>${tiles}</ul>`;
}

// Three rows, each carrying a distinct slice of the 59-agent catalog at slightly
// different speeds; the middle row runs the opposite direction as the focal band.
const agentRows = [
  { items: builtInAgents.slice(0, 20), seconds: 48 },
  { items: builtInAgents.slice(20, 40), seconds: 58, lead: true, reverse: true, reversed: true },
  { items: builtInAgents.slice(40), seconds: 52, reversed: true },
];

function agentRowsMarkup() {
  return agentRows
    .map(({ items, seconds, lead, reverse, reversed }) => {
      const classes = ["agent-marquee-row", reverse && "is-reverse", lead && "is-lead"]
        .filter(Boolean)
        .join(" ");
      const set = agentTileSet(items, { reversed });
      const duplicate = agentTileSet(items, { reversed, duplicate: true });
      return `<div class="${classes}" style="--agent-row-duration: ${seconds}s"><div class="agent-track">${set}${duplicate}</div></div>`;
    })
    .join("");
}

let currentLanguage = getInitialLanguage();

document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";

document.querySelector("#app").innerHTML = `
  <header class="site-header" data-header>
    <div class="nav-shell">
      <a class="wordmark" href="#top" aria-label="Vibex home">
        <span class="brand-mark"><img src=${vibexStartupMark} alt="" /></span>
        <span>ibex</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="#bot" data-nav="bot">Vibex Bot</a>
        <a href="#mobile" data-nav="mobile">Mobile</a>
        <a href="#tui" data-nav="tui">Terminal</a>
        <a href="#product" data-nav="product">Product</a>
        <a href="#agents" data-nav="agents">Agents</a>
        <a href="${docsUrl()}" data-nav="docs" data-docs-page="" target="_blank" rel="noreferrer">Docs</a>
      </nav>

      <div class="nav-actions">
        <a class="github-link" href="${githubUrl}" target="_blank" rel="noreferrer">
          <i data-lucide="github"></i>
          <span>GitHub</span>
        </a>
        <div class="language-switcher" data-language-switcher>
          <button class="language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" data-language-trigger>
            <span data-language-current>English</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="language-menu" role="listbox">
            <button type="button" role="option" data-language="en">
              <span data-language-name="en">English</span>
              <i data-language-check data-lucide="check"></i>
            </button>
            <button type="button" role="option" data-language="zh">
              <span data-language-name="zh">简体中文</span>
              <i data-language-check data-lucide="check"></i>
            </button>
          </div>
        </div>
      </div>

      <button class="menu-button" type="button" aria-label="Open navigation" aria-expanded="false" data-menu-button>
        <i class="menu-open-icon" data-lucide="menu"></i>
        <i class="menu-close-icon" data-lucide="x"></i>
      </button>
    </div>

    <div class="mobile-nav" data-mobile-nav>
      <a href="#bot" data-nav="bot">Vibex Bot</a>
      <a href="#mobile" data-nav="mobile">Mobile</a>
      <a href="#tui" data-nav="tui">Terminal</a>
      <a href="#product" data-nav="product">Product</a>
      <a href="#agents" data-nav="agents">Agents</a>
      <a href="${docsUrl()}" data-nav="docs" data-docs-page="" target="_blank" rel="noreferrer">Docs</a>
      <a href="${githubUrl}" target="_blank" rel="noreferrer">GitHub <i data-lucide="arrow-up-right"></i></a>
      <div class="mobile-language">
        <span>Language</span>
        <div class="language-switcher" data-language-switcher>
          <button class="language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" data-language-trigger>
            <span data-language-current>English</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="language-menu" role="listbox">
            <button type="button" role="option" data-language="en">
              <span data-language-name="en">English</span>
              <i data-language-check data-lucide="check"></i>
            </button>
            <button type="button" role="option" data-language="zh">
              <span data-language-name="zh">简体中文</span>
              <i data-language-check data-lucide="check"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero" id="top">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="hero-inner">
        <div class="hero-layout">
          <div class="hero-copy reveal">
            <h1>A native workbench<br />for code and agents</h1>
            <p class="hero-lede">
              Your agents. Your workspace. Your control—from prompt to commit, desktop to mobile.
            </p>
          </div>

          <div class="hero-side reveal">
            <div class="hero-actions">
              <div class="hero-buttons">
                <a class="button button-primary" href="${githubUrl}/releases/latest" target="_blank" rel="noreferrer">
                  <i data-lucide="download"></i>
                  <span data-hero-download>Download Vibex</span>
                  <i data-lucide="arrow-right"></i>
                </a>
                <a class="button hero-github" href="${githubUrl}" target="_blank" rel="noreferrer">
                  <i data-lucide="github"></i>
                  <span data-hero-github>View on GitHub</span>
                </a>
              </div>
              <div class="hero-options">
                <a class="hero-download-options" href="${githubUrl}/releases" target="_blank" rel="noreferrer" data-hero-download-options>
                  All download options
                </a>
                <a class="hero-download-options" href="${docsUrl()}" data-docs-page="" target="_blank" rel="noreferrer" data-hero-docs>
                  Read the docs
                </a>
              </div>
            </div>
            <div class="agent-support" aria-label="Supported agents">
              <span class="agent-support-label" data-hero-supports>Supports</span>
              <div class="agent-list">
                <span class="agent-logo" title="Claude Code"><img src=${claude} alt="Claude Code" /></span>
                <span class="agent-logo" title="OpenAI Codex"><img src=${openaiLight} alt="OpenAI Codex" /></span>
                <span class="agent-logo" title="Antigravity"><img src=${antigravity} alt="Antigravity" /></span>
                <span class="agent-logo agent-logo-mono" title="GitHub Copilot"><img src=${copilot} alt="GitHub Copilot" /></span>
                <span class="agent-logo" title="OpenCode"><img src=${opencode} alt="OpenCode" /></span>
                <span class="agent-logo agent-logo-mono" title="Pi"><img src=${pi} alt="Pi" /></span>
                <span class="agent-logo agent-logo-mono" title="Grok"><img src=${grok} alt="Grok" /></span>
                <span class="agent-logo" title="DeepSeek Harness"><img src=${deepseekHarness} alt="DeepSeek Harness" /></span>
                <span class="agent-more" data-hero-more-agents>+59 built-in · any ACP agent</span>
              </div>
            </div>
          </div>
        </div>

        <div class="desktop-showcase reveal" data-desktop-showcase>
          <div class="showcase-glow" aria-hidden="true"></div>
          <div class="desktop-showcase-tabs" role="tablist" aria-label="Vibex desktop workbench" data-desktop-tablist>
            <span class="desktop-showcase-thumb" data-desktop-thumb aria-hidden="true"><span class="desktop-showcase-progress" data-desktop-progress></span></span>
            <button class="desktop-showcase-tab is-active" type="button" role="tab" aria-selected="true" data-desktop-view="agent"><i data-lucide="message-square"></i><span data-desktop-tab="agent">Task sessions</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="files"><i data-lucide="git-branch"></i><span data-desktop-tab="files">Integrated tools</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="repohub"><i data-lucide="git-pull-request"></i><span data-desktop-tab="repohub">Repo Hub</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="management"><i data-lucide="settings"></i><span data-desktop-tab="management">Config Center</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="usage"><i data-lucide="activity"></i><span data-desktop-tab="usage">Usage Statistics</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="phone"><i data-lucide="smartphone"></i><span data-desktop-tab="phone">Phone control</span></button>
            <button class="desktop-showcase-tab" type="button" role="tab" aria-selected="false" data-desktop-view="external"><i data-lucide="plug-zap"></i><span data-desktop-tab="external">External control</span></button>
          </div>
          <div class="desktop-showcase-viewport" data-desktop-viewport>
            <div class="desktop-showcase-canvas" data-desktop-canvas>
              <div class="desktop-app" aria-label="Vibex desktop workbench">
                <header class="vx-titlebar">
                  <div class="vx-titlebar-side">
                    <button class="vx-chrome-btn" type="button" data-desktop-action="sidebar" aria-label="Collapse sidebar"><i data-lucide="panel-left"></i></button>
                    <div class="vx-titlebar-nav">
                      <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go back" disabled><i data-lucide="arrow-left"></i></button>
                      <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go forward" disabled><i data-lucide="arrow-right"></i></button>
                    </div>
                  </div>
                  <div class="vx-titlebar-main" data-desktop-title-main>
                    <span class="vx-titlebar-section" data-desktop-chrome-section hidden><span class="vx-titlebar-section-tile" data-desktop-chrome-icon></span><strong data-desktop-chrome-label></strong><button class="vx-titlebar-refresh" type="button" data-desktop-chrome-refresh hidden data-i18n-aria="showcase.desktop.usage.refresh" aria-label="Refresh"><i data-lucide="rotate-ccw"></i></button></span>
                    <div class="vx-titlebar-session" data-desktop-chrome-session>
                      <span class="vx-session-title" data-desktop-title>Refactor agent session timeline</span>
                      <button class="vx-chrome-btn is-sm" type="button" aria-label="Session actions"><i data-lucide="ellipsis"></i></button>
                    </div>
                  </div>
                  <div class="vx-titlebar-actions">
                    <button class="vx-chrome-btn is-lg" type="button" aria-label="Command palette"><i data-lucide="search"></i></button>
                    <button class="vx-chrome-btn is-lg" type="button" aria-label="Agent runtimes"><i data-lucide="boxes"></i></button>
                    <button class="vx-chrome-btn is-lg vx-pair" type="button" data-desktop-action="pair" aria-label="Pair mobile"><span class="vx-pair-glyph" aria-hidden="true"><span class="vx-pair-dot"></span></span></button>
                    <button class="vx-chrome-btn is-lg" type="button" data-desktop-action="settings" aria-label="Open settings"><i data-lucide="settings"></i></button>
                  </div>
                  <span class="vx-titlebar-hairline" aria-hidden="true"></span>
                </header>
                <div class="vx-body" data-desktop-shell>
                  <aside class="vx-sidebar">
                    <div class="vx-sidebar-actions">
                      <button class="vx-side-btn" type="button" data-desktop-action="new-session"><i data-lucide="plus"></i><span data-i18n="showcase.desktop.newChat">New chat</span></button>
                      <button class="vx-side-btn" type="button" data-desktop-action="management" data-desktop-side="management"><i data-lucide="settings"></i><span data-i18n="showcase.desktop.management">Config Center</span><span class="vx-side-badge">16</span></button>
                      <button class="vx-side-btn" type="button" data-desktop-action="usage" data-desktop-side="usage"><i data-lucide="activity"></i><span data-i18n="showcase.desktop.usage">Usage Statistics</span></button>
                      <button class="vx-side-btn" type="button" data-desktop-action="repohub" data-desktop-side="repohub"><i data-lucide="git-branch"></i><span data-i18n="showcase.desktop.repohub">Repo Hub</span></button>
                    </div>
                    <div class="vx-sidebar-mode" role="tablist" aria-label="Workspace mode">
                      <button class="is-active" type="button" data-desktop-action="agent"><i data-lucide="message-square"></i><span data-i18n="showcase.desktop.sidebarProjects">Projects</span></button>
                      <button type="button" data-desktop-action="jump-bot"><i data-lucide="bot"></i><span data-i18n="showcase.desktop.sidebarBots">Bots</span></button>
                    </div>
                    <div class="vx-sidebar-divider"></div>
                    <div class="vx-projects-head">
                      <span data-i18n="showcase.desktop.projects">Projects</span>
                      <div class="vx-projects-tools">
                        <button class="vx-icon-btn is-xs" type="button" aria-label="More"><i data-lucide="ellipsis"></i></button>
                        <button class="vx-icon-btn is-xs" type="button" aria-label="Collapse all sessions"><i data-lucide="chevrons-right-left"></i></button>
                        <button class="vx-icon-btn is-xs" type="button" aria-label="Locate Current Session"><i data-lucide="crosshair"></i></button>
                        <button class="vx-icon-btn is-xs" type="button" aria-label="New project"><i data-lucide="plus"></i></button>
                      </div>
                    </div>
                    <div class="vx-session-tree">
                      <button class="vx-project-row" type="button">
                        <span class="vx-project-logo"><img src=${vibexStartupMark} alt="" /></span>
                        <strong>vibex</strong>
                        <span class="vx-count-badge" data-project-count>8</span>
                        <span class="vx-project-hover"><i data-lucide="chevron-down"></i><i data-lucide="ellipsis"></i><i data-lucide="plus"></i></span>
                      </button>
                      <div class="vx-session-list">
                        <button class="vx-session-row is-selected" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.timeline">Refactor agent session timeline</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${claude} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.worktreeTest">Fix flaky worktree merge test</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${gemini} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.composerState">Polish composer empty state</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.days3">3 days ago</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${antigravity} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.onboarding">Scaffold onboarding walkthrough</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${copilotLight} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.releaseNotes">Draft release notes for v0.4</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.tuesday">Tuesday</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${opencode} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.tomlStore">Migrate settings store to TOML</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.monday">Monday</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${piLight} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.paletteAudit">Audit command palette shortcuts</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.lastWeek">Last week</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                        <button class="vx-session-row" type="button" data-desktop-action="agent">
                          <span class="vx-agent-logo"><img src=${grokLight} alt="" /></span>
                          <span class="vx-session-name" data-i18n="showcase.desktop.sessions.replayCost">Profile timeline replay cost</span>
                          <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-i18n="showcase.desktop.sessions.lastWeek">Last week</span></span>
                          <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
                        </button>
                      </div>
                    </div>
                  </aside>

                  <main class="vx-center">
                    <section class="vx-panel is-active" data-desktop-panel="agent">
                      <div class="vx-timeline" data-timeline>
                        <div class="vx-user-row" data-replay-slot="user"></div>
                        <div class="vx-turn" data-replay-slot="turn" hidden>
                          <div class="vx-turn-head">
                            <div class="vx-turn-headline">
                              <span class="vx-turn-agent"><img src=${openaiLight} alt="" /></span>
                              <button class="vx-turn-toggle" type="button" data-desktop-toggle="turn"><span data-r="time">Worked for 1m 32s</span><i data-lucide="chevron-down"></i></button>
                            </div>
                            <span class="vx-turn-runtime" data-i18n="showcase.desktop.turnAttribution">Agent account · gpt-6-astra</span>
                          </div>
                          <div class="vx-turn-body is-collapsed" data-turn-body data-replay-slot="process"></div>
                          <div data-replay-slot="answer"></div>
                          <div class="vx-changes-card" data-replay-slot="changes" hidden>
                            <div class="vx-changes-head"><i data-lucide="file"></i><strong><span data-r="files">3</span> <span data-i18n="showcase.desktop.changes.files">files changed</span></strong><span class="vx-changes-nums"><b class="vx-diff-del" data-r="del">-47</b><b class="vx-diff-add" data-r="add">+128</b></span></div>
                            <button class="vx-changes-row" type="button"><i data-lucide="file-text"></i><code>src/workbench/timeline.rs</code><span class="vx-diff-del">-31</span><span class="vx-diff-add">+86</span></button>
                            <button class="vx-changes-row" type="button"><i data-lucide="file-text"></i><code>src/workbench/worktree.rs</code><span class="vx-diff-del">-9</span><span class="vx-diff-add">+31</span></button>
                            <button class="vx-changes-row" type="button"><i data-lucide="file-text"></i><code>src/core/session.rs</code><span class="vx-diff-del">-7</span><span class="vx-diff-add">+11</span></button>
                            <div class="vx-changes-foot">
                              <button class="vx-review-btn" type="button"><i data-lucide="eye"></i><span data-i18n="showcase.desktop.changes.review">Review</span></button>
                            </div>
                          </div>
                        </div>
                        <div class="vx-live-row" data-live-row hidden></div>
                      </div>
                      <div class="vx-composer-wrap">
                        <div class="vx-status-strip is-idle" data-status-strip>
                          <span class="vx-strip-logo"><img src=${openaiLight} alt="" /></span>
                          <span data-strip-phase>Preparing</span>
                          <span class="vx-strip-seg" data-seg="elapsed"><span class="vx-strip-dot">·</span><span data-elapsed>1s</span></span>
                          <span class="vx-strip-seg" data-seg="tools"><span class="vx-strip-dot">·</span><span data-strip-tools>1 tool call</span></span>
                          <span class="vx-strip-seg" data-seg="diff"><span class="vx-strip-dot">·</span><span class="vx-strip-diff"><b class="vx-diff-add" data-strip-add>+0</b><b class="vx-diff-del" data-strip-del>-0</b></span></span>
                          <span class="vx-strip-seg" data-seg="input"><span class="vx-strip-dot">·</span><span class="vx-strip-io"><i data-lucide="arrow-up"></i><span data-strip-input-n>0</span></span></span>
                          <span class="vx-strip-seg" data-seg="output"><span class="vx-strip-dot">·</span><span class="vx-strip-io"><i data-lucide="arrow-down"></i><span data-strip-output-n>0</span></span></span>
                          <span class="vx-strip-seg" data-seg="cache"><span class="vx-strip-dot">·</span><span data-strip-cache>12%</span></span>
                          <span class="vx-strip-seg" data-seg="rate"><span class="vx-strip-dot">·</span><span data-strip-rate>60.0 t/s</span></span>
                        </div>
                        <div class="vx-composer is-slim" data-session-composer>
                          <button class="vx-icon-btn is-md vx-composer-plus" type="button" aria-label="Add attachments"><i data-lucide="plus"></i></button>
                          <div class="vx-composer-input">
                            <span class="vx-composer-placeholder"><span class="vx-hint-overlay"><span class="vx-composer-hint" data-i18n="showcase.desktop.composer.placeholder">Type / for commands, @ for workspace files, $ for skills, ↑/↓ for history</span></span><span data-typed-text></span><span class="vx-caret-blink"></span></span>
                          </div>
                          <div class="vx-composer-controls">
                            <button class="vx-icon-btn is-sm vx-composer-expand" type="button" data-desktop-action="expand" aria-label="Expand input"><i class="is-expand" data-lucide="maximize-2"></i><i class="is-collapse" data-lucide="minimize-2"></i></button>
                            <button class="vx-chip is-unified" type="button" data-runtime-choice="agent">
                              <img class="vx-chip-logo" src=${openaiLight} alt="" />
                              <span data-runtime-label>Agent account / gpt-6-astra</span>
                              <span class="vx-chip-effort" data-i18n="showcase.desktop.composer.effortMax">Max</span>
                              <i class="vx-chip-caret" data-lucide="chevron-down"></i>
                            </button>
                            <button class="vx-send-btn" type="button" data-desktop-action="send" aria-label="Send message"><i data-lucide="arrow-up"></i></button>
                          </div>
                        </div>
                        <div class="vx-composer-meta">
                          <span class="vx-composer-proj">
                            <img src=${openaiLight} alt="" />
                            <span>vibex</span>
                          </span>
                          <span class="vx-composer-meta-right">
                            <button class="vx-icon-btn is-xs" type="button" aria-label="Schedule message…"><i data-lucide="clock"></i></button>
                            <button class="vx-icon-btn is-xs" type="button" data-desktop-action="terminal" aria-label="Create Composer terminal"><i data-lucide="square-terminal"></i></button>
                            <span class="vx-usage-hover-wrap" data-usage-hover-wrap>
                              <button class="vx-token-btn" type="button" data-desktop-action="usage-hover" aria-label="Session usage & quota" aria-expanded="false"><span class="vx-token-ring"></span></button>
                              <div class="vx-usage-hover" data-usage-hover hidden>
                                <div class="vx-usage-hover-tabs">
                                  <button class="is-active" type="button" data-uh-tab="session" data-i18n="showcase.desktop.usageHover.session">Session</button>
                                  <button type="button" data-uh-tab="context" data-i18n="showcase.desktop.usageHover.contextMap">Context map</button>
                                  <button type="button" data-uh-tab="quota" data-i18n="showcase.desktop.usageHover.quota">Quota</button>
                                </div>
                                <div class="vx-usage-hover-body" data-uh-page="session">
                                  <div class="vx-uh-row"><span data-i18n="showcase.desktop.usageHover.contextWindow">Context window</span><strong>38% · 76.2k / 200k</strong></div>
                                  <div class="vx-uh-bar"><span style="width:38%"></span></div>
                                  <div class="vx-uh-grid">
                                    <div><small data-i18n="showcase.desktop.usage.input">Input</small><b>48.4k</b></div>
                                    <div><small data-i18n="showcase.desktop.usage.cacheRead">Cache read</small><b>23.3k</b></div>
                                    <div><small data-i18n="showcase.desktop.usage.output">Output</small><b>4.5k</b></div>
                                  </div>
                                </div>
                                <div class="vx-usage-hover-body" data-uh-page="context" hidden>
                                  <div class="vx-uh-mapbar">
                                    <i style="width:22%;background:#3b82f6"></i>
                                    <i style="width:34%;background:#22c55e"></i>
                                    <i style="width:28%;background:#a855f7"></i>
                                    <i style="width:16%;background:#f59e0b"></i>
                                  </div>
                                  <div class="vx-uh-maprows">
                                    <div><span><b style="background:#3b82f6"></b>System &amp; tools</span><strong>16.8k</strong></div>
                                    <div><span><b style="background:#22c55e"></b>Workspace files</span><strong>25.9k</strong></div>
                                    <div><span><b style="background:#a855f7"></b>Messages</span><strong>21.3k</strong></div>
                                    <div><span><b style="background:#f59e0b"></b>Reasoning</span><strong>12.2k</strong></div>
                                  </div>
                                </div>
                                <div class="vx-usage-hover-body" data-uh-page="quota" hidden>
                                  <div class="vx-uh-qhead"><span>Codex · Pro</span><span class="vx-uh-live" data-i18n="showcase.desktop.usage.quotaLive">Live</span></div>
                                  <div class="vx-uh-row"><span data-i18n="showcase.desktop.usage.quotaSession">5h window</span><strong>78%</strong></div>
                                  <div class="vx-uh-bar is-ok"><span style="width:78%"></span></div>
                                  <div class="vx-uh-row"><span data-i18n="showcase.desktop.usage.quotaWeekly">Weekly</span><strong>64%</strong></div>
                                  <div class="vx-uh-bar is-ok"><span style="width:64%"></span></div>
                                </div>
                                <div class="vx-usage-hover-foot">
                                  <button type="button" data-desktop-action="usage"><i data-lucide="chart-column"></i><span data-i18n="showcase.desktop.usageHover.openUsage">Open usage</span></button>
                                </div>
                              </div>
                            </span>
                          </span>
                        </div>
                      </div>
                    </section>

                    <section class="vx-panel" data-desktop-panel="home">
                      <div class="vx-home">
                        <div class="vx-home-mark">
                          <img src=${vibexMarkTightLight} alt="" />
                          <span>ibex</span>
                        </div>
                        <p class="vx-home-title" data-i18n="showcase.desktop.home.slogan">Start something new</p>
                        <p class="vx-home-sub" data-i18n="showcase.desktop.home.description">Create a fresh session from a project directory or a temporary workspace</p>
                        <div class="vx-home-capsule">
                          <div class="vx-home-agents">
                            <button class="vx-agent-tab is-active" type="button"><img src=${openaiLight} alt="" /><span>Codex</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${claude} alt="" /><span>Claude Code</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${gemini} alt="" /><span>Gemini CLI</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${antigravity} alt="" /><span>Antigravity</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${piLight} alt="" /><span>Pi</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${opencode} alt="" /><span>OpenCode</span></button>
                            <button class="vx-agent-tab" type="button"><img src=${grokLight} alt="" /><span>Grok</span></button>
                          </div>
                          <button class="vx-icon-btn is-sm" type="button" aria-label="Sort agents"><i data-lucide="arrow-down-wide-narrow"></i></button>
                        </div>
                        <div class="vx-home-composer">
                          <div class="vx-home-input">
                            <span class="vx-composer-placeholder"><span class="vx-hint-overlay"><span class="vx-composer-hint" data-i18n="showcase.desktop.home.placeholder">Describe a task, or type / for commands, @ for files, $ for skills</span></span><span data-typed-text></span><span class="vx-caret-blink"></span></span>
                            <span class="vx-composer-side">
                              <button class="vx-icon-btn" type="button" aria-label="Schedule message…"><i data-lucide="clock"></i></button>
                            </span>
                          </div>
                          <div class="vx-home-foot">
                            <div class="vx-composer-left">
                              <button class="vx-icon-btn is-md" type="button" aria-label="Add attachments"><i data-lucide="plus"></i></button>
                            </div>
                            <div class="vx-composer-right">
                              <div class="vx-picker">
                                <button class="vx-chip is-unified" type="button" data-desktop-action="runtime-picker">
                                  <img class="vx-chip-logo" src=${openaiLight} alt="" />
                                  <span data-runtime-label>Agent account / gpt-6-astra</span>
                                  <span class="vx-chip-effort" data-i18n="showcase.desktop.composer.effortMax">Max</span>
                                  <i class="vx-chip-caret" data-lucide="chevron-down"></i>
                                </button>
                                <div class="vx-picker-menu is-docked" data-picker-menu hidden>
                                  <div class="vx-picker-col is-models">
                                    <div class="vx-picker-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.picker.search">Search providers and models</span></div>
                                    <div class="vx-picker-group"><i data-lucide="user-round"></i><span data-i18n="showcase.desktop.picker.agentAccount">Agent account</span><small>1 model</small></div>
                                    <button class="vx-picker-model is-selected" type="button" data-picker-model="agent"><i data-lucide="sparkles"></i><span>gpt-6-astra</span><i class="vx-picker-check" data-lucide="check"></i></button>
                                    <div class="vx-picker-group" data-picker-group="astra" hidden><i data-lucide="database"></i><span>Astra</span><small>1 model</small></div>
                                    <button class="vx-picker-model" type="button" data-picker-model="astra" data-picker-group="astra" hidden><i data-lucide="sparkles"></i><span>gpt-6-astra</span><i class="vx-picker-check" data-lucide="check"></i></button>
                                    <div class="vx-picker-foot"><i data-lucide="settings"></i><span data-i18n="showcase.desktop.picker.configure">Configure Agent</span></div>
                                  </div>
                                  <div class="vx-picker-col is-options">
                                    <div class="vx-picker-opthead"><i data-lucide="sliders-horizontal"></i><span data-i18n="showcase.desktop.picker.runOptions">Run options</span></div>
                                    <div class="vx-picker-optrow">
                                      <small data-i18n="showcase.desktop.home.thinkingDepth">Thinking depth</small>
                                      <span class="vx-picker-optval"><i class="is-effort" data-lucide="brain"></i><span data-i18n="showcase.desktop.composer.effortMax">Max</span></span>
                                    </div>
                                    <div class="vx-picker-optrow">
                                      <small data-i18n="showcase.desktop.home.conversationMode">Conversation mode</small>
                                      <span class="vx-picker-optval"><i class="is-mode" data-lucide="shield-alert"></i><span data-i18n="showcase.desktop.picker.modeFull">Full access</span></span>
                                    </div>
                                    <div class="vx-picker-optrow">
                                      <small data-i18n="showcase.desktop.picker.features">Features</small>
                                      <span class="vx-picker-optval"><i class="is-feature" data-lucide="zap"></i><span data-i18n="showcase.desktop.picker.standard">Standard</span></span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <button class="vx-send-btn is-lg" type="button" aria-label="Create session"><i data-lucide="arrow-up"></i></button>
                            </div>
                          </div>
                        </div>
                        <div class="vx-home-wsrow">
                          <button class="vx-ws-btn is-project" type="button" aria-label="Project directory"><i class="is-lg" data-lucide="folder"></i><span>vibex</span><i class="vx-ws-caret" data-lucide="chevron-down"></i></button>
                          <button class="vx-ws-btn" type="button" aria-label="Workspace location"><i data-lucide="folder"></i><span data-i18n="showcase.desktop.home.local">Local</span><i class="vx-ws-caret" data-lucide="chevron-down"></i></button>
                        </div>
                      </div>
                    </section>

                    <section class="vx-panel" data-desktop-panel="management">
                      <div class="vx-mgmt">
                        <div class="vx-mgmt-side">
                          <div class="vx-mgmt-nav" role="tablist" aria-label="Config Center">
                            <button class="is-active" type="button" role="tab" data-mgmt-tab="agents"><i data-lucide="bot"></i><span data-i18n="showcase.desktop.mgmt.tabAgents">Agent</span></button>
                            <button type="button" role="tab" data-mgmt-tab="providers"><i data-lucide="server"></i><span data-i18n="showcase.desktop.mgmt.tabProviders">Providers</span></button>
                            <button type="button" role="tab" data-mgmt-tab="mcp"><i data-lucide="network"></i><span data-i18n="showcase.desktop.mgmt.tabMcp">MCP</span></button>
                            <button type="button" role="tab" data-mgmt-tab="skills"><i data-lucide="book-open"></i><span data-i18n="showcase.desktop.mgmt.tabSkills">Skills</span></button>
                            <button type="button" role="tab" data-mgmt-tab="prompts"><i data-lucide="file-text"></i><span data-i18n="showcase.desktop.mgmt.tabPrompts">Prompt</span></button>
                          </div>
                          <div class="vx-mgmt-sidebody" data-mgmt-sidebar="agents">
                            <div class="vx-mgmt-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.mgmt.searchAgents">Search Agent</span></div>
                            <div class="vx-mgmt-agents">
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="deepseek-harness">
                                <span class="vx-mgmt-glyph"><img src=${deepseekHarness} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">DeepSeek Harness</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i class="is-on" data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="8"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent is-selected" type="button" data-mgmt-agent="codex">
                                <span class="vx-mgmt-glyph"><img src=${openaiLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Codex</span>
                                    <span class="vx-mgmt-dot" data-mgmt-codex-dot hidden></span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="3" data-mgmt-codex-subtitle></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="claude">
                                <span class="vx-mgmt-glyph"><img src=${claude} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Claude Code</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i class="is-on" data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="2"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="opencode">
                                <span class="vx-mgmt-glyph"><img src=${opencode} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">OpenCode</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notChecked">Not checked</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="pi">
                                <span class="vx-mgmt-glyph"><img src=${piLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Pi</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="1"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="copilot">
                                <span class="vx-mgmt-glyph"><img src=${copilotLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">GitHub Copilot</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="0"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="cursor">
                                <span class="vx-mgmt-glyph"><img src=${cursorLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Cursor</span>
                                    <span class="vx-mgmt-dot" aria-hidden="true"></span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.updateAvailable">Update available</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="gemini">
                                <span class="vx-mgmt-glyph"><img src=${gemini} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Gemini CLI</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i data-lucide="globe"></i><i class="is-on" data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="0"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="antigravity">
                                <span class="vx-mgmt-glyph"><img src=${antigravity} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Google Antigravity</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notChecked">Not checked</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="grok">
                                <span class="vx-mgmt-glyph"><img src=${grokLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Grok Build</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="0"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="zcode">
                                <span class="vx-mgmt-glyph"><img src=${zcodeLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">ZCode</span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-mgmt-count="1"></small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="devin">
                                <span class="vx-mgmt-glyph"><img src=${devinLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Devin CLI</span>
                                    <span class="vx-mgmt-dot" aria-hidden="true"></span>
                                    <span class="vx-mgmt-switch is-on"><span></span></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"><i class="is-on" data-lucide="globe"></i><i data-lucide="monitor"></i></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.updateAvailable">Update available</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="cline">
                                <span class="vx-mgmt-glyph"><img src=${clineLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Cline</span>
                                    <span class="vx-mgmt-plus"><i data-lucide="plus"></i></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notAdded">Not added</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="codebuddy-code">
                                <span class="vx-mgmt-glyph"><img src=${codebuddyCode} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Codebuddy</span>
                                    <span class="vx-mgmt-plus"><i data-lucide="plus"></i></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notAdded">Not added</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="hermes">
                                <span class="vx-mgmt-glyph"><img src=${hermesLight} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Hermes</span>
                                    <span class="vx-mgmt-plus"><i data-lucide="plus"></i></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notAdded">Not added</small>
                                  </span>
                                </span>
                              </button>
                              <button class="vx-mgmt-agent" type="button" data-mgmt-agent="kimi">
                                <span class="vx-mgmt-glyph"><img src=${kimi} alt="" /></span>
                                <span class="vx-mgmt-agent-col">
                                  <span class="vx-mgmt-agent-top">
                                    <span class="vx-mgmt-agent-name">Kimi Code CLI</span>
                                    <span class="vx-mgmt-plus"><i data-lucide="plus"></i></span>
                                  </span>
                                  <span class="vx-mgmt-agent-foot">
                                    <span class="vx-mgmt-tools"></span>
                                    <small data-i18n="showcase.desktop.mgmt.status.notAdded">Not added</small>
                                  </span>
                                </span>
                              </button>
                              <div class="vx-mgmt-add">
                                <span class="vx-mgmt-add-plus"><i data-lucide="plus"></i></span>
                                <span data-i18n="showcase.desktop.mgmt.addCustomAgent">Add custom ACP Agent</span>
                              </div>
                            </div>
                          </div>
                          <div class="vx-mgmt-sidebody" data-mgmt-sidebar="providers" hidden>
                            <div class="vx-mgmt-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.mgmt.searchProviders">Search providers</span></div>
                            <div class="vx-mgmt-prov-list">
                              <button class="vx-mgmt-prov-row is-selected is-gateway" type="button" data-mgmt-prov-item="gateway">
                                <span class="vx-mgmt-glyph"><i data-lucide="server"></i></span>
                                <span class="vx-mgmt-prov-col">
                                  <span class="vx-mgmt-prov-top">
                                    <strong data-i18n="showcase.desktop.mgmt.gatewayTitle">Local Gateway</strong>
                                    <span class="vx-mgmt-gw-pill"><i class="vx-gw-dot"></i><span data-i18n="showcase.desktop.mgmt.gatewayRunning">Running</span></span>
                                  </span>
                                  <small>127.0.0.1:4128 · 3 agents</small>
                                </span>
                              </button>
                              <div class="vx-mgmt-reshead"><span data-i18n="showcase.desktop.mgmt.sharedProviders">Shared Providers</span><span class="vx-mgmt-rescount">3</span></div>
                              <button class="vx-mgmt-prov-row" type="button" data-mgmt-prov-item="openai">
                                <span class="vx-mgmt-glyph"><img src=${openaiLight} alt="" /></span>
                                <span class="vx-mgmt-prov-col">
                                  <span class="vx-mgmt-prov-top"><strong>OpenAI</strong><span class="vx-mgmt-bound-marks"><img src=${openaiLight} alt="" /><img src=${opencode} alt="" /></span></span>
                                  <small>api.openai.com · 4 models</small>
                                </span>
                              </button>
                              <button class="vx-mgmt-prov-row" type="button" data-mgmt-prov-item="anthropic">
                                <span class="vx-mgmt-glyph"><img src=${claude} alt="" /></span>
                                <span class="vx-mgmt-prov-col">
                                  <span class="vx-mgmt-prov-top"><strong>Anthropic</strong><span class="vx-mgmt-bound-marks"><img src=${claude} alt="" /></span></span>
                                  <small>api.anthropic.com · 3 models</small>
                                </span>
                              </button>
                              <button class="vx-mgmt-prov-row" type="button" data-mgmt-prov-item="openrouter">
                                <span class="vx-mgmt-glyph"><i data-lucide="globe-2"></i></span>
                                <span class="vx-mgmt-prov-col">
                                  <span class="vx-mgmt-prov-top"><strong>OpenRouter</strong><span class="vx-mgmt-bound-marks"><img src=${openaiLight} alt="" /><img src=${claude} alt="" /><img src=${piLight} alt="" /></span></span>
                                  <small>openrouter.ai · 8 models</small>
                                </span>
                              </button>
                              <div class="vx-mgmt-reshead"><span data-i18n="showcase.desktop.mgmt.routeGroups">Route groups</span><span class="vx-mgmt-rescount">1</span></div>
                              <button class="vx-mgmt-prov-row" type="button" data-mgmt-prov-item="route-default">
                                <span class="vx-mgmt-glyph"><i data-lucide="route"></i></span>
                                <span class="vx-mgmt-prov-col">
                                  <span class="vx-mgmt-prov-top"><strong>Default coding</strong><span class="vx-mgmt-pill is-default" data-i18n="showcase.desktop.mgmt.routePrimary">Primary route</span></span>
                                  <small>OpenAI → Anthropic · Fallback</small>
                                </span>
                              </button>
                            </div>
                          </div>
                          <div class="vx-mgmt-sidebody" data-mgmt-sidebar="mcp" hidden>
                            <button class="vx-mgmt-import" type="button"><i data-lucide="import"></i><span data-i18n="showcase.desktop.mgmt.importMcp">Import Existing MCP</span></button>
                            <div class="vx-mgmt-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.mgmt.searchMcp">Search MCP</span></div>
                            <div class="vx-mgmt-resources">
                              <div class="vx-mgmt-reshead"><span data-i18n="showcase.desktop.mgmt.mcpResources">MCP RESOURCES</span><span class="vx-mgmt-rescount">3</span></div>
                              <div class="vx-mgmt-emptycard"><strong data-i18n="showcase.desktop.mgmt.noMcp">No MCP servers</strong><small data-i18n="showcase.desktop.mgmt.noMcpDesc">Import or add an MCP server.</small></div>
                            </div>
                          </div>
                          <div class="vx-mgmt-sidebody" data-mgmt-sidebar="prompts" hidden>
                            <div class="vx-mgmt-sidehead">
                              <strong data-i18n="showcase.desktop.mgmt.promptMgmt">Prompt management</strong>
                              <div class="vx-mgmt-sideactions">
                                <button class="vx-icon-btn is-xs" type="button" aria-label="New Prompt"><i data-lucide="plus"></i></button>
                              </div>
                            </div>
                            <div class="vx-mgmt-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.mgmt.searchPrompts">Search Prompts</span></div>
                            <div class="vx-mgmt-resources">
                              <button class="vx-mgmt-resource" type="button">
                                <span class="vx-mgmt-glyph"><i data-lucide="file-text"></i></span>
                                <span class="vx-mgmt-resname"><strong>Review checklist</strong><small>Run the pre-commit review pass</small></span>
                              </button>
                              <button class="vx-mgmt-resource" type="button">
                                <span class="vx-mgmt-glyph"><i data-lucide="file-text"></i></span>
                                <span class="vx-mgmt-resname"><strong>Worktree handoff</strong><small>Summarize a worktree merge</small></span>
                              </button>
                            </div>
                          </div>
                          <div class="vx-mgmt-sidebody" data-mgmt-sidebar="skills" hidden>
                            <button class="vx-mgmt-import" type="button"><i data-lucide="import"></i><span data-i18n="showcase.desktop.mgmt.importSkills">Import Existing Skills</span></button>
                            <div class="vx-mgmt-search"><i data-lucide="search"></i><span data-i18n="showcase.desktop.mgmt.searchSkills">Search Skills</span></div>
                            <div class="vx-mgmt-resources">
                              <div class="vx-mgmt-reshead"><span data-i18n="showcase.desktop.mgmt.skillsTitle">SKILLS</span><span class="vx-mgmt-rescount">0</span></div>
                              <div class="vx-mgmt-emptycard"><strong data-i18n="showcase.desktop.mgmt.noSkills">No Skills</strong><small data-i18n="showcase.desktop.mgmt.noSkillsDesc">Import or add a reusable Skill.</small></div>
                            </div>
                          </div>
                        </div>
                        <div class="vx-mgmt-main" data-mgmt-detail>
                          <div class="vx-mgmt-pane is-active" data-mgmt-pane="agents">
                            <div class="vx-mgmt-headrow">
                              <span class="vx-mgmt-glyph is-lg" data-mgmt-logo><img src=${openaiLight} alt="" /></span>
                              <div><strong data-mgmt-name>Codex</strong><small data-mgmt-desc>Codex connected through ACP</small></div>
                              <span class="vx-mgmt-pill" data-mgmt-pill data-i18n="showcase.desktop.mgmt.available">Available</span>
                            </div>
                            <div class="vx-mgmt-card">
                              <div class="vx-mgmt-cardhead">
                                <span class="vx-mgmt-iconbox"><i data-lucide="download"></i></span>
                                <div><strong data-i18n="showcase.desktop.mgmt.installation">Agent installation</strong><small data-i18n="showcase.desktop.mgmt.managedRuntime">Vibex-managed runtime</small></div>
                              </div>
                              <div class="vx-mgmt-statusrow">
                                <span class="vx-mgmt-tag" data-i18n="showcase.desktop.mgmt.installed">Installed</span>
                                <span class="vx-mgmt-ver-group">
                                  <span class="vx-mgmt-ver" data-mgmt-version>v0.4.2</span>
                                  <span class="vx-mgmt-ver is-update" data-mgmt-available data-i18n="showcase.desktop.mgmt.availableVersion" hidden>Available: v0.4.3</span>
                                </span>
                              </div>
                              <div class="vx-mgmt-actions">
                                <button class="vx-mgmt-btn is-icon" type="button" data-mgmt-check aria-label="Check for updates"><i class="vx-mgmt-btn-icon" data-lucide="search"></i><i class="vx-mgmt-btn-loader" data-lucide="loader-circle" hidden></i></button>
                                <button class="vx-mgmt-btn is-icon is-primary" type="button" data-mgmt-upgrade aria-label="Upgrade" hidden><i data-lucide="arrow-up"></i></button>
                                <button class="vx-mgmt-btn is-icon is-danger" type="button" aria-label="Uninstall"><i data-lucide="trash-2"></i></button>
                              </div>
                            </div>
                            <div class="vx-mgmt-card">
                              <div class="vx-mgmt-cardhead">
                                <span class="vx-mgmt-iconbox"><i data-lucide="shield-alert"></i></span>
                                <div><strong data-i18n="showcase.desktop.mgmt.nativeCredentials">Native credentials</strong><small data-i18n="showcase.desktop.mgmt.nativeCredentialsDesc">Sign in with authentication methods reported by this Agent.</small></div>
                              </div>
                              <div class="vx-mgmt-statusrow is-head">
                                <div class="vx-mgmt-statuscol">
                                  <span class="vx-mgmt-tag" data-i18n="showcase.desktop.mgmt.signedIn">Signed in</span>
                                  <small data-i18n="showcase.desktop.mgmt.sharedAccount">Agent-native account · shared with the external Agent CLI</small>
                                </div>
                                <div class="vx-mgmt-iconactions">
                                  <button class="vx-mgmt-btn is-icon" type="button" aria-label="Refresh methods"><i data-lucide="rotate-ccw"></i></button>
                                  <button class="vx-mgmt-btn is-icon" type="button" aria-label="Refresh models"><i data-lucide="brain"></i></button>
                                  <button class="vx-mgmt-btn is-icon" type="button" aria-label="Re-authenticate"><i data-lucide="pencil"></i></button>
                                  <button class="vx-mgmt-btn is-icon is-danger" type="button" aria-label="Sign out"><i data-lucide="external-link"></i></button>
                                </div>
                              </div>
                              <div class="vx-mgmt-banner"><i data-lucide="circle-check"></i><span data-i18n="showcase.desktop.mgmt.nativeSignedInBanner">Native credentials are signed in; sign out or re-authenticate to change them</span></div>
                            </div>
                            <div class="vx-mgmt-card" data-mgmt-providers>
                              <div class="vx-mgmt-cardhead">
                                <span class="vx-mgmt-iconbox"><i data-lucide="database"></i></span>
                                <div><strong data-i18n="showcase.desktop.mgmt.providerConfig">Model provider configuration</strong><small data-i18n="showcase.desktop.mgmt.providerConfigDesc">Configure credentials and models for external model services</small></div>
                              </div>
                              <div class="vx-mgmt-countrow">
                                <span class="vx-mgmt-count" data-provider-count data-mgmt-count="3"></span>
                                <div class="vx-mgmt-iconactions">
                                  <button class="vx-mgmt-btn is-icon" type="button" aria-label="Import existing config"><img class="vx-img-icon" src=${importIcon} alt="" /></button>
                                  <button class="vx-mgmt-btn is-icon is-primary" type="button" data-mgmt-add-config aria-label="Add config"><i data-lucide="plus"></i></button>
                                </div>
                              </div>
                              <div class="vx-mgmt-provider is-selected">
                                <span class="vx-mgmt-grip"><i data-lucide="grip-vertical"></i></span>
                                <span class="vx-mgmt-profile-glyph"><img src=${openaiLight} alt="" /></span>
                                <div class="vx-mgmt-profile-name"><strong>OpenAI<span class="vx-mgmt-pill is-default" data-i18n="showcase.desktop.mgmt.default">Default</span></strong><small>api.openai.com · <span data-mgmt-models="4"></span></small></div>
                                <span class="vx-mgmt-profile-actions"><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i></span>
                              </div>
                              <div class="vx-mgmt-provider">
                                <span class="vx-mgmt-grip"><i data-lucide="grip-vertical"></i></span>
                                <span class="vx-mgmt-profile-glyph"><i data-lucide="sparkles"></i></span>
                                <div class="vx-mgmt-profile-name"><strong>Azure OpenAI</strong><small>azure.openai.example · <span data-mgmt-models="2"></span></small></div>
                                <span class="vx-mgmt-profile-actions"><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i></span>
                              </div>
                              <div class="vx-mgmt-provider">
                                <span class="vx-mgmt-grip"><i data-lucide="grip-vertical"></i></span>
                                <span class="vx-mgmt-profile-glyph"><i data-lucide="globe-2"></i></span>
                                <div class="vx-mgmt-profile-name"><strong>OpenRouter</strong><small>openrouter.ai · <span data-mgmt-models="8"></span></small></div>
                                <span class="vx-mgmt-profile-actions"><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i></span>
                              </div>
                              <div class="vx-mgmt-provider" data-provider-row="astra" hidden>
                                <span class="vx-mgmt-grip"><i data-lucide="grip-vertical"></i></span>
                                <span class="vx-mgmt-profile-glyph"><i data-lucide="sparkles"></i></span>
                                <div class="vx-mgmt-profile-name"><strong>Astra</strong><small data-provider-host>astra.example.com · <span data-mgmt-models="1"></span></small></div>
                                <span class="vx-mgmt-profile-actions"><i data-lucide="pencil"></i><i data-lucide="copy"></i><i data-lucide="activity"></i></span>
                              </div>
                            </div>
                            <div class="vx-mgmt-upgrading" data-mgmt-upgrading hidden>
                              <span class="vx-mgmt-upglyph"><i data-lucide="loader-circle"></i></span>
                              <div><strong data-i18n="showcase.desktop.mgmt.upgradingTitle">Upgrading Agent</strong><small data-i18n="showcase.desktop.mgmt.upgradingDesc">The verified runtime is being prepared before the new version is enabled.</small></div>
                            </div>
                          </div>
                          <div class="vx-mgmt-pane" data-mgmt-pane="providers" hidden>
                            <div class="vx-mgmt-prov-view" data-mgmt-prov-view="gateway">
                              <div class="vx-mgmt-headrow">
                                <span class="vx-mgmt-glyph is-lg"><i data-lucide="server"></i></span>
                                <div><strong data-i18n="showcase.desktop.mgmt.gatewayTitle">Local Gateway</strong><small data-i18n="showcase.desktop.mgmt.gatewayDesc">Expose shared providers and route groups over one local OpenAI-compatible endpoint</small></div>
                                <span class="vx-mgmt-gw-pill is-lg"><i class="vx-gw-dot"></i><span data-i18n="showcase.desktop.mgmt.gatewayRunning">Running</span></span>
                              </div>
                              <div class="vx-mgmt-gw-tabs">
                                <button class="is-active" type="button" data-gw-tab="overview" data-i18n="showcase.desktop.mgmt.gatewayOverview">Overview</button>
                                <button type="button" data-gw-tab="routing" data-i18n="showcase.desktop.mgmt.gatewayRouting">Routing</button>
                                <button type="button" data-gw-tab="keys" data-i18n="showcase.desktop.mgmt.gatewayKeys">Keys</button>
                              </div>
                              <div class="vx-mgmt-gw-page" data-gw-page="overview">
                                <div class="vx-mgmt-card">
                                  <div class="vx-mgmt-cardhead">
                                    <span class="vx-mgmt-iconbox"><i data-lucide="globe"></i></span>
                                    <div><strong data-i18n="showcase.desktop.mgmt.listenAddr">Listen address</strong><small>http://127.0.0.1:4128/v1</small></div>
                                    <span class="vx-mgmt-tag">OpenAI · Anthropic</span>
                                  </div>
                                  <div class="vx-mgmt-gw-grid">
                                    <div class="vx-mgmt-gw-stat"><small data-i18n="showcase.desktop.mgmt.sharedProviders">Shared Providers</small><strong>3</strong></div>
                                    <div class="vx-mgmt-gw-stat"><small data-i18n="showcase.desktop.mgmt.routeGroups">Route groups</small><strong>1</strong></div>
                                    <div class="vx-mgmt-gw-stat"><small data-i18n="showcase.desktop.mgmt.boundAgents">Bound agents</small><strong>3</strong></div>
                                  </div>
                                </div>
                                <div class="vx-mgmt-card">
                                  <div class="vx-mgmt-cardhead">
                                    <span class="vx-mgmt-iconbox"><i data-lucide="bot"></i></span>
                                    <div><strong data-i18n="showcase.desktop.mgmt.boundAgents">Bound agents</strong><small>Codex · Claude Code · OpenCode</small></div>
                                  </div>
                                  <div class="vx-mgmt-bound-list">
                                    <span class="vx-mgmt-bound-chip"><img src=${openaiLight} alt="" /><span>Codex</span><em>Default coding</em></span>
                                    <span class="vx-mgmt-bound-chip"><img src=${claude} alt="" /><span>Claude Code</span><em>Anthropic</em></span>
                                    <span class="vx-mgmt-bound-chip"><img src=${opencode} alt="" /><span>OpenCode</span><em>OpenAI</em></span>
                                  </div>
                                </div>
                              </div>
                              <div class="vx-mgmt-gw-page" data-gw-page="routing" hidden>
                                <div class="vx-mgmt-card">
                                  <div class="vx-mgmt-cardhead">
                                    <span class="vx-mgmt-iconbox"><i data-lucide="route"></i></span>
                                    <div><strong>Default coding</strong><small>gpt-6-astra → claude-sonnet-4.5</small></div>
                                    <span class="vx-mgmt-pill is-default" data-i18n="showcase.desktop.mgmt.routePrimary">Primary route</span>
                                  </div>
                                  <div class="vx-mgmt-status">Automatic failover across OpenAI, Anthropic and OpenRouter with per-model alias mapping.</div>
                                </div>
                              </div>
                              <div class="vx-mgmt-gw-page" data-gw-page="keys" hidden>
                                <div class="vx-mgmt-card">
                                  <div class="vx-mgmt-cardhead">
                                    <span class="vx-mgmt-iconbox"><i data-lucide="key-round"></i></span>
                                    <div><strong>Local client keys</strong><small>vbx_gw_••••••••8f2c · Loopback only</small></div>
                                  </div>
                                  <div class="vx-mgmt-status">Scoped to 127.0.0.1. External tools can call the gateway without exposing upstream provider keys.</div>
                                </div>
                              </div>
                            </div>
                            <div class="vx-mgmt-prov-view" data-mgmt-prov-view="provider" hidden>
                              <div class="vx-mgmt-headrow">
                                <span class="vx-mgmt-glyph is-lg" data-prov-detail-glyph><img src=${openaiLight} alt="" /></span>
                                <div><strong data-prov-detail-name>OpenAI</strong><small data-prov-detail-url>https://api.openai.com/v1</small></div>
                                <span class="vx-mgmt-pill" data-i18n="showcase.desktop.mgmt.available">Available</span>
                              </div>
                              <div class="vx-mgmt-card">
                                <div class="vx-mgmt-cardhead">
                                  <span class="vx-mgmt-iconbox"><i data-lucide="sparkles"></i></span>
                                  <div><strong data-i18n="showcase.desktop.mgmt.models">Models</strong><small data-prov-detail-models>gpt-6-astra · gpt-5.1 · gpt-5-mini · o3</small></div>
                                </div>
                                <div class="vx-mgmt-status" data-prov-detail-note>Shared credentials managed once and bound directly to enabled Agents or routed through Local Gateway.</div>
                              </div>
                            </div>
                          </div>
                          <div class="vx-mgmt-pane" data-mgmt-pane="mcp" hidden>
                            <div class="vx-mgmt-empty">
                              <div class="vx-mgmt-emptybox"><strong data-i18n="showcase.desktop.mgmt.noMcpSelection">No MCP server selected</strong><small data-i18n="showcase.desktop.mgmt.noMcpSelectionDesc">Select or import a server to manage Agent enablement.</small></div>
                            </div>
                          </div>
                          <div class="vx-mgmt-pane" data-mgmt-pane="skills" hidden>
                            <div class="vx-mgmt-empty">
                              <div class="vx-mgmt-emptybox"><strong data-i18n="showcase.desktop.mgmt.noSkillSelection">No Skill selected</strong><small data-i18n="showcase.desktop.mgmt.noSkillSelectionDesc">Select or import a Skill to manage Agent enablement.</small></div>
                            </div>
                          </div>
                          <div class="vx-mgmt-pane" data-mgmt-pane="prompts" hidden>
                            <div class="vx-mgmt-card">
                              <div class="vx-mgmt-cardhead">
                                <span class="vx-mgmt-iconbox"><i data-lucide="file-text"></i></span>
                                <div><strong>Review checklist</strong><small>Run the pre-commit review pass</small></div>
                                <span class="vx-mgmt-count">2 agents</span>
                              </div>
                              <div class="vx-mgmt-status">Review the diff, list the risky hunks, then summarize the verification you ran.</div>
                            </div>
                          </div>
                          <div class="vx-mgmt-modal" data-provider-editor hidden>
                            <div class="vx-mgmt-modal-card">
                              <button class="vx-icon-btn is-sm vx-mgmt-modal-close" type="button" data-editor-close aria-label="Close dialog"><i data-lucide="x"></i></button>
                              <div class="vx-mgmt-modal-head">
                                <strong data-i18n="showcase.desktop.mgmt.addConfig">Add config</strong>
                                <small>Configure credentials and models for external model services.</small>
                              </div>
                              <div class="vx-mgmt-modal-body">
                                <div class="vx-mgmt-editor-row">
                                  <label data-i18n="showcase.desktop.mgmt.providerName">Provider name</label>
                                  <div class="vx-mgmt-editor-input" data-editor="name"><span class="vx-caret-blink"></span><span class="vx-composer-hint" data-i18n="showcase.desktop.mgmt.profileNamePlaceholder">Profile name</span><span data-editor-text="name"></span></div>
                                </div>
                                <div class="vx-mgmt-editor-row">
                                  <label data-i18n="showcase.desktop.mgmt.apiKey">API Key</label>
                                  <div class="vx-mgmt-editor-input" data-editor="key"><span class="vx-caret-blink"></span><span class="vx-composer-hint">sk-…</span><span data-editor-text="key"></span></div>
                                </div>
                                <div class="vx-mgmt-editor-row">
                                  <label data-i18n="showcase.desktop.mgmt.requestUrl">Default API request URL</label>
                                  <div class="vx-mgmt-editor-input" data-editor="url"><span class="vx-caret-blink"></span><span class="vx-composer-hint">https://provider.example/v1</span><span data-editor-text="url"></span></div>
                                </div>
                                <div class="vx-mgmt-editor-row">
                                  <label data-i18n="showcase.desktop.mgmt.models">Models</label>
                                  <div class="vx-mgmt-model-add">
                                    <div class="vx-mgmt-editor-input" data-editor="model"><span class="vx-caret-blink"></span><span class="vx-composer-hint" data-i18n="showcase.desktop.mgmt.modelId">Model id</span><span data-editor-text="model"></span></div>
                                    <button class="vx-mgmt-btn" type="button" data-editor-add><i data-lucide="plus"></i><span data-i18n="showcase.desktop.mgmt.add">Add</span></button>
                                  </div>
                                  <div class="vx-mgmt-model-list" data-editor-models></div>
                                </div>
                              </div>
                              <div class="vx-mgmt-editor-foot">
                                <button class="vx-mgmt-btn" type="button" data-editor-close><span data-i18n="showcase.desktop.mgmt.cancel">Cancel</span></button>
                                <button class="vx-mgmt-btn is-primary" type="button" data-editor-create><i data-lucide="check"></i><span data-i18n="showcase.desktop.mgmt.create">Create</span></button>
                              </div>
                            </div>
                          </div>
                          <div class="vx-mgmt-toast" data-mgmt-toast hidden><i data-lucide="circle-check"></i><span></span></div>
                        </div>
                      </div>
                    </section>

                    <section class="vx-panel" data-desktop-panel="repohub">
                      <div class="vx-repohub" data-repohub-root></div>
                    </section>

                    <section class="vx-panel" data-desktop-panel="usage">
                      <div class="vx-usage">
                        <div class="vx-usage-toolbar">
                          <div class="vx-usage-range">
                            <button type="button" data-i18n="showcase.desktop.usage.today">Today</button>
                            <button class="is-active" type="button" data-i18n="showcase.desktop.usage.days7">7 days</button>
                            <button type="button" data-i18n="showcase.desktop.usage.days30">30 days</button>
                            <button type="button" data-i18n="showcase.desktop.usage.all">All</button>
                          </div>
                          <span class="vx-usage-spacer"></span>
                          <div class="vx-usage-picker">
                            <button class="vx-usage-filter" type="button" data-usage-filter="agent"><i data-lucide="bot"></i><span data-usage-agent-label>Agent</span><i data-lucide="chevron-down"></i></button>
                            <div class="vx-usage-menu" data-usage-menu hidden>
                              <button class="vx-usage-option is-selected" type="button" data-usage-agent="all"><span data-i18n="showcase.desktop.usage.allAgent">All Agent</span><i class="vx-picker-check" data-lucide="check"></i></button>
                              <button class="vx-usage-option" type="button" data-usage-agent="claude"><span>Claude Code</span><i class="vx-picker-check" data-lucide="check"></i></button>
                              <button class="vx-usage-option" type="button" data-usage-agent="codex"><span>Codex</span><i class="vx-picker-check" data-lucide="check"></i></button>
                              <button class="vx-usage-option" type="button" data-usage-agent="gemini"><span>Gemini CLI</span><i class="vx-picker-check" data-lucide="check"></i></button>
                              <button class="vx-usage-option" type="button" data-usage-agent="copilot"><span>GitHub Copilot</span><i class="vx-picker-check" data-lucide="check"></i></button>
                            </div>
                          </div>
                          <button class="vx-usage-filter" type="button"><i data-lucide="database"></i><span data-i18n="showcase.desktop.usage.provider">Model provider</span><i data-lucide="chevron-down"></i></button>
                          <button class="vx-usage-filter" type="button"><i data-lucide="sparkles"></i><span data-i18n="showcase.desktop.usage.model">Model</span><i data-lucide="chevron-down"></i></button>
                          <button class="vx-usage-filter" type="button"><i data-lucide="folder"></i><span data-i18n="showcase.desktop.usage.project">Project</span><i data-lucide="chevron-down"></i></button>
                          <button class="vx-usage-filter" type="button"><i data-lucide="message-square"></i><span data-i18n="showcase.desktop.usage.session">Session</span><i data-lucide="chevron-down"></i></button>
                        </div>
                        <div class="vx-usage-scroll">
                          <div class="vx-usage-summary" data-usage-summary>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="cpu"></i><span data-i18n="showcase.desktop.usage.totalTokens">Total tokens</span></span><strong data-usage-metric="tokens">55.26B</strong></div>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="inbox"></i><span data-i18n="showcase.desktop.usage.turns">Turns</span></span><strong data-usage-metric="turns">38,520</strong></div>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="arrow-down"></i><span data-i18n="showcase.desktop.usage.input">Input</span></span><strong data-usage-metric="input">38.88B</strong></div>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="arrow-up"></i><span data-i18n="showcase.desktop.usage.output">Output</span></span><strong data-usage-metric="output">6.93B</strong></div>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="hard-drive"></i><span data-i18n="showcase.desktop.usage.cachedRead">Cached read</span></span><strong data-usage-metric="cached">9.45B</strong></div>
                            <div class="vx-usage-metric"><span class="vx-usage-mlabel"><i data-lucide="chart-pie"></i><span data-i18n="showcase.desktop.usage.cacheHitRate">Cache hit rate</span></span><strong data-usage-metric="hitRate">62%</strong></div>
                          </div>
                          <div class="vx-usage-trend">
                            <div class="vx-usage-trendhead">
                              <strong data-i18n="showcase.desktop.usage.trend">Usage trend</strong>
                              <div class="vx-usage-seg" data-usage-seg>
                                <button class="is-active" type="button" data-usage-view="bars"><i data-lucide="chart-pie"></i><span data-i18n="showcase.desktop.usage.trendTab">Trend</span></button>
                                <button type="button" data-usage-view="heatmap"><i data-lucide="layout-dashboard"></i><span data-i18n="showcase.desktop.usage.heatmap">Heatmap</span></button>
                                <button type="button" data-usage-view="models"><i data-lucide="chart-pie"></i><span data-i18n="showcase.desktop.usage.models">Models</span></button>
                              </div>
                            </div>
                            <div class="vx-usage-chart" data-usage-page="bars">
                              <svg viewBox="0 0 640 176" preserveAspectRatio="none" aria-hidden="true">
                                <line x1="48" y1="12" x2="640" y2="12" class="vx-chart-grid" />
                                <line x1="48" y1="56" x2="640" y2="56" class="vx-chart-grid" />
                                <line x1="48" y1="100" x2="640" y2="100" class="vx-chart-grid" />
                                <line x1="48" y1="144" x2="640" y2="144" class="vx-chart-grid" />
                                <g class="vx-chart-bars">
                                  <g data-usage-bar="0"><rect x="62" y="76" width="16" height="68" fill="#00c950" /><rect x="62" y="52" width="16" height="24" fill="#00a63e" /><rect x="62" y="40" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="1"><rect x="100" y="92" width="16" height="52" fill="#00c950" /><rect x="100" y="70" width="16" height="22" fill="#00a63e" /><rect x="100" y="58" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="2"><rect x="138" y="60" width="16" height="84" fill="#00c950" /><rect x="138" y="34" width="16" height="26" fill="#00a63e" /><rect x="138" y="22" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="3"><rect x="176" y="104" width="16" height="40" fill="#00c950" /><rect x="176" y="86" width="16" height="18" fill="#00a63e" /><rect x="176" y="78" width="16" height="8" fill="#008236" /></g>
                                  <g data-usage-bar="4"><rect x="214" y="48" width="16" height="96" fill="#00c950" /><rect x="214" y="22" width="16" height="26" fill="#00a63e" /><rect x="214" y="12" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="5"><rect x="252" y="84" width="16" height="60" fill="#00c950" /><rect x="252" y="62" width="16" height="22" fill="#00a63e" /><rect x="252" y="52" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="6"><rect x="290" y="68" width="16" height="76" fill="#00c950" /><rect x="290" y="44" width="16" height="24" fill="#00a63e" /><rect x="290" y="32" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="7"><rect x="328" y="96" width="16" height="48" fill="#00c950" /><rect x="328" y="76" width="16" height="20" fill="#00a63e" /><rect x="328" y="66" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="8"><rect x="366" y="56" width="16" height="88" fill="#00c950" /><rect x="366" y="30" width="16" height="26" fill="#00a63e" /><rect x="366" y="18" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="9"><rect x="404" y="88" width="16" height="56" fill="#00c950" /><rect x="404" y="66" width="16" height="22" fill="#00a63e" /><rect x="404" y="56" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="10"><rect x="442" y="72" width="16" height="72" fill="#00c950" /><rect x="442" y="48" width="16" height="24" fill="#00a63e" /><rect x="442" y="38" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="11"><rect x="480" y="100" width="16" height="44" fill="#00c950" /><rect x="480" y="82" width="16" height="18" fill="#00a63e" /><rect x="480" y="74" width="16" height="8" fill="#008236" /></g>
                                  <g data-usage-bar="12"><rect x="518" y="64" width="16" height="80" fill="#00c950" /><rect x="518" y="40" width="16" height="24" fill="#00a63e" /><rect x="518" y="28" width="16" height="12" fill="#008236" /></g>
                                  <g data-usage-bar="13"><rect x="556" y="80" width="16" height="64" fill="#00c950" /><rect x="556" y="58" width="16" height="22" fill="#00a63e" /><rect x="556" y="48" width="16" height="10" fill="#008236" /></g>
                                  <g data-usage-bar="14"><rect x="594" y="52" width="16" height="92" fill="#00c950" /><rect x="594" y="28" width="16" height="24" fill="#00a63e" /><rect x="594" y="16" width="16" height="12" fill="#008236" /></g>
                                </g>
                                <g class="vx-chart-axis">
                                  <text x="42" y="16" text-anchor="end">4.0B</text>
                                  <text x="42" y="60" text-anchor="end">3.0B</text>
                                  <text x="42" y="104" text-anchor="end">2.0B</text>
                                  <text x="42" y="148" text-anchor="end">1.0B</text>
                                </g>
                              </svg>
                              <div class="vx-usage-legend">
                                <button class="is-active" type="button"><span class="vx-usage-dot" style="background:#00c950"></span><span data-i18n="showcase.desktop.usage.total">Total</span></button>
                                <button class="is-active" type="button"><span class="vx-usage-dot" style="background:#00a63e"></span><span data-i18n="showcase.desktop.usage.input">Input</span></button>
                                <button class="is-active" type="button"><span class="vx-usage-dot" style="background:#008236"></span><span data-i18n="showcase.desktop.usage.output">Output</span></button>
                                <button class="is-active" type="button"><span class="vx-usage-dot" style="background:#016630"></span><span data-i18n="showcase.desktop.usage.cache">Cache</span></button>
                              </div>
                            </div>
                            <div class="vx-usage-heatmap" data-usage-page="heatmap" hidden>
                              <div class="vx-heat-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                              <div class="vx-usage-heatgrid">
                                <span style="--h:0.46"></span><span style="--h:0.08"></span><span style="--h:0.62"></span><span style="--h:0.73"></span><span style="--h:0.21"></span><span style="--h:0.13"></span><span style="--h:0.08"></span><span style="--h:0.59"></span><span style="--h:0.14"></span><span style="--h:0.45"></span><span style="--h:0.62"></span><span style="--h:0.24"></span><span style="--h:0.8"></span>
                                <span style="--h:0.06"></span><span style="--h:0.6"></span><span style="--h:0.63"></span><span style="--h:0.44"></span><span style="--h:0.34"></span><span style="--h:0.6"></span><span style="--h:0.87"></span><span style="--h:0.46"></span><span style="--h:0.09"></span><span style="--h:0.08"></span><span style="--h:0.09"></span><span style="--h:0.54"></span><span style="--h:0.25"></span>
                                <span style="--h:0.19"></span><span style="--h:0.6"></span><span style="--h:0.16"></span><span style="--h:0.11"></span><span style="--h:0.89"></span><span style="--h:0.37"></span><span style="--h:0.64"></span><span style="--h:0.05"></span><span style="--h:0.27"></span><span style="--h:0.19"></span><span style="--h:0.79"></span><span style="--h:0.55"></span><span style="--h:0.84"></span>
                                <span style="--h:0.09"></span><span style="--h:0.27"></span><span style="--h:0.42"></span><span style="--h:0.25"></span><span style="--h:0.85"></span><span style="--h:0.06"></span><span style="--h:0.14"></span><span style="--h:0.56"></span><span style="--h:0.11"></span><span style="--h:0.86"></span><span style="--h:0.96"></span><span style="--h:0.16"></span><span style="--h:0.58"></span>
                                <span style="--h:0.15"></span><span style="--h:0.12"></span><span style="--h:0.44"></span><span style="--h:0.78"></span><span style="--h:0.24"></span><span style="--h:0.96"></span><span style="--h:0.15"></span><span style="--h:0.49"></span><span style="--h:0.58"></span><span style="--h:0.58"></span><span style="--h:0.1"></span><span style="--h:0.19"></span><span style="--h:0.95"></span>
                                <span style="--h:0.21"></span><span style="--h:0.98"></span><span style="--h:0.12"></span><span style="--h:0.16"></span><span style="--h:0.48"></span><span style="--h:0.34"></span><span style="--h:0.18"></span><span style="--h:0.25"></span><span style="--h:0.38"></span><span style="--h:0.1"></span><span style="--h:0.89"></span><span style="--h:0.33"></span><span style="--h:0.08"></span>
                                <span style="--h:0.35"></span><span style="--h:0.08"></span><span style="--h:0.14"></span><span style="--h:0.19"></span><span style="--h:0.72"></span><span style="--h:0.15"></span><span style="--h:0.07"></span><span style="--h:0.87"></span><span style="--h:0.4"></span><span style="--h:0.5"></span><span style="--h:0.11"></span><span style="--h:0.32"></span><span style="--h:0.62"></span>
                                <span style="--h:0.73"></span><span style="--h:0.28"></span><span style="--h:0.77"></span><span style="--h:0.12"></span><span style="--h:0.27"></span><span style="--h:0.19"></span><span style="--h:0.42"></span><span style="--h:0.21"></span><span style="--h:0.95"></span><span style="--h:0.98"></span><span style="--h:0.49"></span><span style="--h:0.25"></span><span style="--h:0.21"></span>
                                <span style="--h:0.45"></span><span style="--h:0.17"></span><span style="--h:0.31"></span><span style="--h:1.0"></span><span style="--h:0.38"></span><span style="--h:0.09"></span><span style="--h:0.87"></span><span style="--h:0.39"></span><span style="--h:0.14"></span><span style="--h:0.41"></span><span style="--h:0.19"></span><span style="--h:0.08"></span><span style="--h:0.37"></span>
                                <span style="--h:0.07"></span><span style="--h:0.77"></span><span style="--h:0.35"></span><span style="--h:0.35"></span><span style="--h:0.43"></span><span style="--h:0.16"></span><span style="--h:0.11"></span><span style="--h:0.52"></span><span style="--h:0.39"></span><span style="--h:0.12"></span><span style="--h:1.0"></span><span style="--h:0.08"></span><span style="--h:0.19"></span>
                                <span style="--h:0.96"></span><span style="--h:0.24"></span><span style="--h:0.63"></span><span style="--h:0.7"></span><span style="--h:0.45"></span><span style="--h:0.52"></span><span style="--h:0.68"></span><span style="--h:0.07"></span><span style="--h:0.13"></span><span style="--h:0.14"></span><span style="--h:0.5"></span><span style="--h:0.52"></span><span style="--h:0.43"></span>
                                <span style="--h:0.47"></span><span style="--h:0.27"></span><span style="--h:0.17"></span><span style="--h:0.52"></span><span style="--h:0.59"></span><span style="--h:0.2"></span><span style="--h:0.18"></span><span style="--h:0.86"></span><span style="--h:0.6"></span><span style="--h:0.07"></span><span style="--h:0.42"></span><span style="--h:0.67"></span><span style="--h:0.76"></span>
                                <span style="--h:0.07"></span><span style="--h:0.67"></span><span style="--h:0.36"></span><span style="--h:0.19"></span><span style="--h:0.99"></span><span style="--h:0.67"></span><span style="--h:0.16"></span><span style="--h:0.43"></span><span style="--h:0.67"></span><span style="--h:0.52"></span><span style="--h:0.48"></span><span style="--h:0.96"></span><span style="--h:0.17"></span>
                                <span style="--h:0.28"></span><span style="--h:0.51"></span><span style="--h:0.08"></span><span style="--h:0.42"></span><span style="--h:0.78"></span><span style="--h:0.55"></span><span style="--h:0.86"></span><span style="--h:0.73"></span><span style="--h:0.75"></span><span style="--h:0.78"></span><span style="--h:0.12"></span><span style="--h:0.53"></span><span style="--h:0.58"></span>
                                <span style="--h:0.34"></span><span style="--h:0.16"></span><span style="--h:0.19"></span><span style="--h:0.38"></span><span style="--h:0.62"></span><span style="--h:0.22"></span><span style="--h:0.53"></span><span style="--h:0.41"></span><span style="--h:0.53"></span><span style="--h:0.3"></span><span style="--h:0.27"></span><span style="--h:0.11"></span><span style="--h:0.9"></span>
                                <span style="--h:0.88"></span><span style="--h:0.34"></span><span style="--h:0.09"></span><span style="--h:0.34"></span><span style="--h:0.57"></span><span style="--h:0.25"></span><span style="--h:0.43"></span><span style="--h:0.49"></span><span style="--h:0.13"></span><span style="--h:0.53"></span><span style="--h:0.64"></span><span style="--h:0.51"></span><span style="--h:0.05"></span>
                                <span style="--h:0.12"></span><span style="--h:0.47"></span><span style="--h:0.36"></span><span style="--h:0.15"></span><span style="--h:0.26"></span><span style="--h:0.45"></span><span style="--h:0.64"></span><span style="--h:0.11"></span><span style="--h:0.19"></span><span style="--h:0.21"></span><span style="--h:0.18"></span><span style="--h:0.4"></span><span style="--h:0.7"></span>
                                <span style="--h:0.44"></span><span style="--h:0.88"></span><span style="--h:0.58"></span><span style="--h:0.59"></span><span style="--h:0.92"></span><span style="--h:0.26"></span><span style="--h:0.15"></span><span style="--h:0.58"></span><span style="--h:0.52"></span><span style="--h:0.09"></span><span style="--h:0.1"></span><span style="--h:0.23"></span><span style="--h:0.15"></span>
                                <span style="--h:0.47"></span><span style="--h:0.34"></span><span style="--h:0.25"></span><span style="--h:0.43"></span><span style="--h:0.37"></span><span style="--h:0.93"></span><span style="--h:0.2"></span><span style="--h:0.39"></span><span style="--h:0.99"></span><span style="--h:0.39"></span><span style="--h:0.35"></span><span style="--h:0.08"></span><span style="--h:0.21"></span>
                                <span style="--h:0.37"></span><span style="--h:0.24"></span><span style="--h:0.23"></span><span style="--h:0.46"></span><span style="--h:0.34"></span><span style="--h:0.15"></span><span style="--h:0.12"></span><span style="--h:0.11"></span><span style="--h:0.1"></span><span style="--h:0.54"></span><span style="--h:0.66"></span><span style="--h:0.06"></span><span style="--h:0.13"></span>
                                <span style="--h:0.8"></span><span style="--h:0.65"></span><span style="--h:0.64"></span><span style="--h:0.76"></span><span style="--h:0.07"></span><span style="--h:0.15"></span><span style="--h:0.25"></span><span style="--h:0.64"></span><span style="--h:0.14"></span><span style="--h:0.48"></span><span style="--h:0.69"></span><span style="--h:0.05"></span><span style="--h:0.37"></span>
                                <span style="--h:0.82"></span><span style="--h:0.47"></span><span style="--h:0.61"></span><span style="--h:0.17"></span><span style="--h:0.88"></span><span style="--h:0.2"></span><span style="--h:0.54"></span><span style="--h:0.29"></span><span style="--h:0.29"></span><span style="--h:0.66"></span><span style="--h:0.19"></span><span style="--h:0.66"></span><span style="--h:0.56"></span>
                                <span style="--h:0.69"></span><span style="--h:0.17"></span><span style="--h:0.32"></span><span style="--h:0.38"></span><span style="--h:0.18"></span><span style="--h:0.47"></span><span style="--h:0.77"></span><span style="--h:0.35"></span><span style="--h:0.21"></span><span style="--h:0.75"></span><span style="--h:0.17"></span><span style="--h:0.42"></span><span style="--h:0.52"></span>
                                <span style="--h:0.19"></span><span style="--h:0.16"></span><span style="--h:0.39"></span><span style="--h:0.61"></span><span style="--h:0.4"></span><span style="--h:0.08"></span><span style="--h:0.53"></span><span style="--h:0.32"></span><span style="--h:0.31"></span><span style="--h:0.53"></span><span style="--h:0.52"></span><span style="--h:0.07"></span><span style="--h:0.07"></span>
                                <span style="--h:0.39"></span><span style="--h:0.08"></span><span style="--h:0.38"></span><span style="--h:0.86"></span><span style="--h:0.07"></span><span style="--h:0.08"></span><span style="--h:0.05"></span><span style="--h:0.27"></span><span style="--h:0.87"></span><span style="--h:0.48"></span><span style="--h:0.85"></span><span style="--h:0.87"></span><span style="--h:0.31"></span>
                                <span style="--h:0.06"></span><span style="--h:0.84"></span><span style="--h:0.55"></span><span style="--h:0.14"></span><span style="--h:0.07"></span><span style="--h:0.28"></span><span style="--h:0.74"></span><span style="--h:0.6"></span><span style="--h:0.51"></span><span style="--h:0.31"></span><span style="--h:0.42"></span><span style="--h:0.79"></span><span style="--h:0.6"></span>
                                <span style="--h:0.69"></span><span style="--h:0.08"></span><span style="--h:0.49"></span><span style="--h:0.06"></span><span style="--h:0.12"></span><span style="--h:0.27"></span><span style="--h:0.16"></span><span style="--h:0.56"></span><span style="--h:0.68"></span><span style="--h:0.61"></span><span style="--h:0.68"></span><span style="--h:0.34"></span><span style="--h:0.68"></span>
                                <span style="--h:0.47"></span><span style="--h:0.1"></span><span style="--h:0.59"></span><span style="--h:0.07"></span><span style="--h:0.62"></span><span style="--h:0.85"></span><span style="--h:0.22"></span><span style="--h:0.11"></span><span style="--h:0.26"></span><span style="--h:0.19"></span><span style="--h:0.59"></span><span style="--h:1.0"></span><span style="--h:0.52"></span>
                                <span style="--h:0.16"></span><span style="--h:0.36"></span>
                              </div>
                            </div>
                            <div class="vx-usage-models" data-usage-page="models" hidden>
                              <div data-usage-models="all">
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-6-astra</span><div class="vx-usage-modelbar"><span style="width:82%"></span></div><b>24.18B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">claude-sonnet-4.5</span><div class="vx-usage-modelbar"><span style="width:58%"></span></div><b>16.64B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gemini-2.5-pro</span><div class="vx-usage-modelbar"><span style="width:34%"></span></div><b>9.72B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-5.1</span><div class="vx-usage-modelbar"><span style="width:18%"></span></div><b>4.72B</b></div>
                              </div>
                              <div data-usage-models="codex" hidden>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-6-astra</span><div class="vx-usage-modelbar"><span style="width:88%"></span></div><b>7.92B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-5.1</span><div class="vx-usage-modelbar"><span style="width:24%"></span></div><b>2.86B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-5-mini</span><div class="vx-usage-modelbar"><span style="width:11%"></span></div><b>1.70B</b></div>
                              </div>
                            </div>
                          </div>
                          <div class="vx-usage-insights">
                            <div class="vx-usage-card vx-usage-comp">
                              <div class="vx-usage-cardhead">
                                <strong data-i18n="showcase.desktop.usage.composition">Token composition</strong>
                                <span class="vx-usage-pill"><span data-i18n="showcase.desktop.usage.cacheHit">Cache hit</span> <b data-comp-hit>62%</b></span>
                              </div>
                              <div class="vx-usage-compbar" data-comp-bar>
                                <span data-comp-seg="uncached" style="width:36%;background:#3b82f6"></span>
                                <span data-comp-seg="cacheRead" style="width:34%;background:#00c950"></span>
                                <span data-comp-seg="cacheWrite" style="width:11%;background:#14b8a6"></span>
                                <span data-comp-seg="output" style="width:13%;background:#a855f7"></span>
                                <span data-comp-seg="thought" style="width:6%;background:#f59e0b"></span>
                              </div>
                              <div class="vx-usage-comprows">
                                <div class="vx-usage-comprow"><span class="vx-usage-complabel"><i style="background:#3b82f6"></i><span data-i18n="showcase.desktop.usage.uncachedInput">Uncached input</span></span><strong data-comp-val="uncached">20.12B</strong><small data-comp-pct="uncached">36%</small></div>
                                <div class="vx-usage-comprow"><span class="vx-usage-complabel"><i style="background:#00c950"></i><span data-i18n="showcase.desktop.usage.cacheRead">Cache read</span></span><strong data-comp-val="cacheRead">18.76B</strong><small data-comp-pct="cacheRead">34%</small></div>
                                <div class="vx-usage-comprow"><span class="vx-usage-complabel"><i style="background:#14b8a6"></i><span data-i18n="showcase.desktop.usage.cacheWrite">Cache write</span></span><strong data-comp-val="cacheWrite">6.18B</strong><small data-comp-pct="cacheWrite">11%</small></div>
                                <div class="vx-usage-comprow"><span class="vx-usage-complabel"><i style="background:#a855f7"></i><span data-i18n="showcase.desktop.usage.output">Output</span></span><strong data-comp-val="output">6.93B</strong><small data-comp-pct="output">13%</small></div>
                                <div class="vx-usage-comprow"><span class="vx-usage-complabel"><i style="background:#f59e0b"></i><span data-i18n="showcase.desktop.usage.thought">Thought</span></span><strong data-comp-val="thought">3.27B</strong><small data-comp-pct="thought">6%</small></div>
                              </div>
                            </div>
                            <div class="vx-usage-card vx-usage-ranked">
                              <div class="vx-usage-cardhead">
                                <strong data-i18n="showcase.desktop.usage.rankedTitle">Breakdown</strong>
                                <div class="vx-usage-seg is-compact" data-ranked-seg>
                                  <button class="is-active" type="button" data-ranked-tab="models" data-i18n="showcase.desktop.usage.rankedModels">Models</button>
                                  <button type="button" data-ranked-tab="agents" data-i18n="showcase.desktop.usage.rankedAgents">Agents</button>
                                  <button type="button" data-ranked-tab="projects" data-i18n="showcase.desktop.usage.rankedProjects">Projects</button>
                                  <button type="button" data-ranked-tab="sessions" data-i18n="showcase.desktop.usage.rankedSessions">Sessions</button>
                                </div>
                              </div>
                              <div class="vx-usage-rankedlist" data-ranked-page="models">
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-6-astra</span><div class="vx-usage-modelbar"><span style="width:86%"></span></div><b>24.18B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">claude-sonnet-4.5</span><div class="vx-usage-modelbar"><span style="width:62%"></span></div><b>16.64B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gemini-2.5-pro</span><div class="vx-usage-modelbar"><span style="width:36%"></span></div><b>9.72B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-5.1</span><div class="vx-usage-modelbar"><span style="width:18%"></span></div><b>4.72B</b></div>
                              </div>
                              <div class="vx-usage-rankedlist" data-ranked-page="agents" hidden>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Claude Code</span><div class="vx-usage-modelbar"><span style="width:88%"></span></div><b>29.49B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Codex</span><div class="vx-usage-modelbar"><span style="width:44%"></span></div><b>12.48B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Gemini CLI</span><div class="vx-usage-modelbar"><span style="width:36%"></span></div><b>10.83B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">GitHub Copilot</span><div class="vx-usage-modelbar"><span style="width:20%"></span></div><b>5.82B</b></div>
                              </div>
                              <div class="vx-usage-rankedlist" data-ranked-page="projects" hidden>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">vibex</span><div class="vx-usage-modelbar"><span style="width:92%"></span></div><b>34.10B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">vibex-mobile</span><div class="vx-usage-modelbar"><span style="width:42%"></span></div><b>12.84B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">vibex-site</span><div class="vx-usage-modelbar"><span style="width:18%"></span></div><b>5.12B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">vibex-docs</span><div class="vx-usage-modelbar"><span style="width:11%"></span></div><b>3.20B</b></div>
                              </div>
                              <div class="vx-usage-rankedlist" data-ranked-page="sessions" hidden>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Refactor session timeline</span><div class="vx-usage-modelbar"><span style="width:84%"></span></div><b>4.92B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Worktree merge handoff</span><div class="vx-usage-modelbar"><span style="width:66%"></span></div><b>3.84B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Mobile UI rewrite</span><div class="vx-usage-modelbar"><span style="width:52%"></span></div><b>3.08B</b></div>
                                <div class="vx-usage-modelrow"><span class="vx-usage-modelname">Local Gateway routing</span><div class="vx-usage-modelbar"><span style="width:34%"></span></div><b>2.14B</b></div>
                              </div>
                            </div>
                          </div>
                          <div class="vx-usage-quotas">
                            <div class="vx-usage-qhead">
                              <span class="vx-usage-qtitle">
                                <i data-lucide="gauge"></i>
                                <strong data-i18n="showcase.desktop.usage.quotasTitle">Subscription accounts &amp; quotas</strong>
                                <span class="vx-usage-pill is-live" data-i18n="showcase.desktop.usage.quotasActivePill">3 active</span>
                              </span>
                              <div class="vx-usage-seg is-compact" data-quota-seg>
                                <button class="is-active" type="button" data-quota-scope="active" data-i18n="showcase.desktop.usage.quotasActive">Active</button>
                                <button type="button" data-quota-scope="all" data-i18n="showcase.desktop.usage.quotasAll">All (5)</button>
                              </div>
                            </div>
                            <div class="vx-usage-qgrid">
                              <div class="vx-usage-qcard">
                                <div class="vx-usage-qcard-head">
                                  <span class="vx-usage-qmark"><img src=${openaiLight} alt="" /></span>
                                  <div><strong>Codex</strong><small>Pro</small></div>
                                  <span class="vx-usage-qlive"><i class="vx-gw-dot"></i><span data-i18n="showcase.desktop.usage.quotaLive">Live</span></span>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaSession">5h window</span><b>78%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:78%"></span></div>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaWeekly">Weekly</span><b>64%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:64%"></span></div>
                                </div>
                              </div>
                              <div class="vx-usage-qcard">
                                <div class="vx-usage-qcard-head">
                                  <span class="vx-usage-qmark"><img src=${claude} alt="" /></span>
                                  <div><strong>Claude Code</strong><small>Max</small></div>
                                  <span class="vx-usage-qlive"><i class="vx-gw-dot"></i><span data-i18n="showcase.desktop.usage.quotaLive">Live</span></span>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaSession">5h window</span><b>84%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:84%"></span></div>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaWeekly">Weekly</span><b>71%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:71%"></span></div>
                                </div>
                              </div>
                              <div class="vx-usage-qcard">
                                <div class="vx-usage-qcard-head">
                                  <span class="vx-usage-qmark"><img src=${antigravity} alt="" /></span>
                                  <div><strong>Google Antigravity</strong><small>AI Ultra</small></div>
                                  <span class="vx-usage-qlive"><i class="vx-gw-dot"></i><span data-i18n="showcase.desktop.usage.quotaLive">Live</span></span>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaSession">5h window</span><b>92%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:92%"></span></div>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaWeekly">Weekly</span><b>88%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:88%"></span></div>
                                </div>
                              </div>
                              <div class="vx-usage-qcard" data-quota-extra hidden>
                                <div class="vx-usage-qcard-head">
                                  <span class="vx-usage-qmark"><img src=${copilotLight} alt="" /></span>
                                  <div><strong>GitHub Copilot</strong><small>Pro+</small></div>
                                  <span class="vx-usage-qlive is-muted">91%</span>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaWeekly">Weekly</span><b>91%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:91%"></span></div>
                                </div>
                              </div>
                              <div class="vx-usage-qcard" data-quota-extra hidden>
                                <div class="vx-usage-qcard-head">
                                  <span class="vx-usage-qmark"><img src=${gemini} alt="" /></span>
                                  <div><strong>Gemini CLI</strong><small>Code Assist</small></div>
                                  <span class="vx-usage-qlive is-muted">96%</span>
                                </div>
                                <div class="vx-usage-qmeter">
                                  <div class="vx-usage-qmrow"><span data-i18n="showcase.desktop.usage.quotaSession">5h window</span><b>96%</b></div>
                                  <div class="vx-usage-qbar"><span style="width:96%"></span></div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="vx-usage-dims">
                            <div class="vx-usage-dimtabs">
                              <button class="is-active" type="button" data-i18n="showcase.desktop.usage.time">Time</button>
                              <button type="button" data-i18n="showcase.desktop.usage.agent">Agent</button>
                              <button type="button" data-i18n="showcase.desktop.usage.project">Project</button>
                              <button type="button" data-i18n="showcase.desktop.usage.provider">Model provider</button>
                              <button type="button" data-i18n="showcase.desktop.usage.model">Model</button>
                            </div>
                            <div class="vx-usage-table">
                              <div class="vx-usage-tr is-head">
                                <span class="is-dim" data-i18n="showcase.desktop.usage.time">Time</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.requests">Requests</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.total">Total</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.input">Input</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.output">Output</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.cache">Cache</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.hitRate">Hit rate</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.lastActivity">Last activity</span>
                                <span class="is-num" data-i18n="showcase.desktop.usage.coverage">Coverage</span>
                              </div>
                              <div data-usage-rows="all">
                                <div class="vx-usage-tr"><span class="is-dim">Aug 5</span><span class="is-num">3,840</span><span class="is-num">3.72B</span><span class="is-num">2.64B</span><span class="is-num">0.48B</span><span class="is-num">0.60B</span><span class="is-num">61%</span><span class="is-num">2h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 6</span><span class="is-num">2,880</span><span class="is-num">2.94B</span><span class="is-num">2.13B</span><span class="is-num">0.36B</span><span class="is-num">0.45B</span><span class="is-num">58%</span><span class="is-num">5h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 7</span><span class="is-num">4,620</span><span class="is-num">4.86B</span><span class="is-num">3.36B</span><span class="is-num">0.63B</span><span class="is-num">0.87B</span><span class="is-num">64%</span><span class="is-num">Yesterday</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 8</span><span class="is-num">2,160</span><span class="is-num">2.22B</span><span class="is-num">1.56B</span><span class="is-num">0.27B</span><span class="is-num">0.39B</span><span class="is-num">63%</span><span class="is-num">Yesterday</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 9</span><span class="is-num">5,490</span><span class="is-num">5.55B</span><span class="is-num">3.93B</span><span class="is-num">0.72B</span><span class="is-num">0.90B</span><span class="is-num">66%</span><span class="is-num">8h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 10</span><span class="is-num">4,230</span><span class="is-num">4.23B</span><span class="is-num">2.91B</span><span class="is-num">0.57B</span><span class="is-num">0.75B</span><span class="is-num">62%</span><span class="is-num">2h ago</span><span class="is-num">Reported</span></div>
                              </div>
                              <div data-usage-rows="codex" hidden>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 5</span><span class="is-num">1,920</span><span class="is-num">1.98B</span><span class="is-num">1.41B</span><span class="is-num">0.24B</span><span class="is-num">0.33B</span><span class="is-num">68%</span><span class="is-num">2h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 6</span><span class="is-num">1,530</span><span class="is-num">1.56B</span><span class="is-num">1.14B</span><span class="is-num">0.18B</span><span class="is-num">0.24B</span><span class="is-num">66%</span><span class="is-num">5h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 7</span><span class="is-num">2,490</span><span class="is-num">2.61B</span><span class="is-num">1.83B</span><span class="is-num">0.33B</span><span class="is-num">0.45B</span><span class="is-num">69%</span><span class="is-num">Yesterday</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 8</span><span class="is-num">1,140</span><span class="is-num">1.17B</span><span class="is-num">0.84B</span><span class="is-num">0.15B</span><span class="is-num">0.18B</span><span class="is-num">67%</span><span class="is-num">Yesterday</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 9</span><span class="is-num">2,910</span><span class="is-num">2.94B</span><span class="is-num">2.10B</span><span class="is-num">0.39B</span><span class="is-num">0.48B</span><span class="is-num">70%</span><span class="is-num">8h ago</span><span class="is-num">Reported</span></div>
                                <div class="vx-usage-tr"><span class="is-dim">Aug 10</span><span class="is-num">2,280</span><span class="is-num">2.22B</span><span class="is-num">1.56B</span><span class="is-num">0.30B</span><span class="is-num">0.39B</span><span class="is-num">68%</span><span class="is-num">2h ago</span><span class="is-num">Reported</span></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </main>

                  <aside class="vx-preview is-hidden" data-desktop-preview>
                    <div class="vx-preview-head">
                      <strong data-i18n="showcase.desktop.editor">Editor</strong>
                      <div class="vx-preview-tools">
                        <button class="vx-icon-btn is-sm" type="button" aria-label="New terminal"><i data-lucide="square-terminal"></i></button>
                        <button class="vx-icon-btn is-sm" type="button" aria-label="New browser"><i data-lucide="globe"></i></button>
                        <span class="vx-preview-divider"></span>
                        <button class="vx-icon-btn is-sm" type="button" aria-label="Pop out editor window"><i data-lucide="external-link"></i></button>
                        <button class="vx-icon-btn is-sm" type="button" aria-label="Full screen"><i data-lucide="maximize"></i></button>
                        <button class="vx-icon-btn is-sm" type="button" data-desktop-action="preview-close" aria-label="Close editor"><i data-lucide="x"></i></button>
                      </div>
                    </div>
                    <div class="vx-preview-tabs">
                      <span class="vx-preview-tab is-active" data-preview-tab="terminal">
                        <i data-lucide="square-terminal"></i>
                        <span>Vibex Shell</span>
                        <button class="vx-tab-close" type="button" aria-label="Close tab"><i data-lucide="x"></i></button>
                      </span>
                      <span class="vx-preview-tab" data-preview-tab="commit" hidden>
                        <i data-lucide="git-commit-horizontal"></i>
                        <span data-preview-commit-subject>rework worktree merge backfill</span>
                        <button class="vx-tab-close" type="button" aria-label="Close tab"><i data-lucide="x"></i></button>
                      </span>
                      <span class="vx-preview-tab" data-preview-tab="file" hidden>
                        <i data-lucide="file-code"></i>
                        <span data-preview-file-name>timeline.rs</span>
                        <span class="vx-preview-tab-parent" data-preview-file-parent hidden></span>
                        <button class="vx-tab-close" type="button" aria-label="Close tab"><i data-lucide="x"></i></button>
                      </span>
                      <button class="vx-preview-add" type="button" aria-label="New preview tab"><i data-lucide="plus"></i></button>
                      <button class="vx-preview-add is-menu" type="button" aria-label="Tab actions"><i data-lucide="ellipsis"></i></button>
                    </div>
                    <div class="vx-preview-body" data-preview-body="terminal">
                      <div class="vx-term-line"><span class="vx-term-prompt">❯</span><span>pnpm vitest run agent/timeline</span></div>
                      <div class="vx-term-line is-dim">RUN v3.2.1 /workspace/vibex</div>
                      <div class="vx-term-line"><span class="is-pass">✓</span><span>src/agent/timeline.test.ts (24 tests) 6.21s</span></div>
                      <div class="vx-term-line"><span class="is-pass">✓</span><span>src/agent/worktree.test.ts (11 tests) 1.88s</span></div>
                      <div class="vx-term-line is-dim">Test Files 2 passed (2)</div>
                      <div class="vx-term-line is-dim">Tests 35 passed (35)</div>
                      <div class="vx-term-line"><span class="vx-term-prompt">❯</span><span class="vx-term-cursor"></span></div>
                    </div>
                    <div class="vx-preview-body is-file" data-preview-body="file" hidden>
                      <div class="vx-file-head">
                        <span class="vx-file-head-name">
                          <span data-preview-file-title>timeline.rs</span>
                          <span class="vx-file-head-parent" data-preview-file-head-parent hidden></span>
                        </span>
                        <span class="vx-file-head-status" data-i18n="showcase.desktop.editor.saved">Saved</span>
                        <span class="vx-file-head-tools">
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Toggle soft wrap"><i data-lucide="chevrons-right"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Show whitespace"><i data-lucide="eye-off"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Save file"><i data-lucide="check"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Reveal in Files"><i data-lucide="external-link"></i></button>
                        </span>
                      </div>
                      <div class="vx-file-scroll">
                        <code class="vx-file-code" data-preview-file-code></code>
                      </div>
                      <div class="vx-file-status">
                        <span class="vx-file-status-group">
                          <span>Ln 1, Col 1</span>
                          <span data-preview-file-lines>38 lines</span>
                        </span>
                        <span class="vx-file-status-group">
                          <span data-preview-file-language>rust</span>
                          <span>UTF-8</span>
                          <span>LF</span>
                          <span data-preview-file-size>723 B</span>
                        </span>
                      </div>
                    </div>
                    <div class="vx-preview-body is-commit" data-preview-body="commit" hidden>
                      <div class="vx-diff-head">
                        <span class="vx-history-hash" data-diff-hash>b7e42d1</span>
                        <span class="vx-diff-files" data-diff-files><span data-i18n="showcase.desktop.commit.fileCount">3 changed files in this commit</span><b class="vx-diff-add">+128</b><b class="vx-diff-del">−47</b></span>
                      </div>
                      <div class="vx-diff-scroll">
                        <div class="vx-diff-file">
                          <div class="vx-diff-filehead"><i data-lucide="file-code"></i><code>src/workbench/timeline.rs</code><span class="vx-diff-nums"><b class="vx-diff-add">+86</b><b class="vx-diff-del">−31</b></span></div>
                          <div class="vx-diff-table">
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">141</span><span class="vx-diff-no">141</span><code>    fn render_row(&amp;mut self, event: &amp;TurnEvent) {</code></div>
                            <div class="vx-diff-line is-del"><span class="vx-diff-no">142</span><span></span><code>-     let row = Row::from(event);</code></div>
                            <div class="vx-diff-line is-del"><span class="vx-diff-no">143</span><span></span><code>-     self.push_row(row);</code></div>
                            <div class="vx-diff-line is-add"><span></span><span class="vx-diff-no">142</span><code>+     let row = TypedRow::from(event.clone());</code></div>
                            <div class="vx-diff-line is-add"><span></span><span class="vx-diff-no">143</span><code>+     self.push_row(row.with_clock(self.clock));</code></div>
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">144</span><span class="vx-diff-no">144</span><code>    }</code></div>
                          </div>
                          <div class="vx-diff-review-note">
                            <span><i data-lucide="message-square"></i><span>Guard against monotonic clock skew on reconnect</span></span>
                            <button type="button">Dispatch to Agent</button>
                          </div>
                        </div>
                        <div class="vx-diff-file">
                          <div class="vx-diff-filehead"><i data-lucide="file-code"></i><code>src/workbench/worktree.rs</code><span class="vx-diff-nums"><b class="vx-diff-add">+31</b><b class="vx-diff-del">−9</b></span></div>
                          <div class="vx-diff-table">
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">88</span><span class="vx-diff-no">88</span><code>    pub fn queue(request: MergeRequest) {</code></div>
                            <div class="vx-diff-line is-del"><span class="vx-diff-no">89</span><span></span><code>-     let merge = merge_handoff(previous);</code></div>
                            <div class="vx-diff-line is-add"><span></span><span class="vx-diff-no">89</span><code>+     let merge = WorktreeBridge::handoff(request);</code></div>
                            <div class="vx-diff-line is-add"><span></span><span class="vx-diff-no">90</span><code>+     merge.register_backfill();</code></div>
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">90</span><span class="vx-diff-no">91</span><code>        runtime.notify(merge);</code></div>
                          </div>
                        </div>
                        <div class="vx-diff-file">
                          <div class="vx-diff-filehead"><i data-lucide="file-code"></i><code>src/core/session.rs</code><span class="vx-diff-nums"><b class="vx-diff-add">+11</b><b class="vx-diff-del">−7</b></span></div>
                          <div class="vx-diff-table">
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">210</span><span class="vx-diff-no">210</span><code>    fn log_event(&amp;mut self, event: TurnEvent) {</code></div>
                            <div class="vx-diff-line is-del"><span class="vx-diff-no">211</span><span></span><code>-     self.log.push(event.into());</code></div>
                            <div class="vx-diff-line is-add"><span></span><span class="vx-diff-no">211</span><code>+     self.log.push(TypedEvent::from(event));</code></div>
                            <div class="vx-diff-line is-ctx"><span class="vx-diff-no">212</span><span class="vx-diff-no">212</span><code>        self.flush();</code></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </aside>

                  <aside class="vx-rail">
                    <div class="vx-rail-head">
                      <strong data-desktop-rail-title>Files</strong>
                      <div class="vx-rail-tools">
                        <div class="vx-file-actions">
                          <button class="vx-file-action" type="button" aria-label="Open workspace with selected tool"><i data-lucide="external-link"></i></button>
                          <button class="vx-file-action is-caret" type="button" aria-label="Open workspace with"><i data-lucide="chevron-down"></i></button>
                        </div>
                        <button class="vx-icon-btn is-md" type="button" data-desktop-action="rail-close" aria-label="Close panel"><i data-lucide="chevrons-right"></i></button>
                      </div>
                    </div>
                    <div class="vx-rail-mode is-files" data-rail-mode="files">
                      <div class="vx-rail-search"><i data-lucide="search"></i><span>Search workspace files</span><span class="vx-search-mode">Name</span></div>
                      <div class="vx-filetree">
                        <div class="vx-file-row is-dir" style="--depth:0"><i data-lucide="chevron-down"></i><i data-lucide="folder"></i><span>apps</span></div>
                        <div class="vx-file-row" style="--depth:1" data-demo-file="apps/src/app.rs"><i data-lucide="file-code"></i><span>app.rs</span></div>
                        <div class="vx-file-row is-selected" style="--depth:1" data-demo-file="crates/workbench/src/code_workbench.rs"><i data-lucide="file-code"></i><span>code_workbench.rs</span></div>
                        <div class="vx-file-row is-dir" style="--depth:0"><i data-lucide="chevron-down"></i><i data-lucide="folder"></i><span>src</span></div>
                        <div class="vx-file-row" style="--depth:1" data-demo-file="src/timeline.rs"><i data-lucide="file-code"></i><span>timeline.rs</span></div>
                        <div class="vx-file-row" style="--depth:1" data-demo-file="README.md"><i data-lucide="book-open"></i><span>README.md</span></div>
                        <div class="vx-file-row is-dir" style="--depth:0"><i data-lucide="chevron-down"></i><i data-lucide="folder"></i><span>crates</span></div>
                        <div class="vx-file-row" style="--depth:1" data-demo-file="crates/core/tokens.json"><i data-lucide="file-json"></i><span>tokens.json</span></div>
                        <div class="vx-file-row" style="--depth:1" data-demo-file="Cargo.toml"><i data-lucide="file-cog"></i><span>Cargo.toml</span></div>
                      </div>
                    </div>
                    <div class="vx-rail-mode is-git" data-rail-mode="git">
                      <div class="vx-git-tabs">
                        <button class="is-active" type="button" data-git-tab="changes">Changes<span class="vx-git-sync is-push" data-git-ahead>↗ 1</span></button>
                        <button type="button" data-git-tab="commits">Commits</button>
                      </div>
                      <div class="vx-git-page is-changes" data-git-page="changes">
                        <div class="vx-git-toolbar">
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Fetch"><i data-lucide="download"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Push"><i data-lucide="upload"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Refresh Git"><i data-lucide="rotate-ccw"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Rollback selected changes"><i data-lucide="undo-2"></i></button>
                          <span class="vx-toolbar-spacer"></span>
                          <span class="vx-toolbar-divider"></span>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Expand all changes"><i data-lucide="chevrons-down-up"></i></button>
                        </div>
                        <div class="vx-git-wsrow">
                          <span class="vx-checkbox"></span>
                          <div class="vx-git-wsname"><strong>vibex</strong><span data-ws-files>(4 files)</span></div>
                          <span class="vx-git-nums"><b class="vx-diff-add" data-ws-add>+132</b><b class="vx-diff-del" data-ws-del>−49</b></span>
                        </div>
                        <div class="vx-git-list" data-git-list>
                          <div class="vx-git-row is-dir" style="--depth:0"><span class="vx-checkbox"></span><i data-lucide="folder"></i><span class="vx-git-name">apps/desktop</span></div>
                          <div class="vx-git-row" style="--depth:1"><span class="vx-checkbox"></span><i data-lucide="file-code"></i><span class="vx-git-name">app.rs</span><span class="vx-git-nums"><b class="vx-diff-add">+4</b><b class="vx-diff-del">−2</b></span><span class="vx-git-badge">M</span></div>
                          <div class="vx-git-row is-dir" data-demo-commit-row style="--depth:0"><span class="vx-checkbox"></span><i data-lucide="folder"></i><span class="vx-git-name">src/workbench</span></div>
                          <div class="vx-git-row is-selected" data-demo-commit-row style="--depth:1"><span class="vx-checkbox"><i data-lucide="check"></i></span><i data-lucide="file-code"></i><span class="vx-git-name">timeline.rs</span><span class="vx-git-nums"><b class="vx-diff-add">+86</b><b class="vx-diff-del">−31</b></span><span class="vx-git-badge">M</span></div>
                          <div class="vx-git-row" data-demo-commit-row style="--depth:1"><span class="vx-checkbox"><i data-lucide="check"></i></span><i data-lucide="file-code"></i><span class="vx-git-name">worktree.rs</span><span class="vx-git-nums"><b class="vx-diff-add">+31</b><b class="vx-diff-del">−9</b></span><span class="vx-git-badge">M</span></div>
                          <div class="vx-git-row is-dir" data-demo-commit-row style="--depth:0"><span class="vx-checkbox"></span><i data-lucide="folder"></i><span class="vx-git-name">crates/core</span></div>
                          <div class="vx-git-row" data-demo-commit-row style="--depth:1"><span class="vx-checkbox"><i data-lucide="check"></i></span><i data-lucide="file-code"></i><span class="vx-git-name">session.rs</span><span class="vx-git-nums"><b class="vx-diff-add">+11</b><b class="vx-diff-del">−7</b></span><span class="vx-git-badge">M</span></div>
                        </div>
                        <div class="vx-commit-box">
                          <div class="vx-commit-row">
                            <button class="vx-commit-type" type="button">feat<i data-lucide="chevron-down"></i></button>
                            <span class="vx-amend"><span class="vx-checkbox"></span>amend</span>
                          </div>
                          <div class="vx-commit-input" data-commit-input>
                            <span class="vx-caret-blink"></span>
                            <span class="vx-composer-hint" data-hint-for="commit-typed" data-i18n="showcase.desktop.rail.commitPlaceholder">Commit message</span>
                            <span data-commit-typed></span>
                          </div>
                        <div class="vx-commit-actions">
                          <button class="vx-commit-btn" type="button"><i data-lucide="rotate-ccw"></i>Rollback</button>
                          <span class="vx-commit-spacer"></span>
                          <button class="vx-commit-btn is-commit is-disabled" type="button" data-commit-btn>Commit<span class="vx-commit-count" data-commit-count>0</span><i class="vx-commit-caret" data-lucide="chevron-down"></i><i class="vx-commit-spinner" data-lucide="loader-circle" hidden></i></button>
                        </div>
                        </div>
                      </div>
                      <div class="vx-git-page is-commits" data-git-page="commits" hidden>
                        <div class="vx-git-toolbar">
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Fetch"><i data-lucide="download"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Push"><i data-lucide="upload"></i></button>
                          <button class="vx-icon-btn is-xs" type="button" aria-label="Refresh Git"><i data-lucide="rotate-ccw"></i></button>
                          <span class="vx-toolbar-spacer"></span>
                          <div class="vx-git-search"><i data-lucide="search"></i><span>Search commits</span></div>
                        </div>
                        <div class="vx-git-filters">
                          <button class="vx-git-filter" type="button"><span>Branch</span><i data-lucide="chevron-down"></i></button>
                          <button class="vx-git-filter" type="button"><span>All Users</span><i data-lucide="chevron-down"></i></button>
                          <button class="vx-git-filter is-date" type="button"><span>Any date</span><i data-lucide="chevron-down"></i></button>
                        </div>
                        <div class="vx-git-history" data-git-history>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span><div class="vx-history-card is-selected"><div class="vx-history-subj">feat: stream timeline rows from typed events<span class="vx-history-ref">main</span></div><div class="vx-history-meta"><span>2h ago</span><span>peatboy</span><span class="vx-history-hash">a3f9c12</span></div></div></div>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span><div class="vx-history-card"><div class="vx-history-subj">fix: guard timeline replay against partial turns</div><div class="vx-history-meta"><span>5h ago</span><span>peatboy</span><span class="vx-history-hash">7b21e04</span></div></div></div>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 C14 32 26 32 26 32 L26 64" stroke="#51a2ff" stroke-width="1.5" fill="none" /><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span><span class="vx-history-node is-lane"></span></span><div class="vx-history-card"><div class="vx-history-subj">chore: bump gpui-component pin<span class="vx-history-ref">codex/runtime</span></div><div class="vx-history-meta"><span>8h ago</span><span>codex</span><span class="vx-history-hash">c91d7f3</span></div></div></div>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span><div class="vx-history-card"><div class="vx-history-subj">feat: add composer token ring tooltip</div><div class="vx-history-meta"><span>Yesterday</span><span>peatboy</span><span class="vx-history-hash">02e8b55</span></div></div></div>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span><div class="vx-history-card"><div class="vx-history-subj">fix: clamp right rail width on narrow viewports</div><div class="vx-history-meta"><span>Yesterday</span><span>peatboy</span><span class="vx-history-hash">f4a0d19</span></div></div></div>
                          <div class="vx-history-row"><span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span><div class="vx-history-card"><div class="vx-history-subj">chore: refresh theme tokens</div><div class="vx-history-meta"><span>2 days ago</span><span>peatboy</span><span class="vx-history-hash">88bc3a6</span></div></div></div>
                        </div>
                        <aside class="vx-commit-details" data-commit-drawer hidden>
                          <button class="vx-icon-btn is-sm vx-commit-details-close" type="button" data-commit-drawer-close aria-label="Close commit details"><i data-lucide="x"></i></button>
                          <div class="vx-commit-details-scroll">
                            <div class="vx-commit-author">
                              <span class="vx-commit-avatar">P</span>
                              <strong>peatboy</strong>
                              <span class="vx-commit-when" data-drawer-when>now</span>
                            </div>
                            <div class="vx-commit-refs">
                              <span class="vx-history-ref is-main">main</span>
                              <span class="vx-history-ref">origin/main</span>
                            </div>
                            <div class="vx-commit-byline"><span>peatboy@vibex.dev</span><span class="vx-history-hash" data-drawer-hash>b7e42d1</span></div>
                            <div class="vx-commit-sep" role="separator"></div>
                            <p class="vx-commit-message">rework worktree merge backfill</p>
                            <div class="vx-commit-sep" role="separator"></div>
                            <div class="vx-commit-files-head">
                              <span><b data-drawer-count>3</b> <span data-i18n="showcase.desktop.rail.changedFiles">Changed files</span></span>
                              <span class="vx-commit-files-meta">
                                <i data-lucide="list-tree"></i>
                                <span class="vx-diff-nums"><b class="vx-diff-add">+128</b><b class="vx-diff-del">−47</b></span>
                              </span>
                            </div>
                            <div class="vx-commit-drawer-list">
                              <div class="vx-commit-drawer-row" style="--depth:0"><i data-lucide="folder"></i><span>src/workbench</span></div>
                              <div class="vx-commit-drawer-row" style="--depth:1"><i data-lucide="file-code"></i><span>timeline.rs</span><span class="vx-diff-nums"><b class="vx-diff-add">+86</b><b class="vx-diff-del">−31</b></span></div>
                              <div class="vx-commit-drawer-row" style="--depth:1"><i data-lucide="file-code"></i><span>worktree.rs</span><span class="vx-diff-nums"><b class="vx-diff-add">+31</b><b class="vx-diff-del">−9</b></span></div>
                              <div class="vx-commit-drawer-row" style="--depth:0"><i data-lucide="folder"></i><span>crates/core</span></div>
                              <div class="vx-commit-drawer-row" style="--depth:1"><i data-lucide="file-code"></i><span>session.rs</span><span class="vx-diff-nums"><b class="vx-diff-add">+11</b><b class="vx-diff-del">−7</b></span></div>
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </aside>

                  <nav class="vx-activity" aria-label="Workspace tools">
                    <button type="button" data-desktop-action="preview-open" aria-label="Open editor"><i data-lucide="panel-right"></i></button>
                    <button class="is-active" type="button" data-desktop-rail="files" aria-label="Files"><i data-lucide="folder"></i></button>
                    <button type="button" data-desktop-rail="git" aria-label="Git"><i data-lucide="git-branch"></i><span class="vx-activity-badge" data-git-ahead-badge>1</span></button>
                    <button type="button" aria-label="Child Agent timelines"><i data-lucide="bot"></i></button>
                  </nav>
                </div>

                <div class="vx-pairing" data-pairing hidden>
                  <div class="vx-pairing-card" role="dialog" aria-modal="true">
                    <button class="vx-icon-btn is-sm vx-pairing-close" type="button" data-pairing-close aria-label="Close dialog"><i data-lucide="x"></i></button>

                    <div class="vx-pairing-top" data-pairing-top>
                      <div class="vx-pairing-hero">
                        <span class="vx-pairing-hero-tile"><i data-lucide="smartphone"></i></span>
                        <span class="vx-pairing-hero-text">
                          <strong data-i18n="showcase.desktop.pairing.title">Connect a mobile device</strong>
                          <small data-i18n="showcase.desktop.pairing.subtitle">Pair this computer with the Vibex mobile app</small>
                        </span>
                        <span class="vx-pairing-pill is-warning" data-pairing-hero-status data-i18n="showcase.desktop.pairing.heroChecking">Checking…</span>
                      </div>
                      <div class="vx-pairing-mode-tabs" data-pairing-mode-tabs>
                        <button class="is-active" type="button" data-pairing-mode="setup" data-i18n="showcase.desktop.pairing.tabPair">Pair</button>
                        <button type="button" data-pairing-mode="devices" data-i18n="showcase.desktop.pairing.tabDevices">Paired devices (1)</button>
                      </div>
                    </div>

                    <div class="vx-pairing-page" data-pairing-page="setup">
                      <div class="vx-pairing-list">
                        <div class="vx-pairing-row is-selected" data-pairing-row="official" role="button" tabindex="0">
                          <span class="vx-pairing-radio" aria-hidden="true"></span>
                          <span class="vx-pairing-row-text">
                            <span class="vx-pairing-row-name"><span data-i18n="showcase.desktop.pairing.officialName">Official relay</span><span class="vx-pairing-pill is-primary" data-i18n="showcase.desktop.pairing.recommended">Recommended</span></span>
                            <span class="vx-pairing-row-desc" data-i18n="showcase.desktop.pairing.officialDesc">Pair through the relay built into Vibex</span>
                          </span>
                          <span class="vx-pairing-pill is-warning" data-pairing-status="official" data-i18n="showcase.desktop.pairing.checking">Checking</span>
                        </div>
                        <div class="vx-pairing-row" data-pairing-row="lan" role="button" tabindex="0">
                          <span class="vx-pairing-radio" aria-hidden="true"></span>
                          <span class="vx-pairing-row-text">
                            <span class="vx-pairing-row-name" data-i18n="showcase.desktop.pairing.lanName">Local network pairing</span>
                            <span class="vx-pairing-row-desc" data-i18n="showcase.desktop.pairing.lanDesc">Discover this computer on the same network</span>
                          </span>
                          <span class="vx-pairing-pill is-muted" data-pairing-status="lan" data-i18n="showcase.desktop.pairing.onDemand">On demand</span>
                        </div>
                        <div class="vx-pairing-row" data-pairing-row="tailscale" role="button" tabindex="0">
                          <span class="vx-pairing-radio" aria-hidden="true"></span>
                          <span class="vx-pairing-row-text">
                            <span class="vx-pairing-row-name">Tailscale Serve</span>
                            <span class="vx-pairing-row-desc" data-i18n="showcase.desktop.pairing.tailscaleDesc">Private remote access through your Tailnet</span>
                          </span>
                          <span class="vx-pairing-pill is-muted" data-pairing-status="tailscale" data-i18n="showcase.desktop.pairing.off">Off</span>
                        </div>
                      </div>

                      <div class="vx-pairing-other">
                        <button class="vx-pairing-other-toggle" type="button" data-pairing-advanced-toggle aria-expanded="false">
                          <span data-i18n="showcase.desktop.pairing.otherWays">Other ways to connect</span>
                          <i class="is-closed" data-lucide="chevron-down"></i>
                          <i class="is-open" data-lucide="chevron-up"></i>
                        </button>
                        <div class="vx-pairing-list is-advanced" data-pairing-advanced hidden>
                          <div class="vx-pairing-row" data-pairing-row="direct" role="button" tabindex="0">
                            <span class="vx-pairing-radio" aria-hidden="true"></span>
                            <span class="vx-pairing-row-text">
                              <span class="vx-pairing-row-name" data-i18n="showcase.desktop.pairing.directName">Direct HTTPS</span>
                              <span class="vx-pairing-row-desc" data-i18n="showcase.desktop.pairing.directDesc">Connect through an operator-managed HTTPS endpoint</span>
                            </span>
                            <span class="vx-pairing-pill is-muted" data-pairing-status="direct" data-i18n="showcase.desktop.pairing.off">Off</span>
                          </div>
                          <div class="vx-pairing-row" data-pairing-row="relay" role="button" tabindex="0">
                            <span class="vx-pairing-radio" aria-hidden="true"></span>
                            <span class="vx-pairing-row-text">
                              <span class="vx-pairing-row-name" data-i18n="showcase.desktop.pairing.relayName">Self-hosted Relay</span>
                              <span class="vx-pairing-row-desc" data-i18n="showcase.desktop.pairing.relayDesc">Connect through a self-hosted encrypted relay</span>
                            </span>
                            <span class="vx-pairing-pill is-muted" data-pairing-status="relay" data-i18n="showcase.desktop.pairing.off">Off</span>
                          </div>
                        </div>
                      </div>

                      <div class="vx-pairing-detail" data-pairing-detail="official">
                        <div class="vx-pairing-detail-head">
                          <span class="vx-pairing-tile"><i data-lucide="building-2"></i></span>
                          <strong data-i18n="showcase.desktop.pairing.officialName">Official relay</strong>
                          <span class="vx-pairing-pill is-warning" data-pairing-detail-status="official" data-i18n="showcase.desktop.pairing.checking">Checking</span>
                          <span class="vx-pairing-detail-desc" data-i18n="showcase.desktop.pairing.officialDesc">Pair through the relay built into Vibex</span>
                        </div>
                      </div>
                      <div class="vx-pairing-detail" data-pairing-detail="lan" hidden>
                        <div class="vx-pairing-detail-head">
                          <span class="vx-pairing-tile"><i data-lucide="map"></i></span>
                          <strong data-i18n="showcase.desktop.pairing.lanName">Local network pairing</strong>
                          <span class="vx-pairing-pill is-muted" data-pairing-detail-status="lan" data-i18n="showcase.desktop.pairing.onDemand">On demand</span>
                          <span class="vx-pairing-detail-desc" data-i18n="showcase.desktop.pairing.lanDesc">Discover this computer on the same network</span>
                        </div>
                        <div class="vx-pairing-perm">
                          <div class="vx-pairing-perm-head"><span data-i18n="showcase.desktop.pairing.permLabel">Device permission</span><small data-pairing-perm-desc>View only</small></div>
                          <div class="vx-pairing-seg" data-pairing-perm-seg>
                            <button class="is-active" type="button" data-pairing-perm-opt="readOnly"><span data-i18n="showcase.desktop.pairing.permReadOnly">Read only</span></button>
                            <button type="button" data-pairing-perm-opt="approveOnly"><span data-i18n="showcase.desktop.pairing.permApproveOnly">Approve only</span></button>
                            <button type="button" data-pairing-perm-opt="fullControl"><span data-i18n="showcase.desktop.pairing.permFullControl">Full control</span></button>
                          </div>
                        </div>
                        <button class="vx-pairing-btn is-primary is-block" type="button" data-pairing-lan-start><i data-lucide="play"></i><span data-i18n="showcase.desktop.pairing.startLocal">Start local pairing</span></button>
                      </div>
                      <div class="vx-pairing-detail" data-pairing-detail="tailscale" hidden>
                        <div class="vx-pairing-detail-head">
                          <span class="vx-pairing-tile"><i data-lucide="network"></i></span>
                          <strong>Tailscale Serve</strong>
                          <span class="vx-pairing-pill is-muted" data-pairing-detail-status="tailscale" data-i18n="showcase.desktop.pairing.off">Off</span>
                          <span class="vx-pairing-detail-desc" data-i18n="showcase.desktop.pairing.tailscaleDesc">Private remote access through your Tailnet</span>
                        </div>
                        <span class="vx-pairing-origin" data-pairing-origin hidden>https://vibex.tail123456.ts.net:8444</span>
                      </div>
                      <div class="vx-pairing-detail" data-pairing-detail="direct" hidden>
                        <div class="vx-pairing-detail-head">
                          <span class="vx-pairing-tile"><i data-lucide="globe"></i></span>
                          <strong data-i18n="showcase.desktop.pairing.directName">Direct HTTPS</strong>
                          <span class="vx-pairing-pill is-muted" data-pairing-detail-status="direct" data-i18n="showcase.desktop.pairing.off">Off</span>
                          <span class="vx-pairing-detail-desc" data-i18n="showcase.desktop.pairing.directDesc">Connect through an operator-managed HTTPS endpoint</span>
                        </div>
                        <div class="vx-pairing-origin-editor">
                          <label data-i18n="showcase.desktop.pairing.directOrigin">Operator-managed HTTPS origin</label>
                          <span class="vx-pairing-origin-input">https://desktop.example.com:8443</span>
                        </div>
                        <button class="vx-pairing-btn is-sm" type="button" data-pairing-enable="direct"><i data-lucide="play"></i><span data-i18n="showcase.desktop.pairing.enable">Enable</span></button>
                      </div>
                      <div class="vx-pairing-detail" data-pairing-detail="relay" hidden>
                        <div class="vx-pairing-detail-head">
                          <span class="vx-pairing-tile"><i data-lucide="building-2"></i></span>
                          <strong data-i18n="showcase.desktop.pairing.relayName">Self-hosted Relay</strong>
                          <span class="vx-pairing-pill is-muted" data-pairing-detail-status="relay" data-i18n="showcase.desktop.pairing.off">Off</span>
                          <span class="vx-pairing-detail-desc" data-i18n="showcase.desktop.pairing.relayDesc">Connect through a self-hosted encrypted relay</span>
                        </div>
                        <div class="vx-pairing-origin-editor">
                          <label data-i18n="showcase.desktop.pairing.relayOrigin">Self-hosted Relay origin</label>
                          <span class="vx-pairing-origin-input">https://relay.example.com:443</span>
                        </div>
                        <button class="vx-pairing-btn is-sm" type="button" data-pairing-enable="relay"><i data-lucide="play"></i><span data-i18n="showcase.desktop.pairing.enable">Enable</span></button>
                      </div>

                      <div class="vx-pairing-footer">
                        <div class="vx-pairing-perm">
                          <div class="vx-pairing-perm-head"><span data-i18n="showcase.desktop.pairing.permLabel">Device permission</span><small data-pairing-perm-desc>View only</small></div>
                          <div class="vx-pairing-seg" data-pairing-perm-seg>
                            <button class="is-active" type="button" data-pairing-perm-opt="readOnly"><span data-i18n="showcase.desktop.pairing.permReadOnly">Read only</span></button>
                            <button type="button" data-pairing-perm-opt="approveOnly"><span data-i18n="showcase.desktop.pairing.permApproveOnly">Approve only</span></button>
                            <button type="button" data-pairing-perm-opt="fullControl"><span data-i18n="showcase.desktop.pairing.permFullControl">Full control</span></button>
                          </div>
                        </div>
                        <button class="vx-pairing-btn is-primary is-block" type="button" data-pairing-generate disabled><i data-lucide="square-terminal"></i><span data-i18n="showcase.desktop.pairing.generateQr">Generate pairing QR code</span></button>
                        <div class="vx-pairing-foot-hint" data-pairing-route-hint><i data-lucide="info"></i><span data-i18n="showcase.desktop.pairing.noRoute">No validated remote entry is online</span></div>
                      </div>
                    </div>

                    <div class="vx-pairing-page" data-pairing-page="devices" hidden>
                      <div class="vx-pairing-dev-summary" data-i18n="showcase.desktop.pairing.devicesSummary">1 paired device · end-to-end encrypted</div>
                      <div class="vx-pairing-dev-card">
                        <span class="vx-pairing-tile is-lg"><i data-lucide="smartphone"></i></span>
                        <div class="vx-pairing-dev-main">
                          <div class="vx-pairing-dev-head">
                            <strong>iPhone 16 Pro</strong>
                            <span class="vx-pairing-pill is-success" data-i18n="showcase.desktop.pairing.activeNow">Connected</span>
                          </div>
                          <div class="vx-pairing-dev-meta">
                            <span data-i18n="showcase.desktop.pairing.officialName">Official relay</span>
                            <span>·</span>
                            <span data-i18n="showcase.desktop.pairing.permFullControl">Full control</span>
                          </div>
                        </div>
                        <button class="vx-pairing-btn is-sm" type="button" data-i18n="showcase.desktop.pairing.revoke">Revoke</button>
                      </div>
                    </div>

                    <div class="vx-pairing-page" data-pairing-page="pairing" hidden>
                      <div class="vx-pairing-pairhead">
                        <button class="vx-icon-btn is-sm" type="button" data-pairing-back aria-label="Back"><i data-lucide="arrow-left"></i></button>
                        <strong data-i18n="showcase.desktop.pairing.pairTitle">Pair your mobile device</strong>
                      </div>
                      <div class="vx-pairing-banner is-success" data-pairing-banner hidden><i data-lucide="circle-check"></i><span data-pairing-banner-text></span></div>

                      <div class="vx-pairing-sheet" data-pairing-sheet="qr" hidden>
                        <div class="vx-pairing-qrbox"><div class="vx-pairing-qr" data-pairing-qr aria-hidden="true"></div></div>
                        <div class="vx-pairing-qrctl">
                          <div class="vx-pairing-qrstatus">
                            <div class="vx-pairing-qrstatus-row">
                              <strong class="is-primary" data-pairing-qr-status data-i18n="showcase.desktop.pairing.scanToPair">Scan to pair</strong>
                              <span class="vx-pairing-pill is-warning is-mono" data-pairing-countdown>90s</span>
                            </div>
                            <small data-i18n="showcase.desktop.pairing.openAppScan">Open the Vibex mobile app and scan this code</small>
                          </div>
                          <div class="vx-pairing-perm">
                            <div class="vx-pairing-perm-head"><span data-i18n="showcase.desktop.pairing.permLabel">Device permission</span><small data-pairing-perm-desc>View only</small></div>
                            <div class="vx-pairing-seg" data-pairing-perm-seg>
                              <button class="is-active" type="button" data-pairing-perm-opt="readOnly"><span data-i18n="showcase.desktop.pairing.permReadOnly">Read only</span></button>
                              <button type="button" data-pairing-perm-opt="approveOnly"><span data-i18n="showcase.desktop.pairing.permApproveOnly">Approve only</span></button>
                              <button type="button" data-pairing-perm-opt="fullControl"><span data-i18n="showcase.desktop.pairing.permFullControl">Full control</span></button>
                            </div>
                          </div>
                          <div class="vx-pairing-entry">
                            <span class="vx-pairing-perm-label" data-i18n="showcase.desktop.pairing.qrEntry">QR code entry</span>
                            <div class="vx-pairing-seg" data-pairing-entry-seg>
                              <button class="is-active" type="button" data-i18n="showcase.desktop.pairing.entryOfficial">Official relay</button>
                              <button type="button">Tailnet</button>
                              <button type="button">Direct</button>
                            </div>
                          </div>
                          <div class="vx-pairing-actions">
                            <button class="vx-pairing-btn is-primary" type="button" data-pairing-copy><i data-lucide="copy"></i><span data-i18n="showcase.desktop.pairing.copyLink">Copy link</span></button>
                            <button class="vx-pairing-btn" type="button" data-pairing-regen><i data-lucide="redo2"></i><span data-i18n="showcase.desktop.pairing.regenerate">Regenerate</span></button>
                            <button class="vx-pairing-btn" type="button" data-pairing-cancel><i data-lucide="x"></i><span data-i18n="showcase.desktop.pairing.cancel">Cancel</span></button>
                          </div>
                        </div>
                      </div>

                      <div class="vx-pairing-sheet" data-pairing-sheet="lan" hidden>
                        <div class="vx-pairing-lanwin">
                          <div class="vx-pairing-lanwin-head">
                            <span class="vx-pairing-tile"><i data-lucide="map"></i></span>
                            <span class="vx-pairing-lanwin-title">
                              <strong data-i18n="showcase.desktop.pairing.lanActive">Local network pairing is active</strong>
                              <small>MacBook Pro · 192.168.1.24</small>
                            </span>
                            <span class="vx-pairing-pill is-warning is-mono" data-pairing-lan-countdown>60s</span>
                            <button class="vx-pairing-btn is-sm" type="button" data-pairing-lan-stop><i data-lucide="pause"></i><span data-i18n="showcase.desktop.pairing.stop">Stop</span></button>
                          </div>
                          <div class="vx-pairing-perm">
                            <div class="vx-pairing-perm-head"><span data-i18n="showcase.desktop.pairing.permLabel">Device permission</span><small data-pairing-perm-desc>View only</small></div>
                            <div class="vx-pairing-seg" data-pairing-perm-seg>
                              <button class="is-active" type="button" data-pairing-perm-opt="readOnly"><span data-i18n="showcase.desktop.pairing.permReadOnly">Read only</span></button>
                              <button type="button" data-pairing-perm-opt="approveOnly"><span data-i18n="showcase.desktop.pairing.permApproveOnly">Approve only</span></button>
                              <button type="button" data-pairing-perm-opt="fullControl"><span data-i18n="showcase.desktop.pairing.permFullControl">Full control</span></button>
                            </div>
                          </div>
                          <div class="vx-pairing-empty" data-pairing-empty>
                            <i data-lucide="eye"></i>
                            <span data-i18n="showcase.desktop.pairing.waiting">Waiting for a nearby device</span>
                          </div>
                          <div class="vx-pairing-request" data-pairing-request hidden>
                            <div class="vx-pairing-request-head">
                              <span class="vx-pairing-tile is-lg"><i data-lucide="circle-user"></i></span>
                              <span class="vx-pairing-request-id">
                                <span class="vx-pairing-request-name"><strong>Vibex Mobile</strong><span class="vx-pairing-pill is-warning" data-pairing-request-state data-i18n="showcase.desktop.pairing.awaiting">Awaiting confirmation</span></span>
                                <small>9F:2C:41:8A:D3:07:5B:66</small>
                              </span>
                              <span class="vx-pairing-request-code">
                                <b>493 072</b>
                                <small data-i18n="showcase.desktop.pairing.verifyCode">Verification code</small>
                              </span>
                            </div>
                            <div class="vx-pairing-request-actions">
                              <button class="vx-pairing-btn is-primary is-sm" type="button" data-pairing-approve><i data-lucide="check"></i><span data-i18n="showcase.desktop.pairing.allow">Code matches, allow</span></button>
                              <button class="vx-pairing-btn is-sm" type="button" data-pairing-reject><i data-lucide="x"></i><span data-i18n="showcase.desktop.pairing.reject">Reject</span></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="vx-dual-stage is-phone" data-dual-stage="phone" hidden>
                  <div class="vx-stage-desktop">
                    <header class="vx-titlebar">
                      <div class="vx-titlebar-side">
                        <button class="vx-chrome-btn" type="button" aria-label="Collapse sidebar"><i data-lucide="panel-left"></i></button>
                        <div class="vx-titlebar-nav">
                          <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go back" disabled><i data-lucide="arrow-left"></i></button>
                          <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go forward" disabled><i data-lucide="arrow-right"></i></button>
                        </div>
                      </div>
                      <div class="vx-titlebar-main">
                        <div class="vx-titlebar-session">
                          <span class="vx-session-title" data-pc-desktop-title>Check tomorrow's schedule &amp; add release sync</span>
                          <button class="vx-chrome-btn is-sm" type="button" aria-label="Session actions"><i data-lucide="ellipsis"></i></button>
                        </div>
                      </div>
                      <div class="vx-titlebar-actions">
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Command palette"><i data-lucide="search"></i></button>
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Agent runtimes"><i data-lucide="boxes"></i></button>
                        <button class="vx-chrome-btn is-lg vx-pair is-connected" type="button" aria-label="Connected mobile device"><span class="vx-pair-glyph" aria-hidden="true"><span class="vx-pair-dot"></span></span></button>
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Open settings"><i data-lucide="settings"></i></button>
                      </div>
                      <span class="vx-titlebar-hairline" aria-hidden="true"></span>
                    </header>
                    <div class="vx-body is-compact-sidebar is-rail-collapsed">
                      <aside class="vx-sidebar">
                        <div class="vx-sidebar-actions">
                          <button class="vx-side-btn" type="button"><i data-lucide="plus"></i><span data-i18n="showcase.desktop.newChat">New chat</span></button>
                          <button class="vx-side-btn" type="button"><i data-lucide="settings"></i><span data-i18n="showcase.desktop.management">Config Center</span></button>
                          <button class="vx-side-btn" type="button"><i data-lucide="activity"></i><span data-i18n="showcase.desktop.usage">Usage Statistics</span></button>
                        </div>
                        <div class="vx-sidebar-divider"></div>
                        <div class="vx-projects-head">
                          <span data-i18n="showcase.desktop.projects">Projects</span>
                          <div class="vx-projects-tools">
                            <button class="vx-icon-btn is-xs" type="button" aria-label="More"><i data-lucide="ellipsis"></i></button>
                            <button class="vx-icon-btn is-xs" type="button" aria-label="New project"><i data-lucide="plus"></i></button>
                          </div>
                        </div>
                        <div class="vx-session-tree">
                          <button class="vx-project-row" type="button">
                            <span class="vx-project-logo"><img src=${vibexStartupMark} alt="" /></span>
                            <strong>vibex</strong>
                            <span class="vx-count-badge">8</span>
                          </button>
                          <div class="vx-session-list">
                            <button class="vx-session-row is-selected" type="button" data-pc-session-row>
                              <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
                              <span class="vx-session-name" data-pc-session-name>Check tomorrow's schedule &amp; add release sync</span>
                              <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time" data-pc-session-time data-i18n="showcase.desktop.sessions.timeNow">Now</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.timeline">Refactor agent session timeline</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${claude} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.worktreeTest">Fix flaky worktree merge test</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${gemini} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.composerState">Polish composer empty state</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.days3">3 days ago</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${antigravity} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.onboarding">Scaffold onboarding walkthrough</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${copilotLight} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.releaseNotes">Draft release notes for v0.4</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.tuesday">Tuesday</span></span>
                            </button>
                          </div>
                        </div>
                      </aside>
                      <main class="vx-center">
                        <section class="vx-panel is-active">
                          <div class="vx-timeline" data-pc-desktop-timeline></div>
                          <div class="vx-composer-wrap">
                            <div class="vx-status-strip is-idle" data-pc-strip>
                              <span class="vx-strip-logo"><img src=${openaiLight} alt="" /></span>
                              <span data-pc-strip-phase>Preparing</span>
                              <span class="vx-strip-seg"><span class="vx-strip-dot">·</span><span data-pc-strip-elapsed>0s</span></span>
                              <span class="vx-strip-seg"><span class="vx-strip-dot">·</span><span data-pc-strip-tools>0 tool calls</span></span>
                            </div>
                            <div class="vx-composer is-slim">
                              <button class="vx-icon-btn is-md vx-composer-plus" type="button" aria-label="Add attachments"><i data-lucide="plus"></i></button>
                              <div class="vx-composer-input">
                                <span class="vx-composer-placeholder"><span class="vx-hint-overlay"><span class="vx-composer-hint" data-i18n="showcase.desktop.composer.placeholder">Type / for commands, @ for workspace files, $ for skills, ↑/↓ for history</span></span></span>
                              </div>
                              <div class="vx-composer-controls">
                                <button class="vx-chip is-unified" type="button">
                                  <img class="vx-chip-logo" src=${openaiLight} alt="" />
                                  <span data-i18n="showcase.desktop.runtime.agent">Agent account / gpt-6-astra</span>
                                  <span class="vx-chip-effort" data-i18n="showcase.desktop.composer.effortMax">Max</span>
                                  <i class="vx-chip-caret" data-lucide="chevron-down"></i>
                                </button>
                                <button class="vx-send-btn" type="button" data-pc-desktop-send aria-label="Send message"><i class="is-send" data-lucide="arrow-up"></i><i class="is-stop" data-lucide="square"></i></button>
                              </div>
                            </div>
                            <div class="vx-composer-meta">
                              <span class="vx-composer-proj"><img src=${openaiLight} alt="" /><span>vibex</span></span>
                              <span class="vx-composer-meta-right">
                                <button class="vx-icon-btn is-xs" type="button" aria-label="Schedule message"><i data-lucide="clock"></i></button>
                                <button class="vx-icon-btn is-xs" type="button" aria-label="Terminal"><i data-lucide="square-terminal"></i></button>
                                <button class="vx-token-btn" type="button" aria-label="Usage"><span class="vx-token-ring"></span></button>
                              </span>
                            </div>
                          </div>
                        </section>
                      </main>
                    </div>
                  </div>

                  <div class="vx-stage-phone is-vibex">
                    <div class="vx-stage-bezel">
                      <div class="vx-stage-screen">
                        <div class="iphone-status" aria-hidden="true">
                          <span class="iphone-status-time">9:41</span>
                          <span class="iphone-status-icons"><i data-lucide="signal"></i><i data-lucide="wifi"></i><i data-lucide="battery"></i></span>
                        </div>
                        <div class="iphone-app">
                          <div class="iphone-panes">
                            <div class="iphone-pane is-active">
                              <div class="iphone-top-veil" aria-hidden="true"></div>
                              <header class="iphone-nav-float">
                                <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="menu"></i></span>
                                <span class="iphone-nav-pill">
                                  <span class="iphone-nav-mark" data-pc-mobile-mark>
                                    <span class="vx-activity-ring is-success" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
                                  </span>
                                  <strong data-pc-mobile-title>Check tomorrow's schedule &amp; add release sync</strong>
                                  <i class="iphone-nav-caret" data-lucide="chevron-down"></i>
                                </span>
                                <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="panel-right"></i><span class="iphone-nav-dot"></span></span>
                              </header>
                              <div class="iphone-thread" data-pc-mobile-thread></div>
                              <div class="iphone-composer">
                                <div class="iphone-composer-card">
                                  <div class="iphone-composer-field">
                                    <span class="iphone-composer-hint" data-i18n="remote.phone.composer">/ commands @files &amp; refs $skills</span>
                                  </div>
                                  <div class="iphone-composer-row">
                                    <span class="iphone-composer-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
                                    <span class="iphone-runtime-pill">
                                      <img src=${openaiLight} alt="" />
                                      <span>gpt-6-astra</span>
                                      <em data-i18n="showcase.desktop.composer.effortMax">Max</em>
                                      <i data-lucide="chevron-down"></i>
                                    </span>
                                    <span class="iphone-composer-usage" aria-hidden="true"><span class="iphone-usage-ring"></span></span>
                                    <span class="iphone-send" data-pc-mobile-send aria-hidden="true"><i class="is-send" data-lucide="arrow-up"></i><i class="is-stop" data-lucide="square"></i></span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div class="vx-vscreen" data-vscreen-overlay hidden>
                          <div class="vx-vscreen-bar">
                            <span class="vx-vscreen-dot" data-vscreen-dot></span>
                            <span class="vx-vscreen-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                          </div>
                          <div class="vx-vscreen-canvas">
                            <div class="vx-vscreen-app" data-vscreen-app></div>
                            <div class="vx-vscreen-fx" data-vscreen-fx></div>
                            <span class="vx-vscreen-arc is-bl" aria-hidden="true"></span>
                            <span class="vx-vscreen-arc is-br" aria-hidden="true"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="vx-dual-stage is-external" data-dual-stage="external" hidden>
                  <div class="vx-stage-phone is-muse">
                    <div class="vx-stage-bezel is-muse">
                      <div class="vx-stage-screen is-muse">
                        <div class="muse-status" aria-hidden="true">
                          <span class="muse-status-left">
                            <span class="muse-status-time">15:55</span>
                          </span>
                          <span class="muse-status-right">
                            <i data-lucide="wifi"></i>
                            <span class="muse-5g">5G</span>
                            <i data-lucide="signal"></i>
                            <span class="muse-battery">38</span>
                          </span>
                        </div>

                        <header class="muse-header">
                          <span class="muse-glass-circle" aria-hidden="true"><i data-lucide="equal"></i></span>
                          <div class="muse-identity">
                            <span class="muse-avatar" aria-hidden="true">
                              <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                  <radialGradient id="muse-hood" cx="50%" cy="34%" r="65%">
                                    <stop offset="0%" stop-color="#f7efe4" />
                                    <stop offset="68%" stop-color="#e5d4c0" />
                                    <stop offset="100%" stop-color="#c9b49d" />
                                  </radialGradient>
                                  <radialGradient id="muse-face" cx="50%" cy="42%" r="55%">
                                    <stop offset="0%" stop-color="#ffeadb" />
                                    <stop offset="100%" stop-color="#f2cfb8" />
                                  </radialGradient>
                                </defs>
                                <circle cx="32" cy="32" r="32" fill="#2a241f" />
                                <path d="M10 64C11 47 16 39 20 35C16 29 17 17 24 12C29 8.5 35 8.5 40 12C47 17 48 29 44 35C48 39 53 47 54 64Z" fill="url(#muse-hood)" />
                                <ellipse cx="32" cy="28" rx="11.8" ry="10.2" fill="url(#muse-face)" />
                                <circle cx="27.2" cy="27.6" r="1.65" fill="#1e1714" />
                                <circle cx="36.8" cy="27.6" r="1.65" fill="#1e1714" />
                                <path d="M29.4 32.1C30.8 33.4 33.2 33.4 34.6 32.1" stroke="#5b3d30" stroke-width="1.35" stroke-linecap="round" />
                                <ellipse cx="24.2" cy="30.6" rx="2.1" ry="1.1" fill="#f0a894" fill-opacity="0.45" />
                                <ellipse cx="39.8" cy="30.6" rx="2.1" ry="1.1" fill="#f0a894" fill-opacity="0.45" />
                              </svg>
                            </span>
                            <span class="muse-name-pill">Muse</span>
                          </div>
                          <span class="muse-glass-pill" aria-hidden="true">
                            <i data-lucide="phone"></i>
                            <i data-lucide="gift"></i>
                          </span>
                        </header>

                        <div class="muse-thread" data-ext-muse-thread></div>

                        <div class="muse-bottom">
                          <div class="muse-composer" data-ext-muse-composer>
                            <span class="muse-composer-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
                            <span class="muse-composer-field">
                              <span class="muse-composer-hint" data-i18n="showcase.desktop.muse.placeholder">Message</span>
                              <span class="muse-composer-typed" data-ext-muse-typed></span>
                              <span class="vx-caret-blink"></span>
                            </span>
                            <span class="muse-composer-mic" data-ext-muse-send aria-hidden="true">
                              <i class="is-mic" data-lucide="mic"></i>
                              <i class="is-send" data-lucide="arrow-up"></i>
                            </span>
                          </div>
                          <nav class="muse-tabbar" aria-hidden="true">
                            <span class="muse-tab is-active"><i data-lucide="message-circle"></i></span>
                            <span class="muse-tab"><i data-lucide="newspaper"></i></span>
                            <span class="muse-tab"><i data-lucide="lightbulb"></i></span>
                            <span class="muse-tab"><i data-lucide="square-check"></i></span>
                            <span class="muse-tab">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="7.5" cy="7.5" r="3" />
                                <path d="M16.5 4.6L19.8 10.4H13.2L16.5 4.6Z" />
                                <rect x="4.5" y="13.8" width="6" height="6" rx="1.4" />
                                <rect x="13.5" y="13.8" width="6" height="6" rx="1.4" />
                              </svg>
                            </span>
                          </nav>
                          <div class="muse-home-bar" aria-hidden="true"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="vx-stage-desktop">
                    <header class="vx-titlebar">
                      <div class="vx-titlebar-side">
                        <button class="vx-chrome-btn" type="button" aria-label="Collapse sidebar"><i data-lucide="panel-left"></i></button>
                        <div class="vx-titlebar-nav">
                          <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go back" disabled><i data-lucide="arrow-left"></i></button>
                          <button class="vx-chrome-btn is-disabled" type="button" aria-label="Go forward" disabled><i data-lucide="arrow-right"></i></button>
                        </div>
                      </div>
                      <div class="vx-titlebar-main">
                        <div class="vx-titlebar-session">
                          <span class="vx-session-title" data-ext-desktop-title data-i18n="showcase.desktop.sessions.timeline">Refactor agent session timeline</span>
                          <button class="vx-chrome-btn is-sm" type="button" aria-label="Session actions"><i data-lucide="ellipsis"></i></button>
                        </div>
                      </div>
                      <div class="vx-titlebar-actions">
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Command palette"><i data-lucide="search"></i></button>
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Agent runtimes"><i data-lucide="boxes"></i></button>
                        <button class="vx-chrome-btn is-lg vx-pair" type="button" aria-label="Pair mobile"><span class="vx-pair-glyph" aria-hidden="true"><span class="vx-pair-dot"></span></span></button>
                        <button class="vx-chrome-btn is-lg" type="button" aria-label="Open settings"><i data-lucide="settings"></i></button>
                      </div>
                      <span class="vx-titlebar-hairline" aria-hidden="true"></span>
                    </header>
                    <div class="vx-body is-compact-sidebar is-rail-collapsed">
                      <aside class="vx-sidebar">
                        <div class="vx-sidebar-actions">
                          <button class="vx-side-btn" type="button"><i data-lucide="plus"></i><span data-i18n="showcase.desktop.newChat">New chat</span></button>
                          <button class="vx-side-btn" type="button"><i data-lucide="settings"></i><span data-i18n="showcase.desktop.management">Config Center</span></button>
                          <button class="vx-side-btn" type="button"><i data-lucide="activity"></i><span data-i18n="showcase.desktop.usage">Usage Statistics</span></button>
                        </div>
                        <div class="vx-sidebar-divider"></div>
                        <div class="vx-projects-head">
                          <span data-i18n="showcase.desktop.projects">Projects</span>
                          <div class="vx-projects-tools">
                            <button class="vx-icon-btn is-xs" type="button" aria-label="More"><i data-lucide="ellipsis"></i></button>
                            <button class="vx-icon-btn is-xs" type="button" aria-label="New project"><i data-lucide="plus"></i></button>
                          </div>
                        </div>
                        <div class="vx-session-tree">
                          <button class="vx-project-row" type="button">
                            <span class="vx-project-logo"><img src=${vibexStartupMark} alt="" /></span>
                            <strong>vibex</strong>
                            <span class="vx-count-badge" data-ext-project-count>8</span>
                          </button>
                          <div class="vx-session-list" data-ext-session-list>
                            <button class="vx-session-row is-selected" type="button" data-ext-default-row>
                              <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.timeline">Refactor agent session timeline</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${gemini} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.composerState">Polish composer empty state</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.days3">3 days ago</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${antigravity} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.onboarding">Scaffold onboarding walkthrough</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.yesterday">Yesterday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${copilotLight} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.releaseNotes">Draft release notes for v0.4</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.tuesday">Tuesday</span></span>
                            </button>
                            <button class="vx-session-row" type="button">
                              <span class="vx-agent-logo"><img src=${opencode} alt="" /></span>
                              <span class="vx-session-name" data-i18n="showcase.desktop.sessions.tomlStore">Migrate settings store to TOML</span>
                              <span class="vx-session-status"><span class="vx-session-time" data-i18n="showcase.desktop.sessions.monday">Monday</span></span>
                            </button>
                          </div>
                        </div>
                      </aside>
                      <main class="vx-center">
                        <section class="vx-panel is-active">
                          <div class="vx-timeline" data-ext-desktop-timeline></div>
                          <div class="vx-composer-wrap">
                            <div class="vx-status-strip is-idle" data-ext-strip>
                              <span class="vx-strip-logo"><img src=${claude} alt="" /></span>
                              <span data-ext-strip-phase>Idle</span>
                              <span class="vx-strip-seg"><span class="vx-strip-dot">·</span><span data-ext-strip-elapsed>0s</span></span>
                              <span class="vx-strip-seg"><span class="vx-strip-dot">·</span><span data-ext-strip-tools>0 tool calls</span></span>
                            </div>
                            <div class="vx-composer is-slim">
                              <button class="vx-icon-btn is-md vx-composer-plus" type="button" aria-label="Add attachments"><i data-lucide="plus"></i></button>
                              <div class="vx-composer-input">
                                <span class="vx-composer-placeholder"><span class="vx-hint-overlay"><span class="vx-composer-hint" data-i18n="showcase.desktop.composer.placeholder">Type / for commands, @ for workspace files, $ for skills, ↑/↓ for history</span></span></span>
                              </div>
                              <div class="vx-composer-controls">
                                <button class="vx-chip is-unified" type="button">
                                  <img class="vx-chip-logo" src=${claude} alt="" />
                                  <span data-i18n="showcase.desktop.runtime.claude">Agent account / claude-sonnet-4.5</span>
                                  <span class="vx-chip-effort" data-i18n="showcase.desktop.composer.effortMax">Max</span>
                                  <i class="vx-chip-caret" data-lucide="chevron-down"></i>
                                </button>
                                <button class="vx-send-btn" type="button" data-ext-desktop-send aria-label="Send message"><i class="is-send" data-lucide="arrow-up"></i><i class="is-stop" data-lucide="square"></i></button>
                              </div>
                            </div>
                            <div class="vx-composer-meta">
                              <span class="vx-composer-proj"><img src=${claude} alt="" /><span>vibex</span></span>
                              <span class="vx-composer-meta-right">
                                <button class="vx-icon-btn is-xs" type="button" aria-label="Schedule message"><i data-lucide="clock"></i></button>
                                <button class="vx-icon-btn is-xs" type="button" aria-label="Terminal"><i data-lucide="square-terminal"></i></button>
                                <button class="vx-token-btn" type="button" aria-label="Usage"><span class="vx-token-ring"></span></button>
                              </span>
                            </div>
                          </div>
                        </section>
                      </main>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${botSectionMarkup(docsUrl)}

    <section class="mobile-section" id="mobile">
      <div class="section-shell mobile-shell">
        <div class="mobile-head reveal">
          <h2 data-i18n-html="remote.title">Your agent is still working<br /><em>You don't have to be</em></h2>
          <p data-i18n="remote.copy">Pair your phone once, then review progress, answer permission requests, and continue the conversation away from your desk. The desktop still owns the work.</p>
        </div>

        <div class="mobile-layout reveal">
          <div class="mobile-scenes" data-mobile-tablist>
            <span class="mobile-scenes-thumb" data-mobile-thumb aria-hidden="true"><span class="mobile-scenes-progress" data-mobile-progress></span></span>
            <button class="mobile-scene is-active" type="button" data-mobile-view="agent" aria-pressed="true">
              <span class="mobile-scene-title" data-i18n="remote.scene.agent.title">Watch the turn stream in</span>
              <span class="mobile-scene-desc"><span data-i18n="remote.scene.agent.desc">The live session mirrors itself on your phone — tool runs, diffs and the agent's reply, while the desktop does the heavy lifting.</span></span>
            </button>
            <button class="mobile-scene" type="button" data-mobile-view="bot" aria-pressed="false">
              <span class="mobile-scene-title" data-i18n="remote.scene.bot.title">Full Bot Mode in your pocket</span>
              <span class="mobile-scene-desc"><span data-i18n="remote.scene.bot.desc">Access your pinned 3D Bots, parallel direct topics, multi-Bot rooms, and inline Agent Canvas directly from the native mobile companion.</span></span>
            </button>
            <button class="mobile-scene" type="button" data-mobile-view="sessions" aria-pressed="false">
              <span class="mobile-scene-title" data-i18n="remote.scene.sessions.title">Every session in your pocket</span>
              <span class="mobile-scene-desc"><span data-i18n="remote.scene.sessions.desc">Search the same project tree as the desktop, spot what's running or blocked, and start new sessions on the go.</span></span>
            </button>
            <button class="mobile-scene" type="button" data-mobile-view="approvals" aria-pressed="false">
              <span class="mobile-scene-title" data-i18n="remote.scene.approvals.title">Answer in one tap</span>
              <span class="mobile-scene-desc"><span data-i18n="remote.scene.approvals.desc">Permission gates land on your phone with full context. Approve, always-allow, or defer — without walking back to your desk.</span></span>
            </button>
            <button class="mobile-scene" type="button" data-mobile-view="pairing" aria-pressed="false">
              <span class="mobile-scene-title" data-i18n="remote.scene.pairing.title">Pair over your local network</span>
              <span class="mobile-scene-desc"><span data-i18n="remote.scene.pairing.desc">Find desktops on the same network, confirm the shared verification code, and everything stays end-to-end encrypted.</span></span>
            </button>
            <div class="mobile-doc">
              <a class="inline-doc-link" href="${docsUrl("remote-mobile")}" data-docs-page="remote-mobile" target="_blank" rel="noreferrer" data-remote-docs>Remote access &amp; mobile guide <i data-lucide="arrow-up-right"></i></a>
            </div>
          </div>

          <div class="phone-stage">
            <div class="phone-device" aria-label="Vibex mobile session rendered as an interactive phone preview">
              <div class="phone-device-screen">
                <div class="iphone-status" aria-hidden="true">
                  <span class="iphone-status-time" data-phone-time>9:41</span>
                  <span class="iphone-status-icons"><i data-lucide="signal"></i><i data-lucide="wifi"></i><i data-lucide="battery"></i></span>
                </div>

                <div class="iphone-app">
                  <div class="iphone-panes">
                    <div class="iphone-pane is-active" data-phone-pane="agent">
                      <div class="iphone-top-veil" aria-hidden="true"></div>
                      <header class="iphone-nav-float">
                        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="menu"></i></span>
                        <span class="iphone-nav-pill">
                          <span class="iphone-nav-mark" data-phone-mark>
                            <span class="vx-activity-ring is-success" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
                          </span>
                          <strong data-i18n="showcase.desktop.sessionTitle">Refactor agent session timeline</strong>
                          <i class="iphone-nav-caret" data-lucide="chevron-down"></i>
                        </span>
                        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="panel-right"></i><span class="iphone-nav-dot"></span></span>
                      </header>

                      <div class="iphone-thread" data-phone-thread></div>

                      <div class="iphone-composer">
                        <div class="iphone-composer-card">
                          <div class="iphone-composer-field">
                            <span class="iphone-composer-hint" data-i18n="remote.phone.composer">/ commands @files &amp; refs $skills</span>
                          </div>
                          <div class="iphone-composer-row">
                            <span class="iphone-composer-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
                            <span class="iphone-runtime-pill">
                              <img src=${openaiLight} alt="" />
                              <span data-phone-model>gpt-6-astra</span>
                              <em data-i18n="showcase.desktop.composer.effortMax">Max</em>
                              <i data-lucide="chevron-down"></i>
                            </span>
                            <span class="iphone-composer-usage" aria-hidden="true"><span class="iphone-usage-ring" data-phone-usage></span></span>
                            <span class="iphone-send" data-phone-send aria-hidden="true"><i class="is-send" data-lucide="arrow-up"></i><i class="is-stop" data-lucide="square"></i></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="iphone-pane" data-phone-pane="bot" hidden>
                      <div class="iphone-bot-head" data-phone-bot-head></div>
                      <div class="iphone-bot-body" data-phone-bot-body></div>
                      <div class="iphone-composer">
                        <div class="iphone-composer-card">
                          <div class="iphone-composer-field">
                            <span class="iphone-composer-hint" data-phone-bot-hint>Message Mochi or /btw…</span>
                          </div>
                          <div class="iphone-composer-row">
                            <span class="iphone-composer-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
                            <span class="iphone-runtime-pill">
                              <img src=${claude} alt="" />
                              <span>claude-sonnet-4.5</span>
                            </span>
                            <span class="iphone-send" aria-hidden="true"><i class="is-send" data-lucide="arrow-up"></i></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="iphone-pane" data-phone-pane="sessions" hidden>
                      <div class="iphone-drawer">
                        <header class="iphone-drawer-head">
                          <span class="iphone-drawer-brand"><img src=${vibexStartupMark} alt="" /><span>ibex</span></span>
                          <span class="iphone-drawer-tools" aria-hidden="true">
                            <span class="iphone-drawer-tool is-ghost"><i data-lucide="ellipsis"></i></span>
                            <span class="iphone-drawer-tool is-circle"><i data-lucide="chevron-right"></i></span>
                          </span>
                        </header>
                        <div class="iphone-drawer-searchrow">
                          <div class="iphone-search-pill" data-phone-search>
                            <i data-lucide="search"></i>
                            <span class="iphone-search-placeholder" data-phone-search-placeholder data-i18n="remote.phone.searchPlaceholder">Search sessions</span>
                            <span class="iphone-search-text" data-phone-search-text></span>
                            <span class="iphone-search-caret" aria-hidden="true"></span>
                            <i class="iphone-search-close" data-lucide="x"></i>
                          </div>
                          <span class="iphone-drawer-newchat" aria-hidden="true"><i data-lucide="message-square-plus"></i></span>
                        </div>
                        <div class="iphone-drawer-bar">
                          <span class="iphone-drawer-bar-label" data-i18n="showcase.desktop.projects">Projects</span>
                          <span class="iphone-drawer-bar-right" aria-hidden="true">
                            <span class="iphone-drawer-filter"><i data-lucide="list-filter"></i></span>
                            <span class="iphone-drawer-newproj"><i data-lucide="plus"></i><span data-i18n="remote.phone.newProject">New project</span></span>
                          </span>
                        </div>
                        <div class="iphone-drawer-list" data-phone-drawer-list></div>
                        <footer class="iphone-drawer-foot">
                          <span class="iphone-host"><span class="iphone-host-dot"></span><span data-i18n="remote.phone.host">MacBook Pro</span></span>
                          <span class="iphone-drawer-gear" aria-hidden="true"><i data-lucide="settings"></i></span>
                        </footer>
                      </div>
                    </div>

                    <div class="iphone-pane" data-phone-pane="approvals" hidden>
                      <div class="iphone-top-veil" aria-hidden="true"></div>
                      <header class="iphone-nav-float">
                        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="menu"></i></span>
                        <span class="iphone-nav-pill">
                          <span class="iphone-nav-mark is-attention" data-phone-approval-mark>
                            <i class="iphone-nav-attention" data-lucide="circle-help"></i>
                          </span>
                          <strong data-i18n="showcase.desktop.sessionTitle">Refactor agent session timeline</strong>
                          <i class="iphone-nav-caret" data-lucide="chevron-down"></i>
                        </span>
                        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="panel-right"></i></span>
                      </header>

                      <div class="iphone-thread" data-phone-thread-approval></div>

                      <div class="iphone-waiting-dock" data-phone-waiting-card></div>

                      <div class="iphone-composer">
                        <div class="iphone-composer-card">
                          <div class="iphone-composer-field">
                            <span class="iphone-composer-hint" data-i18n="remote.phone.composer">/ commands @files &amp; refs $skills</span>
                          </div>
                          <div class="iphone-composer-row">
                            <span class="iphone-composer-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
                            <span class="iphone-runtime-pill">
                              <img src=${openaiLight} alt="" />
                              <span data-phone-model>gpt-6-astra</span>
                              <em data-i18n="showcase.desktop.composer.effortMax">Max</em>
                              <i data-lucide="chevron-down"></i>
                            </span>
                            <span class="iphone-composer-usage" aria-hidden="true"><span class="iphone-usage-ring" data-phone-usage></span></span>
                            <span class="iphone-send" data-phone-send aria-hidden="true"><i class="is-send" data-lucide="arrow-up"></i><i class="is-stop" data-lucide="square"></i></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="iphone-pane" data-phone-pane="pairing" hidden>
                      <div class="iphone-pairing">
                        <span class="iphone-pairing-settings" aria-hidden="true"><i data-lucide="settings"></i></span>
                        <div class="iphone-pairing-body">
                          <span class="iphone-pairing-brand"><img src=${vibexStartupMark} alt="" /><span>ibex</span></span>
                          <div class="iphone-pairing-state" data-phone-pair-state></div>
                        </div>
                        <div class="iphone-pairing-sheet" data-phone-pair-sheet hidden>
                          <div class="iphone-pairing-scrim" data-phone-pair-scrim></div>
                          <div class="iphone-pairing-panel" role="dialog" aria-modal="true">
                            <span class="iphone-pairing-grabber" aria-hidden="true"></span>
                            <header class="iphone-pairing-panel-head">
                              <strong data-phone-pair-title></strong>
                              <button class="iphone-pairing-retry" type="button" data-phone-pair-retry hidden><i data-lucide="rotate-ccw"></i><span data-phone-pair-retry-label></span></button>
                              <button class="iphone-pairing-close" type="button" data-phone-pair-close aria-label="Close"><i data-lucide="x"></i></button>
                            </header>
                            <div class="iphone-pairing-panel-body" data-phone-pair-body></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="iphone-home-indicator" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tui-section" id="tui">
      <div class="section-shell tui-shell">
        <div class="tui-head reveal">
          <h2 data-i18n-html="tui.title">The same workbench<br /><em>in your terminal</em></h2>
          <p data-i18n="tui.copy">Vibex ships a character-grid client beside the desktop app, from the same package you already installed. It draws the same transcript, the same approvals and the same session list — over SSH, in tmux, on a machine with no display server.</p>
        </div>

        <div class="tui-layout reveal">
          <div class="tui-scenes" role="tablist" aria-label="Vibex terminal client" data-tui-tablist>
            <span class="tui-scenes-thumb" data-tui-thumb aria-hidden="true"><span class="tui-scenes-progress" data-tui-progress></span></span>
            <button class="tui-scene is-active" type="button" role="tab" aria-selected="true" aria-controls="tui-screen" data-tui-view="session">
              <span class="tui-scene-title" data-i18n="tui.scene.session.title">One transcript, full width</span>
              <span class="tui-scene-desc"><span data-i18n="tui.scene.session.desc">There are no boxed side panes: status, transcript, turn line and composer stack in one column, so the rows a border would have taken go to the conversation. Tool calls and reasoning fold into compact disclosure rows.</span></span>
            </button>
            <button class="tui-scene" type="button" role="tab" aria-selected="false" aria-controls="tui-screen" data-tui-view="running">
              <span class="tui-scene-title" data-i18n="tui.scene.running.title">Say what the turn is doing</span>
              <span class="tui-scene-desc"><span data-i18n="tui.scene.running.desc">The row above the composer never scrolls away: the running mark is the desktop sidebar's own ring in the theme's primary, green while the session continues itself, and it reports the work, the elapsed time and the tool count.</span></span>
            </button>
            <button class="tui-scene" type="button" role="tab" aria-selected="false" aria-controls="tui-screen" data-tui-view="sessions">
              <span class="tui-scene-title" data-i18n="tui.scene.sessions.title">Every session on one page</span>
              <span class="tui-scene-desc"><span data-i18n="tui.scene.sessions.desc">The desktop's own tree — folders, pins, order — with state as a single mark (▶ running, ✗ failed, ◇ idle, ◆ waiting on you), the Agent's name after the title, auto-continue as ↻, and a coarse age on the right.</span></span>
            </button>
            <button class="tui-scene" type="button" role="tab" aria-selected="false" aria-controls="tui-screen" data-tui-view="create">
              <span class="tui-scene-title" data-i18n="tui.scene.create.title">Start one without leaving the keys</span>
              <span class="tui-scene-desc"><span data-i18n="tui.scene.create.desc">n opens a page, not a dialog: the mark, the Agent and model, and the workspace the session will run in. The session is created by sending, so the message becomes its title, and Ctrl+G or Ctrl+W change either one in place.</span></span>
            </button>
            <button class="tui-scene" type="button" role="tab" aria-selected="false" aria-controls="tui-screen" data-tui-view="settings">
              <span class="tui-scene-title" data-i18n="tui.scene.settings.title">Settings that fit the grid</span>
              <span class="tui-scene-desc"><span data-i18n="tui.scene.settings.desc">Theme and mode, language, the icon set, reasoning and motion, the default workspace and the key file — one surface with browse, filter, pick and edit, remembered for the next run. Twenty themes ship; a terminal that cannot hold colour still gets the structure.</span></span>
            </button>
            <div class="tui-doc">
              <a class="inline-doc-link" href="${docsUrl("tui")}" data-docs-page="tui" target="_blank" rel="noreferrer" data-tui-doc>TUI guide <i data-lucide="arrow-up-right"></i></a>
            </div>
          </div>

          <div class="tui-stage" data-tui-stage>
            <div class="tui-device">
              <div class="tui-bar">
                <span class="tui-bar-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="tui-bar-title"><i data-lucide="square-terminal"></i><span>vibex</span></span>
                <span class="tui-bar-meta" data-i18n="tui.meta">104 × 40 · truecolor</span>
              </div>
              <div class="tui-viewport" data-tui-viewport>
                <div class="tui-screen" data-tui-canvas>
                  <div class="tui-grid" id="tui-screen" role="tabpanel" aria-label="Vibex terminal client" data-tui-grid></div>
                  <span class="tui-caret" data-tui-caret hidden aria-hidden="true"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="workbench-section section-shell" id="product">
      <div class="workbench-heading reveal">
        <h2>Direct the work<br /><em>Keep the context</em></h2>
        <p>
          Nine surfaces of one native workspace: ask an Agent to change code, watch the turn stream in, run the project, review the diff, and keep the session wherever you are.
        </p>
      </div>

      <div class="bento-grid">
        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="bot"></i><strong>Vibex Bot</strong><span class="wb-bar-meta">SayGo · Live Stage</span></div>
            <div class="wb-bot-mini">
              <div class="wb-bot-strip">
                ${botAvatarSlot("preset-orb", { color: "coral", size: 34, state: "idle", mood: "happy", depth: 6 })}
                <div><strong>Mochi</strong><small>Parallel topics · DREAM memory</small></div>
                <span class="wb-saygo-pill">SayGo</span>
              </div>
              <div class="wb-bot-strip">
                ${botAvatarSlot("preset-kitty", { color: "amber", size: 34, state: "idle", depth: 6 })}
                <div><strong>Milo</strong><small>Repo Steward · PR #415</small></div>
              </div>
              <div class="wb-bot-strip">
                ${botAvatarSlot("preset-clover", { color: "emerald", size: 34, state: "working", depth: 6 })}
                <div><strong>Clover</strong><small>Federated Room · build-linux</small></div>
              </div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">01</span><i data-lucide="bot"></i></div>
          <h3 data-i18n="bento.bot.title">Vibex Bot &amp; SayGo</h3>
          <p data-i18n="bento.bot.copy">Autonomous assistants with 15 procedural 3D avatars, persistent DREAM memory, parallel direct topics (/btw, /reset), multi-Bot federated rooms, Bot Live Stage, and SayGo voice desktop co-pilot.</p>
          <div class="bento-foot" data-i18n="bento.bot.foot">3D Avatars · SayGo · Live Stage · Rooms</div>
          <a class="bento-doc-link" href="${docsUrl("vibex-bot")}" data-docs-page="vibex-bot" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="panel-left"></i><strong>Task sessions</strong><span class="wb-bar-meta">Intelligent UI · Splits</span></div>
            <div class="wb-sessions">
              <div class="vx-session-row is-selected">
                <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
                <span class="vx-session-name">Refactor agent session timeline</span>
                <span class="vx-session-status"><span class="vx-session-state is-running"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span></span>
              </div>
              <div class="vx-session-row">
                <span class="vx-agent-logo"><img src=${claude} alt="" /></span>
                <span class="vx-session-name">Fix flaky worktree merge test</span>
                <span class="vx-session-status"><span class="vx-session-state is-running"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span></span>
              </div>
              <div class="vx-session-row">
                <span class="vx-agent-logo"><img src=${gemini} alt="" /></span>
                <span class="vx-session-name">Polish composer empty state</span>
                <span class="vx-session-status"><span class="wb-unread" aria-hidden="true"></span><span class="vx-session-time">2h</span></span>
              </div>
            </div>
            <div class="wb-turnline">
              <span class="wb-turnline-agent"><img src=${openaiLight} alt="" /></span>
              <strong>Worked for 1m 32s</strong>
              <span class="wb-dim">HTML Canvas · 3 files changed</span>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">02</span><i data-lucide="message-square"></i></div>
          <h3 data-i18n="bento.sessions.title">Agent sessions &amp; Intelligent UI</h3>
          <p data-i18n="bento.sessions.copy">Structured timelines with reasoning, plans, tool calls, interactive native UI cards and sandboxed HTML canvases, next-input prediction, Prompt Polish, cross-worktree splits, and subagent delegation.</p>
          <div class="bento-foot" data-i18n="bento.sessions.foot">Intelligent UI · Splits · Delegation</div>
          <a class="bento-doc-link" href="${docsUrl("sessions")}" data-docs-page="sessions" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="git-pull-request"></i><strong>Repo Hub</strong><span class="wb-bar-meta">GitHub · GitLab · Forgejo</span></div>
            <div class="wb-bot-mini">
              <div class="wb-rh-row"><i data-lucide="git-pull-request"></i><span>#418 feat(bot): SayGo subtitles &amp; STT</span><b>+412</b></div>
              <div class="wb-rh-row"><i data-lucide="git-pull-request"></i><span>#415 perf(remote): binary relay frames</span><b>+289</b></div>
              <div class="wb-rh-row"><i data-lucide="git-branch"></i><span>Local Branches · main · 3 worktrees</span><b>3</b></div>
              <div class="wb-footline"><i data-lucide="shield-check"></i><span>Repo Steward</span><span class="wb-dim">AI PR review · CI triage</span></div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">03</span><i data-lucide="git-pull-request"></i></div>
          <h3 data-i18n="bento.repohub.title">Repo Hub &amp; Repo Steward</h3>
          <p data-i18n="bento.repohub.copy">Manage GitHub, GitLab, and Forgejo PRs, Issues, CI runs, Releases, Projects V2, and local Git branch graphs — and bind a Bot as Repo Steward for AI PR reviews and CI flake triage.</p>
          <div class="bento-foot" data-i18n="bento.repohub.foot">PRs · Branches · Repo Steward</div>
          <a class="bento-doc-link" href="${docsUrl("repo-hub")}" data-docs-page="repo-hub" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="folder-tree"></i><strong>crates/workbench</strong><span class="wb-bar-meta">35 grammars · Blame</span></div>
            <div class="wb-search"><i data-lucide="search"></i><span>Search workspace files</span></div>
            <div class="wb-split">
              <div class="wb-tree">
                <div class="vx-file-row is-dir" style="--depth:0"><i data-lucide="chevron-down"></i><i data-lucide="folder"></i><span>src</span></div>
                <div class="vx-file-row" style="--depth:1"><i data-lucide="file-code"></i><span>timeline.rs</span></div>
                <div class="vx-file-row is-selected" style="--depth:1"><i data-lucide="file-code"></i><span>worktree.rs</span></div>
                <div class="vx-file-row is-dir" style="--depth:0"><i data-lucide="chevron-down"></i><i data-lucide="folder"></i><span>docs</span></div>
                <div class="vx-file-row" style="--depth:1"><i data-lucide="file-text"></i><span>merge.md</span></div>
              </div>
              <div class="wb-editor">
                <div class="wb-tab is-active"><i data-lucide="file-code"></i><span>worktree.rs</span><i data-lucide="x"></i></div>
                <div class="wb-code">
                  <div class="wb-code-line"><span class="wb-code-no">88</span><code>pub fn queue(request: MergeRequest) {</code></div>
                  <div class="wb-code-line is-del"><span class="wb-code-no">89</span><code>let merge = merge_handoff(previous);</code></div>
                  <div class="wb-code-line is-add"><span class="wb-code-no">89</span><code>let merge = WorktreeBridge::handoff(request);</code></div>
                  <div class="wb-code-line is-add"><span class="wb-code-no">90</span><code>merge.register_backfill();</code></div>
                </div>
                <div class="wb-status"><span>Ln 89, Col 9</span><span>rust · UTF-8 · LF</span></div>
              </div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">04</span><i data-lucide="files"></i></div>
          <h3 data-i18n="bento.workspace.title">Workspace &amp; rich editor</h3>
          <p data-i18n="bento.workspace.copy">35 tree-sitter grammars, Blame, diagnostics, rich Markdown (LaTeX, Mermaid, PlantUML, Alerts), selection translation, and docked Side Chat — with explicit encoding and revision checks.</p>
          <div class="bento-foot" data-i18n="bento.workspace.foot">35 Grammars · Markdown · Side Chat</div>
          <a class="bento-doc-link" href="${docsUrl("code-workbench")}" data-docs-page="code-workbench" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="git-branch"></i><strong>Git</strong><span class="wb-bar-meta">feat/worktree-bridge</span></div>
            <div class="wb-git-tabs">
              <span class="wb-seg"><span class="is-active">Changes</span><span>Commits</span><span>Stashes</span></span>
              <span class="wb-tools"><i data-lucide="download"></i><i data-lucide="upload"></i><i data-lucide="rotate-ccw"></i><i data-lucide="undo-2"></i></span>
            </div>
            <div class="vx-git-row is-dir" style="--depth:0"><span class="vx-checkbox"></span><i data-lucide="folder"></i><span class="vx-git-name">src/workbench</span></div>
            <div class="vx-git-row" style="--depth:1"><span class="vx-checkbox is-checked"><i data-lucide="check"></i></span><i data-lucide="file-code"></i><span class="vx-git-name">timeline.rs</span><span class="vx-diff-add">+86</span><span class="vx-diff-del">−31</span><span class="vx-git-badge">M</span></div>
            <div class="vx-git-row is-selected" style="--depth:1"><span class="vx-checkbox is-checked"><i data-lucide="check"></i></span><i data-lucide="file-code"></i><span class="vx-git-name">worktree.rs</span><span class="vx-diff-add">+31</span><span class="vx-diff-del">−9</span><span class="vx-git-badge">M</span></div>
            <div class="wb-commit">
              <span class="wb-chip">feat<i data-lucide="chevron-down"></i></span>
              <span class="wb-amend"><span class="vx-checkbox"></span>amend</span>
              <span class="wb-commit-field">AI commit message</span>
              <span class="wb-btn is-primary">Commit<b>2</b></span>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">05</span><i data-lucide="git-branch"></i></div>
          <h3 data-i18n="bento.git.title">Git-native review</h3>
          <p data-i18n="bento.git.copy">Status, history, Blame, Stashes, inline conflict resolution, AI commit messages, and inline diff review annotations dispatched straight to an Agent — plus isolated Git worktrees.</p>
          <div class="bento-foot" data-i18n="bento.git.foot">Inline Review · Stashes · Worktrees</div>
          <a class="bento-doc-link" href="${docsUrl("git")}" data-docs-page="git" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-tabstrip">
              <span class="wb-tab is-active"><i data-lucide="square-terminal"></i><span>Vibex Shell</span><i data-lucide="x"></i></span>
              <span class="wb-tab"><i data-lucide="globe"></i><span>Browser</span><i data-lucide="x"></i></span>
              <span class="wb-tab"><i data-lucide="smartphone"></i><span>Phone</span><i data-lucide="x"></i></span>
              <span class="wb-tab-add"><i data-lucide="plus"></i></span>
            </div>
            <div class="wb-term">
              <div class="vx-term-line"><span class="vx-term-prompt">❯</span><span>cargo test -p vibex-workbench</span></div>
              <div class="vx-term-line is-dim">running 35 tests</div>
              <div class="vx-term-line"><span class="is-pass">✓</span><span>worktree::merge_backfill</span><span class="wb-dim">1.24s</span></div>
              <div class="vx-term-line"><span class="is-pass">✓</span><span>worktree::runtime_handoff</span><span class="wb-dim">0.86s</span></div>
              <div class="vx-term-line is-dim">test result: ok. 35 passed · 8.42s</div>
              <div class="vx-term-line"><span class="vx-term-prompt">❯</span><span class="vx-term-cursor"></span></div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">06</span><i data-lucide="square-terminal"></i></div>
          <h3 data-i18n="bento.terminal.title">Terminal, browser &amp; devices</h3>
          <p data-i18n="bento.terminal.copy">Native PTYs with 52 CLI-mode Agents, an embedded CDP browser, guarded Computer Use with virtual desktops, Android Phone Control on virtual displays, and Office/PDF previews.</p>
          <div class="bento-foot" data-i18n="bento.terminal.foot">PTY · Browser · Computer · Phone</div>
          <a class="bento-doc-link" href="${docsUrl("terminal")}" data-docs-page="terminal" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="shield-alert"></i><strong>Command execution</strong><span class="wb-bar-meta">Waiting for you</span></div>
            <div class="wb-approval">
              <div class="wb-approval-cmd"><span class="wb-prompt">$</span><code>cargo test -p vibex-workbench</code></div>
              <div class="wb-approval-meta">
                <span><b>Working directory</b> ~/code/vibex</span>
                <span><b>Arguments</b> -p vibex-workbench</span>
              </div>
              <div class="wb-approval-actions">
                <span class="wb-btn is-danger"><i data-lucide="x"></i>Deny</span>
                <span class="wb-btn"><i data-lucide="check"></i>Approve</span>
                <span class="wb-btn is-primary">Always allow for session</span>
              </div>
            </div>
            <div class="wb-form">
              <div class="wb-form-head"><i data-lucide="list-checks"></i><strong>Elicitation</strong><span class="wb-dim">Text · Boolean · Multi-select</span></div>
              <div class="wb-form-row">
                <span class="wb-input">Release channel</span>
                <span class="wb-choice is-on">stable</span>
                <span class="wb-choice">nightly</span>
                <span class="wb-btn is-sm is-primary">Submit</span>
              </div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">07</span><i data-lucide="shield-check"></i></div>
          <h3 data-i18n="bento.approvals.title">Approvals &amp; typed forms</h3>
          <p data-i18n="bento.approvals.copy">Privileged actions pause with the exact command, working directory, and approval diffs in front of you — and Agents can collect structured answers mid-turn with typed forms.</p>
          <div class="bento-foot" data-i18n="bento.approvals.foot">Exact Permissions · Approval Diffs · Forms</div>
          <a class="bento-doc-link" href="${docsUrl("sessions")}" data-docs-page="sessions" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="bot"></i><strong>Config Center</strong><span class="wb-bar-meta">59 Agents · Gateway</span></div>
            <div class="wb-navpills">
              <span class="is-active"><i data-lucide="bot"></i>Agent</span>
              <span><i data-lucide="server"></i>Providers</span>
              <span><i data-lucide="network"></i>MCP</span>
              <span><i data-lucide="book-open"></i>Skills</span>
            </div>
            <div class="wb-agent">
              <span class="wb-glyph"><img src=${claude} alt="" /></span>
              <span class="wb-col"><strong>Claude Code</strong><small>User CLI · Verified pin</small></span>
              <span class="wb-tools"><i class="is-on" data-lucide="globe"></i><i class="is-on" data-lucide="monitor"></i></span>
              <span class="wb-switch is-on"></span>
            </div>
            <div class="wb-agent is-selected">
              <span class="wb-glyph"><img src=${openaiLight} alt="" /></span>
              <span class="wb-col"><strong>Codex</strong><small>gpt-6-astra · Reasoning Max</small></span>
              <span class="wb-tools"><i class="is-on" data-lucide="globe"></i></span>
              <span class="wb-switch is-on"></span>
            </div>
            <div class="wb-agent">
              <span class="wb-glyph"><img src=${antigravity} alt="" /></span>
              <span class="wb-col"><strong>Antigravity</strong><small>ACP v1.26 · Live quota</small></span>
              <span class="wb-switch is-on"></span>
            </div>
            <div class="wb-footline"><i data-lucide="key-round"></i><span>59 built-in &amp; catalog</span><span class="wb-dim">Zero-config scan</span></div>
          </div>
          <div class="bento-head"><span class="bento-number">08</span><i data-lucide="cpu"></i></div>
          <h3 data-i18n="bento.agents.title">59 Agents &amp; Local Gateway</h3>
          <p data-i18n="bento.agents.copy">59 built-in and catalog ACP Agents with zero-config Tier-0 scan, user CLI priority, managed auto-updates, shared Provider profiles, and a protocol-translating Local Gateway.</p>
          <div class="bento-foot" data-i18n="bento.agents.foot">59 Agents · Auto-Updates · Gateway</div>
          <a class="bento-doc-link" href="${docsUrl("agents-and-providers")}" data-docs-page="agents-and-providers" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="plug"></i><strong>Config Center</strong><span class="wb-bar-meta">In-App Markets</span></div>
            <div class="wb-navpills">
              <span><i data-lucide="bot"></i>Agent</span>
              <span class="is-active"><i data-lucide="network"></i>MCP</span>
              <span><i data-lucide="book-open"></i>Skills</span>
              <span><i data-lucide="file-text"></i>Prompt</span>
            </div>
            <div class="wb-res"><i data-lucide="network"></i><span class="wb-col"><strong>filesystem</strong><small>stdio · @modelcontextprotocol/server-filesystem</small></span><span class="wb-dot"></span></div>
            <div class="wb-res"><i data-lucide="network"></i><span class="wb-col"><strong>github</strong><small>HTTP · api.githubcopilot.com/mcp</small></span><span class="wb-dot"></span></div>
            <div class="wb-res"><i data-lucide="book-open"></i><span class="wb-col"><strong>release-notes</strong><small>Market · Skill</small></span><span class="wb-dot"></span></div>
            <div class="wb-actions"><span class="wb-btn">Market</span><span class="wb-btn">Import</span><span class="wb-btn is-primary">Detect</span><span class="wb-btn">Health</span></div>
          </div>
          <div class="bento-head"><span class="bento-number">09</span><i data-lucide="plug"></i></div>
          <h3 data-i18n="bento.resources.title">MCP, Skills &amp; Prompts</h3>
          <p data-i18n="bento.resources.copy">Install MCP servers and Skills from in-app markets, write reusable Prompts, and scope every resource per Agent from one unified NSH Config Center.</p>
          <div class="bento-foot" data-i18n="bento.resources.foot">Markets · MCP · Skills · Prompts</div>
          <a class="bento-doc-link" href="${docsUrl("mcp-and-skills")}" data-docs-page="mcp-and-skills" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="folder-open"></i><strong>Multi-Instance</strong><span class="wb-bar-meta">Single · All · Online</span></div>
            <div class="vx-project-row">
              <span class="vx-project-logo"><img src=${vibexStartupMark} alt="" /></span>
              <strong>vibex</strong>
              <span class="vx-count-badge">8</span>
            </div>
            <div class="wb-ws-list">
              <div class="wb-ws is-selected">
                <i data-lucide="git-branch"></i>
                <span class="wb-col"><strong>Local · MacBook Pro</strong><small>Current checkout</small></span>
                <span class="wb-check"><i data-lucide="check"></i></span>
              </div>
              <div class="wb-ws">
                <i data-lucide="server"></i>
                <span class="wb-col"><strong>build-linux · SSH</strong><small>feat/worktree-bridge</small></span>
                <span class="wb-pill">3 sessions</span>
              </div>
              <div class="wb-ws is-new">
                <i data-lucide="copy"></i>
                <span class="wb-col"><strong>Clone session across hosts</strong><small>Preserves timeline &amp; cache</small></span>
              </div>
            </div>
            <div class="wb-footline"><i data-lucide="search"></i><span>@host global search</span><span class="wb-switch is-on"></span></div>
          </div>
          <div class="bento-head"><span class="bento-number">10</span><i data-lucide="folder-open"></i></div>
          <h3 data-i18n="bento.workspaces.title">Multi-instance &amp; Workspaces</h3>
          <p data-i18n="bento.workspaces.copy">Unify local checkouts, isolated Git worktrees, SSH/WSL runtimes, and self-hosted vibex-server in one pooled sidebar — with cross-instance search and native session cloning.</p>
          <div class="bento-foot" data-i18n="bento.workspaces.foot">Runtime Pool · Worktrees · Cloning</div>
          <a class="bento-doc-link" href="${docsUrl("workspaces")}" data-docs-page="workspaces" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="server"></i><strong>Compute &amp; Port</strong><span class="wb-bar-meta">Remote v2 E2E</span></div>
            <div class="wb-bot-mini">
              <div class="wb-compute-row"><strong><i data-lucide="cpu"></i>gpu-box · Linux</strong><span class="wb-compute-badge">Ready</span></div>
              <div class="wb-rh-row"><i data-lucide="square-terminal"></i><span>vibex_remote_exec · cargo test</span><b>18.4s</b></div>
              <div class="wb-rh-row"><i data-lucide="shield-check"></i><span>Wipe receipt verified · receipts.jsonl</span><b>OK</b></div>
              <div class="wb-footline"><i data-lucide="download"></i><span>Project Port v1</span><span class="wb-dim">Git + Worktrees + Sessions</span></div>
            </div>
          </div>
          <div class="bento-head"><span class="bento-number">11</span><i data-lucide="server"></i></div>
          <h3 data-i18n="bento.compute.title">Compute Worker &amp; Project Port</h3>
          <p data-i18n="bento.compute.copy">Dispatch approved build and test jobs to paired Linux/macOS Compute Workers with verified wipe receipts, and migrate complete projects across devices with resumable Project Port.</p>
          <div class="bento-foot" data-i18n="bento.compute.foot">Remote Jobs · Wipe Receipts · Project Port</div>
          <a class="bento-doc-link" href="${docsUrl("compute-and-port")}" data-docs-page="compute-and-port" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>

        <article class="bento-card reveal">
          <div class="bento-shot" aria-hidden="true">
            <div class="wb-bar"><i data-lucide="chart-column"></i><strong>Usage Statistics</strong><span class="wb-bar-meta">All instances · 7d</span></div>
            <div class="wb-range"><span>Today</span><span class="is-active">7 days</span><span>30 days</span><span>All</span></div>
            <div class="wb-metrics">
              <span class="wb-metric"><span>Total tokens</span><strong>55.26B</strong></span>
              <span class="wb-metric"><span>Quotas</span><strong>27 live</strong></span>
              <span class="wb-metric"><span>Cache hit</span><strong>62%</strong></span>
            </div>
            <div class="vx-usage-modelrow"><span class="vx-usage-modelname">gpt-6-astra</span><div class="vx-usage-modelbar"><span style="width:82%"></span></div><b>24.18B</b></div>
            <div class="vx-usage-modelrow"><span class="vx-usage-modelname">claude-sonnet-4.5</span><div class="vx-usage-modelbar"><span style="width:58%"></span></div><b>16.64B</b></div>
            <div class="wb-notice"><i data-lucide="bell"></i><span>Context map &amp; crash-safe replay</span><span class="wb-unread" aria-hidden="true"></span></div>
          </div>
          <div class="bento-head"><span class="bento-number">12</span><i data-lucide="activity"></i></div>
          <h3 data-i18n="bento.usage.title">Usage, quotas &amp; continuity</h3>
          <p data-i18n="bento.usage.copy">Cross-instance token accounting, live subscription quota telemetry for 27 Agents, an interactive context map treemap, and crash-resilient timelines that recover across restarts.</p>
          <div class="bento-foot" data-i18n="bento.usage.foot">Cross-Instance · 27 Quotas · Recovery</div>
          <a class="bento-doc-link" href="${docsUrl("usage")}" data-docs-page="usage" target="_blank" rel="noreferrer"><i data-lucide="book-open"></i><span data-i18n-text="bento.readMore"></span><i data-lucide="arrow-up-right"></i></a>
        </article>
      </div>
    </section>

    <section class="agents-section" id="agents">
      <div class="section-shell">
        <div class="agents-head reveal">
          <h2>Bring your own agents</h2>
        </div>

        <div class="agent-registry reveal">
          <div class="agent-marquee" role="group" aria-label="Built-in agents" data-agent-marquee>
            ${agentRowsMarkup()}
          </div>
          <p class="agent-marquee-note">
            <span data-i18n="agents.builtin">59 built-in &amp; catalog agents</span>
            <span class="agent-marquee-sep" aria-hidden="true"></span>
            <span data-i18n="agents.cli">52 native CLI</span>
            <span class="agent-marquee-sep" aria-hidden="true"></span>
            <span data-acp-chip>Any ACP-compatible agent</span>
          </p>
          <div class="agent-registry-foot">
            <span class="agents-missing">
              <span>Missing yours?</span>
              <a href="${githubUrl}/issues" target="_blank" rel="noreferrer">Register it on GitHub <i data-lucide="arrow-up-right"></i></a>
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="final-cta">
      <div class="final-glow" aria-hidden="true"></div>
      <div class="section-shell final-inner reveal">
        <img src=${vibexMark} alt="" />
        <h2>Your agents. Your workspace. Your control<br />from prompt to commit, desktop to mobile</h2>
        <div class="final-actions">
          <a class="button button-primary" href="${githubUrl}/releases" target="_blank" rel="noreferrer">Get Vibex <i data-lucide="arrow-right"></i></a>
          <a class="text-link" href="${githubUrl}" target="_blank" rel="noreferrer"><i data-lucide="github"></i> Star on GitHub <i data-lucide="arrow-up-right"></i></a>
        </div>
        <span class="final-platforms" data-final-platforms>Free and open source · Linux · macOS · Windows · iOS · Android</span>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-main section-shell">
      <div class="footer-brand">
        <a class="wordmark" href="#top"><span class="brand-mark"><img src=${vibexStartupMark} alt="" /></span><span>ibex</span></a>
        <p>The local-first AI coding workbench.</p>
      </div>
      <div class="footer-links">
        <div><span data-i18n="footer.product">Product</span><a href="#bot" data-i18n="footer.bot">Vibex Bot</a><a href="#product" data-i18n="footer.workbench">Workbench</a><a href="#mobile" data-i18n="footer.mobile">Mobile</a><a href="#tui" data-i18n="footer.terminal">Terminal</a><a href="${githubUrl}/releases" target="_blank" rel="noreferrer" data-i18n="footer.releases">Releases</a></div>
        <div><span data-i18n="footer.resources">Resources</span><a href="${docsUrl()}" data-docs-page="" target="_blank" rel="noreferrer" data-i18n="footer.documentation">Documentation</a><a href="${docsUrl("troubleshooting")}" data-docs-page="troubleshooting" target="_blank" rel="noreferrer" data-i18n="footer.troubleshooting">Troubleshooting</a><a href="${githubUrl}" target="_blank" rel="noreferrer">GitHub</a><a href="${githubUrl}/issues" target="_blank" rel="noreferrer" data-i18n="footer.issues">Issues</a></div>
        <div><span data-i18n="footer.project">Project</span><a href="${githubUrl}/blob/main/LICENSE" target="_blank" rel="noreferrer" data-i18n="footer.license">License</a><a href="${docsUrl("changelog")}" data-docs-page="changelog" target="_blank" rel="noreferrer" data-i18n="footer.changelog">Changelog</a><a href="${githubUrl}/graphs/contributors" target="_blank" rel="noreferrer" data-i18n="footer.contributors">Contributors</a></div>
      </div>
    </div>
    <div class="footer-bottom section-shell">
      <span>© <span data-year></span> Vibex contributors</span>
      <span>AGPL-3.0-or-later</span>
      <a href="#top">Back to top <i data-lucide="arrow-up-right"></i></a>
    </div>
  </footer>

`;

function renderIcons() {
  createIcons({
    icons: {
    ArrowRight,
    ArrowUp,
    ArrowUpRight,
    ArrowUpToLine,
    ArrowDownWideNarrow,
    ArrowDown,
    Activity,
    AtSign,
    Bell,
    CalendarClock,
    ChartColumn,
    Files,
    FolderTree,
    Image: ImageIcon,
    ArrowLeft,
    Battery,
    BookOpen,
    Brain,
    Bot,
    Braces,
    Building2,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ChevronsDownUp,
    ChevronsRight,
    ChevronsRightLeft,
    CircleDot,
    CircleCheck,
    CircleUser,
    Clock3,
    Clock,
    Clipboard,
    Code2,
    Copy,
    Cpu,
    Crosshair,
    Database,
    Download,
    Eye,
    EyeOff,
    ExternalLink,
    File,
    FileCode,
    FileCog,
    FileDiff,
    FileJson,
    FileKey,
    FilePlus,
    FileText,
    Folder,
    FolderOpen,
    GitBranch,
    GitCommitHorizontal,
    GitMerge,
    Github,
    Ellipsis,
    Globe,
    Globe2,
    GripVertical,
    KeyRound,
    Layers3,
    ListChecks,
    LoaderCircle,
    Laptop,
    Map,
    LockKeyhole,
    Maximize2,
    Menu,
    Minus,
    Monitor,
    Moon,
    MessageSquare,
    Network,
    PanelLeft,
    PanelLeftClose,
    PanelRightClose,
    Paperclip,
    Pause,
    Pencil,
    Play,
    Plug,
    PlugZap,
    Plus,
    RefreshCw,
    Radio,
    Redo2,
    RotateCcw,
    Search,
    ScanLine,
    Settings,
    History,
    SlidersHorizontal,
    CircleHelp,
    CircleX,
    ClipboardPaste,
    ShieldCheck,
    ShieldAlert,
    Signal,
    Smartphone,
    Square,
    Sparkles,
    Star,
    Settings2,
    SquareTerminal,
    Tag,
    Trash2,
    SunMedium,
    TriangleAlert,
    Undo2,
    Upload,
    UserRound,
    Users,
    GitPullRequest,
    Wifi,
    X,
    Zap,
    Mic,
    ChartPie,
    LayoutDashboard,
    HardDrive,
    Inbox,
    "Import": ImportIcon,
    Info,
    ListTree,
    Layers,
    RotateCw,
    Boxes,
    Columns2,
    Maximize,
    PanelRight,
    Pin,
    ChevronUp,
    CircleAlert,
    Gauge,
    ListFilter,
    MessageSquarePlus,
    Minimize2,
    Route,
    Server,
    Share,
    Calendar,
    Equal,
    Gift,
    Lightbulb,
    MessageCircle,
    Newspaper,
    Phone,
    SquareCheck,
  },
  });
}

renderIcons();

let botShowcase = null;

const textBindings = [
  [".skip-link", "accessibility.skip"],
  ['[data-nav="bot"]', "nav.bot"],
  ['[data-nav="product"]', "nav.product"],
  ['[data-nav="agents"]', "nav.agents"],
  ['[data-nav="mobile"]', "nav.mobile"],
  ['[data-nav="tui"]', "nav.tui"],
  ['[data-nav="docs"]', "nav.docs"],
  [".nav-actions .button-light", "nav.get"],
  [".final-actions .button-primary", "nav.get"],
  ["[data-desktop-tab=\"agent\"]", "showcase.desktop.agent"],
  ["[data-desktop-tab=\"files\"]", "showcase.desktop.files"],
  ["[data-desktop-tab=\"repohub\"]", "showcase.desktop.repohub"],
  ["[data-desktop-tab=\"management\"]", "showcase.desktop.management"],
  ["[data-desktop-tab=\"usage\"]", "showcase.desktop.usage"],
  ["[data-desktop-tab=\"phone\"]", "showcase.desktop.phoneControl"],
  ["[data-desktop-tab=\"external\"]", "showcase.desktop.externalControl"],
  [".hero-lede", "hero.lede"],
  ["[data-hero-docs]", "hero.docs"],
  [".workbench-heading p", "workbench.copy"],
  ["[data-acp-chip]", "agents.acp"],
  [".agents-missing span", "agents.missing"],
  [".agents-missing a", "agents.register"],
  [".mobile-head p", "remote.copy"],
  ["[data-remote-docs]", "remote.docs"],
  ["[data-tui-doc]", "tui.doc"],
  [".final-actions .text-link", "cta.star"],
  [".footer-brand p", "footer.tagline"],
  [".footer-bottom > a", "footer.back"],
];

const htmlBindings = [
  [".hero h1", "hero.title"],
  [".workbench-heading h2", "workbench.title"],
  [".agents-head h2", "agents.title"],
  [".final-inner h2", "cta.title"],
];

const attrBindings = [
  [".skip-link", "aria-label", "accessibility.skip"],
  [".wordmark", "aria-label", "accessibility.home"],
  [".desktop-nav", "aria-label", "nav.primary"],
  ["[data-desktop-tablist]", "aria-label", "showcase.desktop.aria"],
  [".desktop-app", "aria-label", "showcase.desktop.aria"],
  ["[data-agent-marquee]", "aria-label", "agents.marqueeLabel"],
  [".phone-device", "aria-label", "remote.aria"],
  ["[data-tui-tablist]", "aria-label", "tui.aria"],
  ["[data-tui-grid]", "aria-label", "tui.aria"],
];

function setOwnText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    const textNode = [...element.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    if (textNode) {
      textNode.textContent = ` ${value}`;
    } else {
      element.append(document.createTextNode(value));
    }
  });
}

function setBindingText(selector, key, vars) {
  let text = translate(currentLanguage, key);
  for (const [name, value] of Object.entries(vars ?? {})) {
    text = text.replaceAll(`{${name}}`, value);
  }
  setOwnText(selector, text);
}

function applyLanguage(language, { persist = true } = {}) {
  currentLanguage = language === "zh" ? "zh" : "en";
  if (persist) storeLanguage(currentLanguage);

  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.title = translate(currentLanguage, "meta.title");
  document.querySelector('meta[name="description"]')?.setAttribute("content", translate(currentLanguage, "meta.description"));
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", translate(currentLanguage, "meta.title"));
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", translate(currentLanguage, "meta.ogDescription"));
  document.querySelector('meta[property="og:locale"]')?.setAttribute("content", currentLanguage === "zh" ? "zh_CN" : "en_US");

  textBindings.forEach(([selector, key]) => setBindingText(selector, key));
  htmlBindings.forEach(([selector, key]) => {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = translate(currentLanguage, key);
  });
  attrBindings.forEach(([selector, attribute, key]) => {
    document.querySelectorAll(selector).forEach((element) => element.setAttribute(attribute, translate(currentLanguage, key)));
  });
  // Documentation links always follow the active language: zh-CN docs live at
  // the docs root, English pages under /en/.
  document.querySelectorAll("[data-docs-page]").forEach((element) => {
    element.setAttribute("href", docsUrl(element.dataset.docsPage));
  });
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(currentLanguage, element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-text]").forEach((element) => {
    element.textContent = translate(currentLanguage, element.dataset.i18nText);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = translate(currentLanguage, element.dataset.i18nHtml);
  });

  const activeMobileView = document.querySelector("[data-mobile-view].is-active")?.dataset.mobileView;
  // setMobileView re-runs the active scene's demo so its dynamic copy
  // rebuilds in the new language (static chrome is re-derived by the passes
  // above).
  if (activeMobileView) setMobileView(activeMobileView);

  botShowcase?.syncLanguage();

  // The terminal showcase is a frame of the client in the reader's own
  // language, so the scene on screen is repainted with the copy — a Chinese
  // label is twice as wide per character, and the frame it wraps into is the
  // client's, not this page's — and the rail is re-measured at once and again
  // once the desc expand transition has settled on the new text.
  renderTuiFrame(activeTuiView());
  syncTuiThumb();
  window.setTimeout(syncTuiThumb, 260);

  const menuOpen = menuButton?.getAttribute("aria-expanded") === "true";
  menuButton?.setAttribute("aria-label", translate(currentLanguage, menuOpen ? "nav.close" : "nav.open"));
  document.querySelectorAll("[data-language-switcher]").forEach((switcher) => {
    switcher.setAttribute("aria-label", translate(currentLanguage, "language.label"));
    const trigger = switcher.querySelector("[data-language-trigger]");
    const currentLabel = translate(currentLanguage, currentLanguage === "zh" ? "language.name.chinese" : "language.name.english");
    trigger?.querySelector("[data-language-current]")?.replaceChildren(document.createTextNode(currentLabel));
    trigger?.setAttribute("aria-label", translate(currentLanguage, "language.label"));
    switcher.querySelectorAll("[data-language]").forEach((option) => {
      const language = option.dataset.language;
      const selected = language === currentLanguage;
      const label = translate(currentLanguage, language === "zh" ? "language.name.chinese" : "language.name.english");
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-selected", String(selected));
      option.setAttribute("aria-label", label);
      option.querySelector("[data-language-name]")?.replaceChildren(document.createTextNode(label));
    });
  });
  setBindingText(".mobile-language > span", "language.label");
  setBindingText(
    "[data-hero-download]",
    downloadPlatform ? "hero.download" : "hero.download.generic",
    downloadPlatform ? { platform: downloadPlatform } : undefined,
  );
  setBindingText("[data-hero-github]", "hero.github");
  setBindingText("[data-hero-download-options]", "hero.downloadOptions");
  setBindingText("[data-hero-supports]", "hero.supports");
  setBindingText("[data-hero-more-agents]", "hero.moreAgents");
  setBindingText("[data-final-platforms]", "cta.platforms");

  // The showcase keeps stateful demo labels (session title, runtime chip,
  // agent filter) outside of i18n bindings; re-sync them after the bindings
  // pass so a language switch never leaves a stale mix behind.
  syncRuntimeLabels();
  syncUsageAgentLabel();
  syncSessionTitleText();
  syncMgmtCounts();

  const activeDesktopView = desktopShowcase?.querySelector("[data-desktop-view].is-active")?.dataset.desktopView;
  // setDesktopView re-runs the active view's demo so its typed copy rebuilds
  // in the new language (the titlebar/rail states are re-derived there too).
  if (activeDesktopView) setDesktopView(activeDesktopView, { restore: true });
  desktopShowcase?.querySelector(".desktop-sweep")?.setAttribute("aria-label", translate(currentLanguage, "showcase.desktop.sweep"));

  const copyright = document.querySelector(".footer-bottom > span:first-child");
  if (copyright) copyright.innerHTML = `© <span data-year>${new Date().getFullYear()}</span> ${translate(currentLanguage, "footer.copyright")}`;
}

const menuButton = document.querySelector("[data-menu-button]");
const mobileNav = document.querySelector("[data-mobile-nav]");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", translate(currentLanguage, open ? "nav.close" : "nav.open"));
  menuButton.classList.toggle("is-open", open);
  mobileNav.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

const header = document.querySelector("[data-header]");
const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const desktopShowcase = document.querySelector("[data-desktop-showcase]");
const desktopViewport = desktopShowcase?.querySelector("[data-desktop-viewport]");
const desktopCanvas = desktopShowcase?.querySelector("[data-desktop-canvas]");
const desktopApp = desktopCanvas?.querySelector(".desktop-app");
const DESKTOP_CANVAS_WIDTH = 1280;
const DESKTOP_CANVAS_HEIGHT = 800;

function resizeDesktopShowcase() {
  if (!desktopViewport || !desktopCanvas) return;
  const scale = desktopViewport.clientWidth / DESKTOP_CANVAS_WIDTH;
  desktopCanvas.style.setProperty("--desktop-scale", String(scale));
  desktopViewport.style.height = `${Math.ceil(DESKTOP_CANVAS_HEIGHT * scale)}px`;
}

if (desktopViewport && desktopCanvas) {
  resizeDesktopShowcase();
  new ResizeObserver(resizeDesktopShowcase).observe(desktopViewport);
}

const DESKTOP_VIEWS = ["agent", "files", "repohub", "management", "usage", "phone", "external"];
const RAIL_LABEL_KEYS = {
  files: "showcase.desktop.railFiles",
  git: "showcase.desktop.railGit",
};
// Catalog snapshot mirrors the desktop app's user-visible Agent list
// (vibex_core::is_user_visible_agent), grouped enabled-first like the real
// Config Center, with subtitles showing config counts or check status.
// The Agent detail header names the Agent and the adapter it is connected
// through — the same descriptions the built-in catalog and the ACP registry
// carry (crates/core/src/agent_config.rs, crates/core/src/acp_catalog.rs).
const MANAGEMENT_AGENT_KEYS = {
  codex: { logo: openaiLight, name: "Codex", desc: "Codex connected through ACP" },
  claude: { logo: claude, name: "Claude Code", desc: "Claude Code connected through ACP" },
  gemini: { logo: gemini, name: "Gemini CLI", desc: "Google's official CLI for Gemini" },
  opencode: { logo: opencode, name: "OpenCode", desc: "OpenCode agent connected through ACP" },
  antigravity: { logo: antigravity, name: "Google Antigravity", desc: "Google's AI coding agent connected through its first-party ACP server" },
  copilot: { logo: copilotLight, name: "GitHub Copilot", desc: "GitHub Copilot CLI agent connected through ACP" },
  grok: { logo: grokLight, name: "Grok Build", desc: "xAI's Grok Build agentic coding CLI with plan mode and parallel subagents" },
  pi: { logo: piLight, name: "Pi", desc: "Pi coding agent connected through ACP" },
  zcode: { logo: zcodeLight, name: "ZCode", desc: "ZCode connected through the managed zcode-acp-server bridge" },
  cline: { logo: clineLight, name: "Cline", desc: "Autonomous coding agent CLI — creating and editing files, running commands, using the browser" },
  "codebuddy-code": { logo: codebuddyCode, name: "Codebuddy", desc: "Tencent Cloud's official intelligent coding tool" },
  cursor: { logo: cursorLight, name: "Cursor", desc: "Cursor's coding agent" },
  "deepseek-harness": { logo: deepseekHarness, name: "DeepSeek Harness", desc: "DeepSeek Harness coding agent connected through the deepseek-harness-acp bridge." },
  devin: { logo: devinLight, name: "Devin CLI", desc: "Cognition's Devin for Terminal via Agent Client Protocol" },
  hermes: { logo: hermesLight, name: "Hermes", desc: "Nous Research self-improving AI agent" },
  kimi: { logo: kimi, name: "Kimi Code CLI", desc: "Moonshot AI's open-source terminal coding agent" },
};

function setPreviewOpen(open) {
  desktopShowcase?.querySelector("[data-desktop-preview]")?.classList.toggle("is-hidden", !open);
}

function setDesktopRail(railKey) {
  if (!desktopShowcase) return;
  const rail = ["files", "git"].includes(railKey) ? railKey : "files";
  desktopShowcase.querySelectorAll("[data-rail-mode]").forEach((mode) => {
    mode.hidden = mode.dataset.railMode !== rail;
  });
  desktopShowcase.querySelectorAll("[data-desktop-rail]").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.desktopRail === rail);
  });
  const title = desktopShowcase.querySelector("[data-desktop-rail-title]");
  if (title) title.textContent = translate(currentLanguage, RAIL_LABEL_KEYS[rail]);
}

function setGitTab(tabKey) {
  if (!desktopShowcase) return;
  const tab = ["changes", "commits"].includes(tabKey) ? tabKey : "changes";
  desktopShowcase.querySelectorAll("[data-git-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.gitTab === tab);
  });
  desktopShowcase.querySelectorAll("[data-git-page]").forEach((page) => {
    page.hidden = page.dataset.gitPage !== tab;
  });
}

const MANAGEMENT_PROVIDER_ITEMS = {
  openai: { logo: openaiLight, name: "OpenAI", url: "https://api.openai.com/v1", models: "gpt-6-astra · gpt-5.1 · gpt-5-mini · o3", note: "Shared credentials managed once and bound directly to enabled Agents or routed through Local Gateway." },
  anthropic: { logo: claude, name: "Anthropic", url: "https://api.anthropic.com/v1", models: "claude-opus-4.1 · claude-sonnet-4.5 · claude-haiku-4", note: "Shared Anthropic profile with prompt caching and extended thinking enabled across bound Agents." },
  openrouter: { icon: "globe-2", name: "OpenRouter", url: "https://openrouter.ai/api/v1", models: "8 models · Multi-provider fallback", note: "Shared OpenRouter credentials available to Codex, Claude Code and Pi." },
  "route-default": { icon: "route", name: "Default coding", url: "Route group · Primary route", models: "OpenAI (gpt-6-astra) → Anthropic (claude-sonnet-4.5)", note: "Automatic failover across shared providers with alias mapping exposed through Local Gateway." },
};

function setMgmtTab(tabKey) {
  if (!desktopShowcase) return;
  const tab = ["agents", "providers", "mcp", "skills", "prompts"].includes(tabKey) ? tabKey : "agents";
  desktopShowcase.querySelectorAll("[data-mgmt-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mgmtTab === tab);
  });
  desktopShowcase.querySelectorAll("[data-mgmt-pane]").forEach((pane) => {
    pane.hidden = pane.dataset.mgmtPane !== tab;
  });
  // Each section carries its own context sidebar in the app (Agent list /
  // Providers / MCP resources / Skills / Prompts), so swap both together.
  desktopShowcase.querySelectorAll("[data-mgmt-sidebar]").forEach((sidebar) => {
    sidebar.hidden = sidebar.dataset.mgmtSidebar !== tab;
  });
}

function selectMgmtProvider(itemKey) {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-mgmt-prov-item]").forEach((row) => {
    row.classList.toggle("is-selected", row.dataset.mgmtProvItem === itemKey);
  });
  const isGateway = itemKey === "gateway";
  desktopShowcase.querySelectorAll("[data-mgmt-prov-view]").forEach((view) => {
    view.hidden = view.dataset.mgmtProvView !== (isGateway ? "gateway" : "provider");
  });
  if (isGateway) return;
  const meta = MANAGEMENT_PROVIDER_ITEMS[itemKey] ?? MANAGEMENT_PROVIDER_ITEMS.openai;
  const glyph = desktopShowcase.querySelector("[data-prov-detail-glyph]");
  if (glyph) {
    glyph.innerHTML = meta.logo ? `<img src=${meta.logo} alt="" />` : `<i data-lucide="${meta.icon}"></i>`;
    renderIcons();
  }
  const name = desktopShowcase.querySelector("[data-prov-detail-name]");
  if (name) name.textContent = meta.name;
  const url = desktopShowcase.querySelector("[data-prov-detail-url]");
  if (url) url.textContent = meta.url;
  const models = desktopShowcase.querySelector("[data-prov-detail-models]");
  if (models) models.textContent = meta.models;
  const note = desktopShowcase.querySelector("[data-prov-detail-note]");
  if (note) note.textContent = meta.note;
}

function setGatewayTab(tabKey) {
  if (!desktopShowcase) return;
  const tab = ["overview", "routing", "keys"].includes(tabKey) ? tabKey : "overview";
  desktopShowcase.querySelectorAll("[data-gw-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.gwTab === tab);
  });
  desktopShowcase.querySelectorAll("[data-gw-page]").forEach((page) => {
    page.hidden = page.dataset.gwPage !== tab;
  });
}

function setRankedTab(tabKey) {
  if (!desktopShowcase) return;
  const tab = ["models", "agents", "projects", "sessions"].includes(tabKey) ? tabKey : "models";
  desktopShowcase.querySelectorAll("[data-ranked-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.rankedTab === tab);
  });
  desktopShowcase.querySelectorAll("[data-ranked-page]").forEach((page) => {
    page.hidden = page.dataset.rankedPage !== tab;
  });
}

function setQuotaScope(scopeKey) {
  if (!desktopShowcase) return;
  const scope = scopeKey === "all" ? "all" : "active";
  desktopShowcase.querySelectorAll("[data-quota-scope]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.quotaScope === scope);
  });
  desktopShowcase.querySelectorAll("[data-quota-extra]").forEach((card) => {
    card.hidden = scope !== "all";
  });
}

function selectMgmtAgent(agentKey) {
  if (!desktopShowcase) return;
  const meta = MANAGEMENT_AGENT_KEYS[agentKey] ?? MANAGEMENT_AGENT_KEYS.codex;
  desktopShowcase.querySelectorAll("[data-mgmt-agent]").forEach((row) => {
    row.classList.toggle("is-selected", row.dataset.mgmtAgent === agentKey);
  });
  const logo = desktopShowcase.querySelector("[data-mgmt-logo] img");
  if (logo) logo.src = meta.logo;
  const name = desktopShowcase.querySelector("[data-mgmt-name]");
  if (name) name.textContent = meta.name;
  const desc = desktopShowcase.querySelector("[data-mgmt-desc]");
  if (desc) desc.textContent = meta.desc;
}

function hideDualStages() {
  const scope = desktopApp ?? desktopShowcase;
  if (!scope) return;
  scope.classList.remove("is-dual-active");
  scope.querySelectorAll("[data-dual-stage]").forEach((stage) => {
    stage.hidden = true;
  });
}

function showDualStage(stageKey) {
  const scope = desktopApp ?? desktopShowcase;
  if (!scope) return;
  scope.classList.add("is-dual-active");
  scope.querySelectorAll("[data-dual-stage]").forEach((stage) => {
    stage.hidden = stage.dataset.dualStage !== stageKey;
  });
}

function setDesktopView(viewKey, { restore = false } = {}) {
  if (!desktopShowcase) return;
  const view = DESKTOP_VIEWS.includes(viewKey) ? viewKey : "agent";
  desktopShowcase.querySelectorAll("[data-desktop-view]").forEach((tab) => {
    const active = tab.dataset.desktopView === view;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  // Each view is a full demo sequence: the agent view walks the new-session
  // flow into a running turn, the Files & Git view drives the integrated
  // tools, Config Center / Usage Statistics swap the whole center surface,
  // and Phone Control / External Control open the dual-device stages.
  hidePairingDialog();
  if (view !== "phone" && view !== "external") {
    hideDualStages();
  }
  switch (view) {
    case "agent":
      // The demo restarts every time (also after a language switch, so the
      // typed copy rebuilds in the new language).
      startAgentDemo();
      break;
    case "files":
      startToolsDemo();
      break;
    case "repohub":
      startRepoHubDemo();
      break;
    case "management":
      startManagementDemo();
      break;
    case "usage":
      startUsageDemo();
      break;
    case "phone":
      startPhoneControlDemo();
      break;
    case "external":
      startExternalControlDemo();
      break;
  }
  syncTitleSection(view);
  syncSessionTitle(view === "agent" || view === "files");
  desktopShowcase.querySelectorAll("[data-desktop-side]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.desktopSide === view);
  });
  syncShowcaseThumb();
  resetShowcaseProgress();
}

function syncShowcaseThumb() {
  const tablist = desktopShowcase?.querySelector("[data-desktop-tablist]");
  const thumb = tablist?.querySelector("[data-desktop-thumb]");
  const active = tablist?.querySelector("[data-desktop-view].is-active");
  if (!thumb || !active) return;
  thumb.style.width = `${active.offsetWidth}px`;
  // offsetLeft is measured from the tablist's inner border edge, which is
  // exactly the thumb's absolute-positioning origin (left: 0).
  thumb.style.transform = `translateX(${active.offsetLeft}px)`;
  thumb.style.opacity = "1";
}

function setActivePanel(panelKey) {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-desktop-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.desktopPanel === panelKey);
  });
}

function syncSessionTitle(visible) {
  // The app only paints the session context — heading plus its actions menu —
  // for an open session: on the new-session home the centre segment stays
  // empty even though the agent workbench owns the surface.
  const homeActive = Boolean(desktopShowcase?.querySelector('[data-desktop-panel="home"].is-active'));
  desktopShowcase?.querySelector("[data-desktop-title-main]")?.classList.toggle("is-title-hidden", !visible || homeActive);
  // The heading always names whatever session the workbench has open.
  syncSessionTitleText();
}

// The floating chrome's centre segment: a session heading on the agent
// workbench, a mode plate on Config Center, a titled plate plus refresh on
// Usage Statistics. The app swaps the whole segment, never mixes them.
const TITLE_SECTIONS = {
  repohub: { icon: "git-pull-request", label: "showcase.desktop.repohub" },
  management: { icon: "settings-2", label: "showcase.desktop.management" },
  usage: { icon: "activity", label: "showcase.desktop.usage" },
};

function syncTitleSection(view) {
  const main = desktopShowcase?.querySelector("[data-desktop-title-main]");
  if (!main) return;
  const section = TITLE_SECTIONS[view];
  const plate = main.querySelector("[data-desktop-chrome-section]");
  const session = main.querySelector("[data-desktop-chrome-session]");
  if (plate) {
    plate.hidden = !section;
    if (section) {
      const tile = plate.querySelector("[data-desktop-chrome-icon]");
      if (tile) tile.innerHTML = `<i data-lucide="${section.icon}"></i>`;
      const label = plate.querySelector("[data-desktop-chrome-label]");
      if (label) {
        label.setAttribute("data-i18n", section.label);
        label.textContent = translate(currentLanguage, section.label);
      }
      // Only the Usage Statistics plate carries the refresh control; the
      // Config Center plate is a bare tile and label.
      const refresh = plate.querySelector("[data-desktop-chrome-refresh]");
      if (refresh) refresh.hidden = view !== "usage";
      renderIcons();
    }
  }
  if (session) session.hidden = Boolean(section);
}

desktopShowcase?.querySelectorAll("[data-desktop-view]").forEach((tab) => {
  tab.addEventListener("click", () => {
    setDesktopView(tab.dataset.desktopView);  });
});

desktopShowcase?.querySelectorAll("[data-runtime-choice]").forEach((choice) => {
  choice.addEventListener("click", () => {
    selectRuntime(choice.dataset.runtimeChoice);
  });
});

// Rail tabs are the activity-bar buttons only; clicks inside the rail panel
// itself must not re-trigger the mode switch.
desktopShowcase?.querySelectorAll("button[data-desktop-rail]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const shell = desktopShowcase.querySelector("[data-desktop-shell]");
    const alreadyActive = tab.classList.contains("is-active");
    if (alreadyActive) {
      // Toggling the active rail button flips between collapsed and open,
      // matching the app's rail behaviour.
      shell?.classList.toggle("is-rail-collapsed");
    } else {
      shell?.classList.remove("is-rail-collapsed");
      setDesktopRail(tab.dataset.desktopRail);
    }
    // Fullpage agent/usage screens have no rail; an explicit click reopens
    // the workspace frame.
    shell?.classList.remove("is-fullpage");
  });
});

desktopShowcase?.querySelectorAll("[data-git-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    setGitTab(button.dataset.gitTab);  });
});

// Model-provider dropdown on the new-session home: picking an option moves
// the check and updates the chip label; a click elsewhere closes the menu.
desktopShowcase?.querySelectorAll("[data-picker-model]").forEach((option) => {
  option.addEventListener("click", () => {
    selectPickerModel(option.dataset.pickerModel);
    const menu = desktopShowcase.querySelector("[data-picker-menu]");
    const chip = desktopShowcase.querySelector('[data-desktop-action="runtime-picker"]');
    if (menu) menu.hidden = true;
    chip?.setAttribute("aria-expanded", "false");
  });
});

// Usage page agent filter: the label swaps to the picked agent and every
// statistic (metrics, models, daily rows) re-renders from its dataset.
desktopShowcase?.querySelectorAll("[data-usage-agent]").forEach((option) => {
  option.addEventListener("click", () => {
    applyUsageAgent(option.dataset.usageAgent);
    syncUsageAgentLabel();
    const menu = desktopShowcase.querySelector("[data-usage-menu]");
    const filter = desktopShowcase.querySelector('[data-usage-filter="agent"]');
    if (menu) menu.hidden = true;
    filter?.setAttribute("aria-expanded", "false");
  });
});

desktopShowcase?.querySelector('[data-usage-filter="agent"]')?.addEventListener("click", () => {
  const menu = desktopShowcase.querySelector("[data-usage-menu]");
  if (!menu) return;
  const open = menu.hidden;
  menu.hidden = !open;
  desktopShowcase.querySelector('[data-usage-filter="agent"]')?.setAttribute("aria-expanded", String(open));
});

// Git Changes list is delegated: toggling a file row checks its box and
// recomputes the selection chip and the staged diff counters.
desktopShowcase?.querySelector("[data-git-list]")?.addEventListener("click", (event) => {
  const row = event.target.closest("[data-demo-commit-row]");
  if (!row || row.classList.contains("is-dir")) return;
  const box = row.querySelector(".vx-checkbox");
  const checked = row.classList.toggle("is-checked");
  box?.classList.toggle("is-checked", checked);
  syncDirCheckbox(row);
  (desktopApp ?? desktopShowcase).querySelectorAll("[data-git-list] [data-demo-commit-row]").forEach((other) => {
    other.classList.toggle("is-selected", other === row);
  });
  syncGitSelection();
});

// Workspace tree: clicking a file opens its content as a preview tab.
desktopShowcase?.querySelector(".vx-filetree")?.addEventListener("click", (event) => {
  const row = event.target.closest("[data-demo-file]");
  if (!row || row.classList.contains("is-dir")) return;
  (desktopApp ?? desktopShowcase).querySelectorAll(".vx-filetree .vx-file-row").forEach((other) => {
    other.classList.toggle("is-selected", other === row);
  });
  openFilePreview(row.getAttribute("data-demo-file"));
});

// The commit-details panel closes from its own dismiss button.
desktopShowcase?.querySelector("[data-commit-drawer-close]")?.addEventListener("click", () => {
  const drawer = desktopShowcase.querySelector("[data-commit-drawer]");
  if (drawer) drawer.hidden = true;
});

// The provider modal closes from Cancel or the header dismiss button.
desktopShowcase?.querySelectorAll("[data-provider-editor] [data-editor-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const editor = desktopShowcase.querySelector("[data-provider-editor]");
    if (editor) { editor.hidden = true; editor.classList.remove("is-open"); }
  });
});

// Commit history: selecting a card shows its changed-files drawer, and the
// fresh demo commit additionally opens the diff in the preview dock.
desktopShowcase?.querySelector("[data-git-history]")?.addEventListener("click", (event) => {
  const card = event.target.closest(".vx-history-card");
  if (!card) return;
  const row = card.closest(".vx-history-row");
  (desktopApp ?? desktopShowcase).querySelectorAll("[data-git-history] .vx-history-card").forEach((other) => {
    other.classList.toggle("is-selected", other === card);
  });
  const fresh = Boolean(row?.hasAttribute("data-demo-history"));
  if (fresh) {
    openCommitDrawer();
    const commitTab = desktopShowcase.querySelector('[data-preview-tab="commit"]');
    if (commitTab) commitTab.hidden = false;
    setPreviewOpen(true);
    showPreviewTab("commit");
  } else {
    const drawer = desktopShowcase.querySelector("[data-commit-drawer]");
    if (drawer) drawer.hidden = true;
  }
});

// Clicking outside an open dropdown closes it (picker chip, usage filter, usage hover card).
document.addEventListener("click", (event) => {
  const picker = desktopShowcase?.querySelector("[data-picker-menu]");
  if (picker && !picker.hidden && !event.target.closest(".vx-picker")) {
    picker.hidden = true;
    desktopShowcase.querySelector('[data-desktop-action="runtime-picker"]')?.setAttribute("aria-expanded", "false");
  }
  const usageMenu = desktopShowcase?.querySelector("[data-usage-menu]");
  if (usageMenu && !usageMenu.hidden && !event.target.closest(".vx-usage-picker")) {
    usageMenu.hidden = true;
    desktopShowcase.querySelector('[data-usage-filter="agent"]')?.setAttribute("aria-expanded", "false");
  }
  const usageHover = desktopShowcase?.querySelector("[data-usage-hover]");
  if (usageHover && !usageHover.hidden && !event.target.closest("[data-usage-hover-wrap]")) {
    usageHover.hidden = true;
    desktopShowcase.querySelector('[data-desktop-action="usage-hover"]')?.setAttribute("aria-expanded", "false");
  }
});

desktopShowcase?.querySelectorAll("[data-mgmt-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    setMgmtTab(button.dataset.mgmtTab);  });
});

desktopShowcase?.querySelectorAll("[data-mgmt-prov-item]").forEach((button) => {
  button.addEventListener("click", () => {
    selectMgmtProvider(button.dataset.mgmtProvItem);
  });
});

desktopShowcase?.querySelectorAll("[data-gw-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    setGatewayTab(button.dataset.gwTab);
  });
});

desktopShowcase?.querySelectorAll("[data-ranked-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    setRankedTab(button.dataset.rankedTab);
  });
});

desktopShowcase?.querySelectorAll("[data-quota-scope]").forEach((button) => {
  button.addEventListener("click", () => {
    setQuotaScope(button.dataset.quotaScope);
  });
});

desktopShowcase?.querySelectorAll("[data-uh-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.uhTab;
    desktopShowcase.querySelectorAll("[data-uh-tab]").forEach((b) => b.classList.toggle("is-active", b.dataset.uhTab === tab));
    desktopShowcase.querySelectorAll("[data-uh-page]").forEach((p) => { p.hidden = p.dataset.uhPage !== tab; });
  });
});

desktopShowcase?.querySelectorAll("[data-usage-seg] [data-usage-view], .vx-usage-range [data-usage-view]").forEach((button) => {
  button.addEventListener("click", () => {
    setUsageView(button.dataset.usageView);  });
});

function setUsageView(viewKey) {
  if (!desktopShowcase) return;
  const view = ["bars", "heatmap", "models"].includes(viewKey) ? viewKey : "bars";
  desktopShowcase.querySelectorAll("[data-usage-seg] [data-usage-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.usageView === view);
  });
  desktopShowcase.querySelectorAll("[data-usage-page]").forEach((page) => {
    page.hidden = page.dataset.usagePage !== view;
  });
}

desktopShowcase?.querySelectorAll("[data-mgmt-agent]").forEach((row) => {
  row.addEventListener("click", () => {
    selectMgmtAgent(row.dataset.mgmtAgent);  });
});

desktopShowcase?.querySelectorAll("[data-desktop-action]").forEach((action) => {
  action.addEventListener("click", () => {
    const kind = action.dataset.desktopAction;
    if (kind === "sidebar") {
      desktopShowcase.querySelector("[data-desktop-shell]")?.classList.toggle("is-sidebar-collapsed");
      return;
    }
    if (kind === "rail-close") {
      desktopShowcase.querySelector("[data-desktop-shell]")?.classList.add("is-rail-collapsed");
      return;
    }
    if (kind === "repohub") {
      setDesktopView("repohub");
      return;
    }
    if (kind === "jump-bot") {
      document.querySelector("#bot")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (kind === "management" || kind === "settings") {
      setDesktopView("management");
      return;
    }
    if (kind === "usage") {
      const hover = desktopShowcase.querySelector("[data-usage-hover]");
      if (hover) hover.hidden = true;
      setDesktopView("usage");
      return;
    }
    if (kind === "usage-hover") {
      const hover = desktopShowcase.querySelector("[data-usage-hover]");
      if (!hover) return;
      const open = hover.hidden;
      hover.hidden = !open;
      action.setAttribute("aria-expanded", String(open));
      return;
    }
    if (kind === "agent") {
      setDesktopView("agent");
      selectSessionRow(action);
      return;
    }
    if (kind === "new-session") {
      // The demo sequence (home typing → Enter → session turn) replays from
      // the new-session home, which owns the whole surface.
      setDesktopView("agent");
      return;
    }
    if (kind === "runtime-picker") {
      // Model-provider chip on the new-session home toggles its dropdown.
      const menu = desktopShowcase.querySelector("[data-picker-menu]");
      if (!menu) return;
      const open = menu.hidden;
      menu.hidden = !open;
      action.setAttribute("aria-expanded", String(open));
      return;
    }
    if (kind === "preview-open") {
      const shell = desktopShowcase.querySelector("[data-desktop-shell]");
      shell?.classList.remove("is-fullpage");
      // The app docks the terminal preview beside the Files/Git rail (only
      // the sidebar auto-collapses when the center gets narrow).
      setPreviewOpen(true);
      return;
    }
    if (kind === "preview-close") {
      setPreviewOpen(false);
      return;
    }
    if (kind === "terminal") {
      const preview = desktopShowcase.querySelector("[data-desktop-preview]");
      const open = preview?.classList.contains("is-hidden") ?? false;
      desktopShowcase.querySelector("[data-desktop-shell]")?.classList.remove("is-fullpage");
      setPreviewOpen(open);
      return;
    }
    if (kind === "send") {
      const composer = desktopShowcase.querySelector(".vx-composer");
      composer?.classList.add("is-sent");
      window.setTimeout(() => composer?.classList.remove("is-sent"), 700);
      // The send button is decorative; the replay owns the timeline flow.
      return;
    }
    if (kind === "expand") {
      const composer = desktopShowcase.querySelector(".vx-composer");
      if (!composer) return;
      const expanded = composer.classList.toggle("is-expanded");
      composer.classList.toggle("is-slim", !expanded);
      return;
    }
    if (kind === "pair") {
      // The real app opens the remote-access dialog from this title-bar
      // button; the showcase plays the two pairing flows inside it.
      action.classList.add("is-pairing");
      window.setTimeout(() => action.classList.remove("is-pairing"), 1200);
      startPairingDemo();
      return;
    }
  });
});

// ---------------------------------------------------------------------------
// Mobile pairing demo: the remote-access dialog opens on the setup page
// (connection entries, detail panel, footer), then walks the Tailscale
// flow through the QR offer sheet and the local-network flow through the
// LAN pairing window with its verification-code request card. Layout,
// strings and states mirror remote_access_pairing.rs in the desktop app.
// ---------------------------------------------------------------------------

// Real QR matrix (29x29, error correction L) for the pair URL the app
// encodes: vibex://open/tailnet#9f2c41d8a7b35e60c4d1 — rendered with the
// same 4-module quiet zone as the desktop offer sheet.
const PAIRING_QR_MATRIX = [
"11111110001100011011001111111",
"10000010000100011010101000001",
"10111010010010010110001011101",
"10111010001000111000101011101",
"10111010000111110000101011101",
"10000010110000111101001000001",
"11111110101010101010101111111",
"00000000011100110101000000000",
"10010110101111001000010100000",
"10111001001101101100011100011",
"11111011001001001111111000110",
"01000000000111111011001110111",
"00110110011011000110011001001",
"11101001000110001111100000110",
"01010011100010100100111010011",
"11010101000001000101110001000",
"01010010100110101111110000001",
"00110000111101000010011101011",
"10011010010110101010101010011",
"00001100000000101111101100010",
"10111110100100001001111110111",
"00000000110111001101100010101",
"11111110011011101000101010010",
"10000010111001101000100011100",
"10111010011100100110111110000",
"10111010111001001010001011110",
"10111010011001100111100011101",
"10000010010111110101111010010",
"11111110101001100100110101010",
];

const PAIRING_COUNTDOWN_SECONDS = 90;
let pairingOfferSeconds = PAIRING_COUNTDOWN_SECONDS;
let pairingLanSeconds = 60;

function pairingCountdown(seconds) {
  const value = Math.max(0, seconds);
  return currentLanguage === "zh" ? `${value} 秒` : `${value}s`;
}

function pairingSelectPerm(group, permission) {
  group.querySelectorAll("[data-pairing-perm-opt]").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.pairingPermOpt === permission);
  });
  const label = group.querySelector("[data-pairing-perm-desc]");
  if (label) {
    const key = {
      readOnly: "permReadOnlyDesc",
      approveOnly: "permApproveOnlyDesc",
      fullControl: "permFullControlDesc",
    }[permission] ?? "permReadOnlyDesc";
    label.textContent = translate(currentLanguage, `showcase.desktop.pairing.${key}`);
  }
}

// Render the real offer QR: dark modules only, 4-module quiet zone around
// the matrix (the white card supplies the quiet zone background).
function pairingQrCells(node) {
  if (!node) return;
  const size = PAIRING_QR_MATRIX.length;
  let cells = "";
  for (let r = 0; r < size; r += 1) {
    const row = PAIRING_QR_MATRIX[r];
    for (let c = 0; c < size; c += 1) {
      cells += row[c] === "1" ? '<b class="d"></b>' : "<b></b>";
    }
  }
  node.style.setProperty("--qr-size", size);
  node.innerHTML = cells;
}

function setPairingMode(modeKey) {
  if (!desktopShowcase) return;
  const mode = modeKey === "devices" ? "devices" : "setup";
  const top = desktopShowcase.querySelector("[data-pairing-top]");
  if (top) top.hidden = false;
  desktopShowcase.querySelectorAll("[data-pairing-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.pairingMode === mode);
  });
  const setupPage = desktopShowcase.querySelector('[data-pairing-page="setup"]');
  const devicesPage = desktopShowcase.querySelector('[data-pairing-page="devices"]');
  const pairingPage = desktopShowcase.querySelector('[data-pairing-page="pairing"]');
  if (setupPage) setupPage.hidden = mode !== "setup";
  if (devicesPage) devicesPage.hidden = mode !== "devices";
  if (pairingPage) pairingPage.hidden = true;
}

function resetPairingState() {
  if (!desktopShowcase) return;
  const dialog = desktopShowcase.querySelector("[data-pairing]");
  if (!dialog) return;
  dialog.hidden = true;
  dialog.classList.remove("is-closing");
  setPairingMode("setup");

  const advToggle = desktopShowcase.querySelector("[data-pairing-advanced-toggle]");
  const advList = desktopShowcase.querySelector("[data-pairing-advanced]");
  if (advToggle) advToggle.setAttribute("aria-expanded", "false");
  if (advList) advList.hidden = true;

  // hero status back to "checking…"
  const heroStatus = desktopShowcase.querySelector("[data-pairing-hero-status]");
  if (heroStatus) {
    heroStatus.textContent = translate(currentLanguage, "showcase.desktop.pairing.heroChecking");
    heroStatus.className = "vx-pairing-pill is-warning";
  }

  // rows: official relay selected / checking, others idle
  desktopShowcase.querySelectorAll("[data-pairing-row]").forEach((row) => {
    const key = row.dataset.pairingRow;
    row.classList.toggle("is-selected", key === "official");
  });
  const statusFor = (key, cls, label) => {
    const pill = desktopShowcase.querySelector(`[data-pairing-status="${key}"]`);
    if (pill) {
      pill.className = `vx-pairing-pill ${cls}`;
      pill.textContent = label;
    }
  };
  const keys = {
    official: ["is-warning", "checking"],
    lan: ["is-muted", "onDemand"],
    tailscale: ["is-muted", "off"],
    direct: ["is-muted", "off"],
    relay: ["is-muted", "off"],
  };
  for (const [key, [cls, label]] of Object.entries(keys)) {
    statusFor(key, cls, translate(currentLanguage, `showcase.desktop.pairing.${label}`));
  }

  // detail panels: official relay visible
  desktopShowcase.querySelectorAll("[data-pairing-detail]").forEach((panel) => {
    panel.hidden = panel.dataset.pairingDetail !== "official";
  });
  desktopShowcase
    .querySelectorAll('[data-pairing-detail="official"] [data-pairing-detail-status]')
    .forEach((pill) => {
      pill.className = "vx-pairing-pill is-warning";
      pill.textContent = translate(currentLanguage, "showcase.desktop.pairing.checking");
    });
  const origin = desktopShowcase.querySelector("[data-pairing-origin]");
  if (origin) origin.hidden = true;

  // footer: generate disabled until a route is online, hint visible
  const generate = desktopShowcase.querySelector("[data-pairing-generate]");
  if (generate) generate.disabled = true;
  const hint = desktopShowcase.querySelector("[data-pairing-route-hint]");
  if (hint) hint.hidden = false;

  // permission selectors back to read-only
  desktopShowcase.querySelectorAll(".vx-pairing-perm").forEach((group) => {
    pairingSelectPerm(group, "readOnly");
  });

  // pairing page: QR sheet hidden, LAN sheet hidden
  const qrSheet = desktopShowcase.querySelector('[data-pairing-sheet="qr"]');
  const lanSheet = desktopShowcase.querySelector('[data-pairing-sheet="lan"]');
  if (qrSheet) qrSheet.hidden = true;
  if (lanSheet) lanSheet.hidden = true;
  const banner = desktopShowcase.querySelector("[data-pairing-banner]");
  if (banner) banner.hidden = true;
  const qrStatus = desktopShowcase.querySelector("[data-pairing-qr-status]");
  if (qrStatus) {
    qrStatus.textContent = translate(currentLanguage, "showcase.desktop.pairing.scanToPair");
    qrStatus.className = "is-primary";
  }
  const qrDesc = desktopShowcase.querySelector('[data-pairing-sheet="qr"] .vx-pairing-qrstatus small');
  if (qrDesc) qrDesc.textContent = translate(currentLanguage, "showcase.desktop.pairing.openAppScan");
  const countdown = desktopShowcase.querySelector("[data-pairing-countdown]");
  if (countdown) countdown.textContent = pairingCountdown(PAIRING_COUNTDOWN_SECONDS);
  desktopShowcase
    .querySelectorAll('[data-pairing-sheet="qr"] [data-pairing-entry-seg] button')
    .forEach((btn, index) => {
      btn.classList.toggle("is-active", index === 0);
    });
  const request = desktopShowcase.querySelector("[data-pairing-request]");
  if (request) request.hidden = true;
  const empty = desktopShowcase.querySelector("[data-pairing-empty]");
  if (empty) empty.hidden = false;
  const requestState = desktopShowcase.querySelector("[data-pairing-request-state]");
  if (requestState) {
    requestState.textContent = translate(currentLanguage, "showcase.desktop.pairing.awaiting");
    requestState.className = "vx-pairing-pill is-warning";
  }
  pairingOfferSeconds = PAIRING_COUNTDOWN_SECONDS;
  pairingLanSeconds = 60;
}

function hidePairingDialog() {
  if (!desktopShowcase) return;
  const dialog = desktopShowcase.querySelector("[data-pairing]");
  if (!dialog || dialog.hidden) return;
  // The pairing demo owns the script runner while the dialog is open; a
  // manual close hands it back so view demos can run again. Both demo epochs
  // advance together: a runner's liveness test compares the script epoch it
  // was handed with the replay epoch, so stopping only one of them would
  // strand the next view's demo (the session turn never streams).
  scriptStop();
  replayStop();
  replayGeneration += 1;
  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    if (!dialog.classList.contains("is-closing")) return;
    dialog.hidden = true;
    dialog.classList.remove("is-closing");
  }, 180);
}

function startPairingDemo() {
  if (!desktopShowcase) return;
  hideDualStages();
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  resetPairingState();
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    // Settled state: Official relay online, QR sheet open with a device claimed.
    const dialog = desktopShowcase.querySelector("[data-pairing]");
    if (dialog) dialog.hidden = false;
    setPairingHeroOnline();
    setPairingRowStatus("official", "is-success", "online");
    showPairingSetupDetail("official", "is-success", "online", false);
    const generate = desktopShowcase.querySelector("[data-pairing-generate]");
    if (generate) generate.disabled = false;
    desktopShowcase.querySelector("[data-pairing-route-hint]")?.setAttribute("hidden", "");
    const top = desktopShowcase.querySelector("[data-pairing-top]");
    const setupPageEl = desktopShowcase.querySelector('[data-pairing-page="setup"]');
    const pairingPageEl = desktopShowcase.querySelector('[data-pairing-page="pairing"]');
    if (top) top.hidden = true;
    if (setupPageEl) setupPageEl.hidden = true;
    if (pairingPageEl) pairingPageEl.hidden = false;
    const qrSheet = desktopShowcase.querySelector('[data-pairing-sheet="qr"]');
    if (qrSheet) qrSheet.hidden = false;
    pairingQrCells(desktopShowcase.querySelector("[data-pairing-qr]"));
    setPairingQrClaimed();
    return;
  }
  script.running = true;
  runPairingDemo(gen);
}

function setPairingHeroOnline() {
  const heroStatus = desktopShowcase.querySelector("[data-pairing-hero-status]");
  if (!heroStatus) return;
  heroStatus.className = "vx-pairing-pill is-success";
  heroStatus.textContent = translate(currentLanguage, "showcase.desktop.pairing.heroOnline");
}

function setPairingRowStatus(key, cls, labelKey) {
  const pill = desktopShowcase.querySelector(`[data-pairing-status="${key}"]`);
  if (!pill) return;
  pill.className = `vx-pairing-pill ${cls}`;
  pill.textContent = translate(currentLanguage, `showcase.desktop.pairing.${labelKey}`);
}

function showPairingSetupDetail(key, cls, labelKey, withOrigin) {
  desktopShowcase.querySelectorAll("[data-pairing-detail]").forEach((panel) => {
    panel.hidden = panel.dataset.pairingDetail !== key;
  });
  const pill = desktopShowcase.querySelector(`[data-pairing-detail-status="${key}"]`);
  if (pill) {
    pill.className = `vx-pairing-pill ${cls}`;
    pill.textContent = translate(currentLanguage, `showcase.desktop.pairing.${labelKey}`);
  }
  const origin = desktopShowcase.querySelector("[data-pairing-origin]");
  if (origin) origin.hidden = !withOrigin;
}

function setPairingQrClaimed() {
  const status = desktopShowcase.querySelector("[data-pairing-qr-status]");
  if (status) {
    status.className = "is-success";
    status.textContent = translate(currentLanguage, "showcase.desktop.pairing.devicePaired");
  }
  const countdown = desktopShowcase.querySelector("[data-pairing-countdown]");
  if (countdown) countdown.textContent = pairingCountdown(pairingOfferSeconds);
  const desc = desktopShowcase.querySelector('[data-pairing-sheet="qr"] .vx-pairing-qrstatus small');
  if (desc) desc.textContent = translate(currentLanguage, "showcase.desktop.pairing.connected");
}

function pairingTickOffer() {
  if (pairingOfferSeconds <= 0) return;
  pairingOfferSeconds -= 1;
  const countdown = desktopShowcase.querySelector("[data-pairing-countdown]");
  if (countdown) countdown.textContent = pairingCountdown(pairingOfferSeconds);
  if (pairingOfferSeconds > 0) {
    script.timers.push(window.setTimeout(pairingTickOffer, 1000));
  }
}

function pairingTickLan() {
  if (pairingLanSeconds <= 0) return;
  pairingLanSeconds -= 1;
  const countdown = desktopShowcase.querySelector("[data-pairing-lan-countdown]");
  if (countdown) countdown.textContent = pairingCountdown(pairingLanSeconds);
  if (pairingLanSeconds > 0) {
    script.timers.push(window.setTimeout(pairingTickLan, 1000));
  }
}

async function runPairingDemo(gen) {
  const alive = () => gen === scriptGeneration;
  const dialog = desktopShowcase.querySelector("[data-pairing]");
  if (dialog) dialog.hidden = false;
  await scriptSleep(700); if (!alive()) return;

  // 1. Connectivity check lands: Official relay comes online and the footer
  //    button unlocks (the real page keeps "Generate pairing QR code" disabled
  //    without a validated remote entry).
  setPairingHeroOnline();
  setPairingRowStatus("official", "is-success", "online");
  showPairingSetupDetail("official", "is-success", "online", false);
  desktopShowcase.querySelector("[data-pairing-route-hint]")?.setAttribute("hidden", "");
  const generate = desktopShowcase.querySelector("[data-pairing-generate]");
  if (generate) generate.disabled = false;
  await scriptSleep(1200); if (!alive()) return;

  // 2. Generate pairing QR code: the primary footer button opens the QR
  //    offer sheet with its live countdown.
  pulseNode(generate);
  await scriptSleep(600); if (!alive()) return;
  const top = desktopShowcase.querySelector("[data-pairing-top]");
  const setupPage = desktopShowcase.querySelector('[data-pairing-page="setup"]');
  const pairingPage = desktopShowcase.querySelector('[data-pairing-page="pairing"]');
  if (top) top.hidden = true;
  if (setupPage) setupPage.hidden = true;
  if (pairingPage) pairingPage.hidden = false;
  const qrSheet = desktopShowcase.querySelector('[data-pairing-sheet="qr"]');
  if (qrSheet) qrSheet.hidden = false;
  pairingQrCells(desktopShowcase.querySelector("[data-pairing-qr]"));
  pairingOfferSeconds = PAIRING_COUNTDOWN_SECONDS;
  script.timers.push(window.setTimeout(pairingTickOffer, 1000));
  await scriptSleep(3400); if (!alive()) return;

  // 3. A claimed offer still sits on the QR sheet: the phone paired.
  setPairingQrClaimed();
  await scriptSleep(1800); if (!alive()) return;

  // 4. Back to setup, then pick the local-network entry.
  if (qrSheet) qrSheet.hidden = true;
  setPairingMode("setup");
  desktopShowcase.querySelectorAll("[data-pairing-row]").forEach((row) => {
    row.classList.toggle("is-selected", row.dataset.pairingRow === "lan");
  });
  showPairingSetupDetail("lan", "is-muted", "onDemand", false);
  const lanDetail = desktopShowcase.querySelector('[data-pairing-detail="lan"]');
  pulseNode(lanDetail);
  await scriptSleep(1000); if (!alive()) return;

  // 5. Start local pairing: the green LAN window opens with an empty
  //    discovery state and its own countdown.
  const lanStart = desktopShowcase.querySelector("[data-pairing-lan-start]");
  pulseNode(lanStart);
  await scriptSleep(600); if (!alive()) return;
  if (top) top.hidden = true;
  if (setupPage) setupPage.hidden = true;
  if (pairingPage) pairingPage.hidden = false;
  const lanSheet = desktopShowcase.querySelector('[data-pairing-sheet="lan"]');
  if (lanSheet) lanSheet.hidden = false;
  setPairingRowStatus("lan", "is-success", "discovering");
  pairingLanSeconds = 60;
  script.timers.push(window.setTimeout(pairingTickLan, 1000));
  await scriptSleep(2200); if (!alive()) return;

  // 6. A nearby device asks to pair: request card with verification code.
  const empty = desktopShowcase.querySelector("[data-pairing-empty]");
  if (empty) empty.hidden = true;
  const request = desktopShowcase.querySelector("[data-pairing-request]");
  if (request) request.hidden = false;
  await scriptSleep(2600); if (!alive()) return;

  // 7. Code matches, allow: the request flips to approved / paired.
  pulseNode(desktopShowcase.querySelector("[data-pairing-approve]"));
  await scriptSleep(700); if (!alive()) return;
  const requestState = desktopShowcase.querySelector("[data-pairing-request-state]");
  if (requestState) {
    requestState.textContent = translate(currentLanguage, "showcase.desktop.pairing.paired");
    requestState.className = "vx-pairing-pill is-success";
  }
  const banner = desktopShowcase.querySelector("[data-pairing-banner]");
  const bannerText = banner?.querySelector("[data-pairing-banner-text]");
  if (bannerText) {
    bannerText.textContent = translate(currentLanguage, "showcase.desktop.pairing.connected");
  }
  if (banner) banner.hidden = false;
  await scriptSleep(2600); if (!alive()) return;
  script.running = false;
}

// The pairing dialog is interactive outside the scripted beats: close
// buttons, the overlay, mode tabs, collapsible other ways, back navigation,
// row selection and the segmented permission / QR-entry tabs all behave like
// the real dialog.
desktopShowcase?.addEventListener("click", (event) => {
  const closePair = event.target.closest("[data-pairing-close]");
  if (closePair) {
    hidePairingDialog();
    return;
  }
  if (event.target === desktopShowcase.querySelector("[data-pairing]")) {
    const overlay = event.target;
    if (!overlay.hidden) hidePairingDialog();
    return;
  }
  const pairMode = event.target.closest("[data-pairing-mode]");
  if (pairMode) {
    setPairingMode(pairMode.dataset.pairingMode);
    return;
  }
  const advToggle = event.target.closest("[data-pairing-advanced-toggle]");
  if (advToggle) {
    const advList = desktopShowcase.querySelector("[data-pairing-advanced]");
    if (!advList) return;
    const expanded = advList.hidden;
    advList.hidden = !expanded;
    advToggle.setAttribute("aria-expanded", String(expanded));
    return;
  }
  const backPair = event.target.closest("[data-pairing-back]");
  if (backPair) {
    setPairingMode("setup");
    return;
  }
  const pairRow = event.target.closest("[data-pairing-row]");
  if (pairRow && !desktopShowcase.querySelector('[data-pairing-page="setup"]')?.hidden) {
    desktopShowcase.querySelectorAll("[data-pairing-row]").forEach((row) => {
      row.classList.toggle("is-selected", row === pairRow);
    });
    const key = pairRow.dataset.pairingRow;
    if (key === "official") {
      showPairingSetupDetail("official", "is-success", "online", false);
    } else if (key === "lan") {
      showPairingSetupDetail("lan", "is-muted", "onDemand", false);
    } else {
      showPairingSetupDetail(key, "is-muted", "off", false);
    }
    return;
  }
  const permOpt = event.target.closest("[data-pairing-perm-opt]");
  if (permOpt) {
    const group = permOpt.closest(".vx-pairing-perm");
    if (group) pairingSelectPerm(group, permOpt.dataset.pairingPermOpt);
    return;
  }
  const entrySeg = event.target.closest('[data-pairing-entry-seg] button');
  if (entrySeg) {
    desktopShowcase
      .querySelectorAll('[data-pairing-entry-seg] button')
      .forEach((btn) => btn.classList.toggle("is-active", btn === entrySeg));
    return;
  }
  const toggle = event.target.closest("[data-desktop-toggle]");
  if (!toggle) return;
  const expanded = toggle.getAttribute("aria-expanded") !== "false";
  toggle.setAttribute("aria-expanded", String(!expanded));
  toggle.classList.toggle("is-collapsed", expanded);
  const target = toggle.dataset.desktopToggle;
  if (target === "turn") {
    toggle.closest(".vx-turn")?.querySelector("[data-turn-body]")?.classList.toggle("is-collapsed", expanded);
  }
  if (target === "tool") {
    toggle.closest(".vx-command-card")?.querySelector("[data-command-output]")?.classList.toggle("is-collapsed", expanded);
  }
});

// The real dialog is keyboard-cancellable; Escape closes the pairing dialog.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !desktopShowcase) return;
  const dialog = desktopShowcase.querySelector("[data-pairing]");
  if (dialog && !dialog.hidden) hidePairingDialog();
});

// ---------------------------------------------------------------------------
// Home composer keeps its typing loop; the session timeline is driven by a
// replay engine that mirrors the app's typed event log: edit → send →
// thinking → tool calls → permission → form → file edits → answer, with the
// status strip reporting live generation metrics.
// ---------------------------------------------------------------------------
const homeTypedNodes = [
  ...(desktopShowcase?.querySelectorAll('[data-desktop-panel="home"] [data-typed-text]') ?? []),
];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const typingPhrases = [
  "Tighten the worktree merge handoff",
  "Add regression coverage for timeline replays",
  "Type / for commands, @ for workspace files, $ for skills",
];
let typingIndex = 0;
let charIndex = 0;
let deleting = false;
// While an agent demo owns the composer its typing is scripted; the ambient
// loop pauses and resumes once the surface is handed back.
let homeDemoActive = false;

function tickTyping() {
  if (homeDemoActive) {
    window.setTimeout(tickTyping, 500);
    return;
  }
  if (homeTypedNodes.length === 0) return;
  const phrase = typingPhrases[typingIndex];
  const apply = (text) => homeTypedNodes.forEach((node) => {
    node.textContent = text;
    syncComposerHint(node);
  });
  if (!deleting) {
    charIndex += 1;
    apply(phrase.slice(0, charIndex));
    if (charIndex >= phrase.length) {
      deleting = true;
      window.setTimeout(tickTyping, 2600);
      return;
    }
  } else {
    charIndex -= 1;
    apply(phrase.slice(0, charIndex));
    if (charIndex <= 0) {
      deleting = false;
      typingIndex = (typingIndex + 1) % typingPhrases.length;
      window.setTimeout(tickTyping, 700);
      return;
    }
  }
  window.setTimeout(tickTyping, deleting ? 22 : 52);
}

if (!prefersReducedMotion) {
  window.setTimeout(tickTyping, 1200);
}

// --- Reveal on scroll --------------------------------------------------------
// Sections start slightly shifted and fade in the first time they enter the
// viewport. Reduced motion (or a missing IntersectionObserver) shows
// everything immediately.
const revealEls = [...document.querySelectorAll(".reveal")];
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    // A small bottom inset keeps elements from revealing while barely peeking
    // above the fold; threshold 0 stays safe for tall grids.
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

// --- Session timeline replay -------------------------------------------------
// All replay copy is bilingual; the timeline rebuilds on language change.

const REPLAY_COPY = {
  en: {
    sessionTitle: "Refactor agent session timeline",
    message:
      "Trace the runtime handoff for worktree merges and tighten the timeline rendering.",
    reasoningPreview:
      "Trace where worktree merges hand off between the runtime and the UI.",
    reasoningFull:
      "Trace where worktree merges hand off between the runtime and the UI. The merge path lives in WorktreeBridge: requests are queued on the runtime side, then the timeline consumes typed events from the session log. Check the backfill ordering first, then the replay path.",
    live: {
      think: "Tracing the worktree merge handoff…",
      search: "Searching workspace files…",
      read: "Reading src/workbench/worktree.rs…",
      confirm: "Waiting for confirmation…",
      run: "Running cargo test -p vibex worktree…",
      edit: "Editing src/workbench/timeline.rs…",
      form: "Collecting worktree settings…",
      write: "Writing the summary…",
    },
    activitySearch: "Searching workspace files · worktree merge handoff",
    activityRead: "Reading src/workbench/worktree.rs",
    activityResolved: "Worktree settings · Resolved",
    copy: "Copy",
    workedFor: "Worked for",
    command: "cargo test -p vibex worktree",
    badgeRunning: "Running",
    badgeCompleted: "Completed",
    badgeWaiting: "Waiting for confirmation",
    detailCwd: "Working directory",
    detailOutput: "Output",
    detailExit: "Exit code: 0",
    permission: {
      title: "Command execution",
      pending: "Waiting for confirmation",
      approved: "Approved",
      desc: "Confirm whether the Agent may run this command.",
      always: "Always allow for session",
      deny: "Deny",
      approve: "Approve",
    },
    form: {
      title: "Worktree settings",
      strategy: "Merge strategy",
      rebase: "Rebase",
      squash: "Squash",
      summary: "Summary",
      summaryValue: "Worktree merge handoff — typed event log",
      decline: "Decline",
      submit: "Submit",
    },
    answerP1:
      "The merge handoff now runs through a single WorktreeBridge path, and the timeline renders each turn from a typed event log so replays stay deterministic.",
    answerSubhead1: "What changed",
    answerBullets: [
      "Merge requests queue through one runtime-side bridge, so backfills can no longer interleave with live turns.",
      "Timeline rows carry typed payloads, making replay byte-for-byte deterministic.",
      "Worktree settings are collected up front, removing the mid-turn confirmation round-trip.",
    ],
    answerTableTitle: "Merge replay cost",
    answerTableHead: ["Phase", "Before", "After"],
    answerTableRows: [
      ["Backfill", "412 ms", "96 ms"],
      ["Replay", "268 ms", "71 ms"],
      ["Render", "154 ms", "58 ms"],
    ],
    answerChartTitle: "Timeline replay cost (ms)",
    answerBars: [
      { label: "v0.3", value: "412 ms", width: 100, cls: "is-before" },
      { label: "v0.4", value: "96 ms", width: 23, cls: "is-after" },
    ],
  },
  zh: {
    sessionTitle: "重构 Agent 会话时间线",
    message:
      "梳理 worktree 合并的运行时交接，并收紧时间线的渲染路径。",
    reasoningPreview:
      "追踪 worktree 合并在运行时与 UI 之间的交接路径。",
    reasoningFull:
      "追踪 worktree 合并在运行时与 UI 之间的交接路径。合并路径位于 WorktreeBridge：请求在运行时侧统一排队，时间线再从会话日志消费类型化事件。先检查回填顺序，再看回放路径。",
    live: {
      think: "正在追踪 worktree 合并交接…",
      search: "正在搜索工作区文件…",
      read: "正在读取 src/workbench/worktree.rs…",
      confirm: "正在等待确认…",
      run: "正在运行 cargo test -p vibex worktree…",
      edit: "正在编辑 src/workbench/timeline.rs…",
      form: "正在收集 Worktree 设置…",
      write: "正在撰写总结…",
    },
    activitySearch: "搜索工作区文件 · worktree 合并交接",
    activityRead: "读取 src/workbench/worktree.rs",
    activityResolved: "Worktree 设置 · 已完成",
    copy: "复制",
    workedFor: "工作了",
    command: "cargo test -p vibex worktree",
    badgeRunning: "运行中",
    badgeCompleted: "已完成",
    badgeWaiting: "等待确认",
    detailCwd: "工作目录",
    detailOutput: "输出",
    detailExit: "退出码：0",
    permission: {
      title: "命令执行",
      pending: "等待确认",
      approved: "已允许",
      desc: "请确认是否允许 Agent 执行此命令。",
      always: "本会话始终允许",
      deny: "拒绝",
      approve: "允许",
    },
    form: {
      title: "Worktree 设置",
      strategy: "合并策略",
      rebase: "Rebase",
      squash: "Squash",
      summary: "摘要",
      summaryValue: "Worktree 合并交接 — 类型化事件日志",
      decline: "拒绝",
      submit: "提交",
    },
    answerP1:
      "合并交接现在收敛到单一的 WorktreeBridge 路径，时间线改为从类型化事件日志渲染每一轮对话，保证回放的确定性。",
    answerSubhead1: "变更要点",
    answerBullets: [
      "合并请求在运行时侧统一排队，回填不会再与进行中的回合交错。",
      "时间线行携带类型化载荷，回放逐字节可复现。",
      "Worktree 设置改为前置收集，去掉了回合中的确认往返。",
    ],
    answerTableTitle: "合并回放开销",
    answerTableHead: ["阶段", "之前", "之后"],
    answerTableRows: [
      ["回填", "412 ms", "96 ms"],
      ["回放", "268 ms", "71 ms"],
      ["渲染", "154 ms", "58 ms"],
    ],
    answerChartTitle: "时间线回放耗时（毫秒）",
    answerBars: [
      { label: "v0.3", value: "412 ms", width: 100, cls: "is-before" },
      { label: "v0.4", value: "96 ms", width: 23, cls: "is-after" },
    ],
  },
};

const replayCopy = () => REPLAY_COPY[currentLanguage] ?? REPLAY_COPY.en;

const PHASE_LABELS_ZH = {
  Preparing: "准备中",
  Thinking: "思考中",
  "Calling tool": "调用工具",
  "Waiting for approval": "等待确认",
  Generating: "生成中",
};

const timelineEl = desktopShowcase?.querySelector("[data-timeline]");
const statusStrip = desktopShowcase?.querySelector("[data-status-strip]");
const agentTypedNode = desktopShowcase?.querySelector('[data-desktop-panel="agent"] [data-typed-text]');
const agentComposer = desktopShowcase?.querySelector('[data-desktop-panel="agent"] .vx-composer');

let replayGeneration = 0;
const replay = { timers: [], clock: null, running: false, refs: null, metrics: null };

function replayStop() {
  replay.timers.forEach((id) => window.clearTimeout(id));
  replay.timers = [];
  if (replay.clock) {
    window.clearInterval(replay.clock);
    replay.clock = null;
  }
  replay.running = false;
}

// Mirrors the app's sidebar session state: the active session trades its
// timestamp for the sidebar activity mark while the turn runs, and falls back
// to a quiet timestamp when idle.
function replaySetSessionState(running) {
  desktopShowcase?.querySelectorAll("[data-demo-session-row]").forEach((row) => {
    row.querySelector(".vx-session-state")?.classList.toggle("is-running", running);
    row.querySelector(".vx-session-time")?.classList.toggle("is-running", running);
  });
  const dot = desktopShowcase?.querySelector("[data-pane-dot]");
  if (dot) {
    dot.classList.toggle("is-running", running);
    dot.classList.toggle("is-idle", !running);
  }
}

function replayAfter(ms, fn) {
  replay.timers.push(window.setTimeout(fn, ms));
}

function replaySleep(ms) {
  return new Promise((resolve) => {
    replay.timers.push(window.setTimeout(resolve, ms));
  });
}

function fmtClock(ms) {
  const total = Math.max(1, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  return minutes > 0 ? `${minutes}m ${total % 60}s` : `${total}s`;
}

function fmtTokens(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}m`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return String(Math.round(value));
}

function typeInto(node, text, duration, alive = () => true) {
  return new Promise((resolve) => {
    const start = performance.now();
    const step = () => {
      if (!alive()) {
        resolve();
        return;
      }
      const progress = Math.min(1, (performance.now() - start) / duration);
      const value = text.slice(0, Math.round(text.length * progress));
      if (typeof node.value === "string") {
        node.value = value;
        mirrorInputValue(node, value);
      } else {
        node.textContent = value;
        syncComposerHint(node);
      }
      if (progress < 1) window.requestAnimationFrame(step);
      else resolve();
    };
    window.requestAnimationFrame(step);
  });
}

// The mock inputs keep a ghost hint beside a blinking caret; the hint only
// survives while the field is empty (like the app's real editors).
function syncComposerHint(node) {
  const hint = node?.parentElement?.querySelector(".vx-composer-hint");
  if (hint) hint.classList.toggle("is-hidden", (node.textContent ?? "").length > 0);
}

function blockHtml(kind, args = []) {
  const c = replayCopy();
  switch (kind) {
    case "user-actions":
      return `
        <div class="vx-user-actions">
          <span>12:41</span>
          <button class="vx-user-action" type="button"><i data-lucide="copy"></i><span>${c.copy}</span></button>
        </div>`;
    case "reasoning": {
      // args[0] === true renders the settled preview (with disclosure
      // chevron); the default is the streaming live indicator.
      const [settled] = args ?? [];
      return `
        <div class="vx-reasoning${settled ? "" : " is-streaming"}" data-r="reason" data-preview="${c.reasoningPreview}" data-full="${c.reasoningFull}">
          <span class="vx-reasoning-body">${settled ? c.reasoningPreview : c.live.think}</span>
          ${settled ? '<i data-lucide="chevron-right"></i>' : ""}
        </div>`;
    }
    case "activity": {
      const [icon, text] = args;
      return `<div class="vx-activity-line"><i data-lucide="${icon}"></i><span>${text}</span></div>`;
    }
    case "command": {
      const [badge] = args;
      return `
        <div class="vx-command-card">
          <button class="vx-command-head" type="button" data-desktop-toggle="tool" aria-expanded="true">
            <i data-lucide="square-terminal"></i>
            <code>${c.command}</code>
            <i class="vx-caret" data-lucide="chevron-down"></i>
            <span class="vx-badge is-running" data-r="badge">${badge}</span>
          </button>
        </div>`;
    }
    case "command-output":
      return `
        <div class="vx-command-output" data-command-output>
          <div class="vx-detail-row"><span>${c.detailCwd}</span><code>/workspace/vibex</code></div>
          <div class="vx-detail-box">$ ${c.command}</div>
          <div class="vx-detail-block">
            <span class="vx-detail-label">${c.detailOutput}</span>
            <div class="vx-detail-box is-log">
              <div>running 35 tests</div>
              <div><span class="is-pass">test</span> worktree::merge_backfill ... ok</div>
              <div><span class="is-pass">test</span> worktree::runtime_handoff ... ok</div>
              <div class="is-dim">test result: ok. 35 passed; 0 failed; finished in 8.42s</div>
            </div>
          </div>
          <div class="vx-detail-exit is-pass">${c.detailExit}</div>
        </div>`;
    case "permission":
      return `
        <div class="vx-permission-card" data-r="permission">
          <div class="vx-permission-head">
            <i data-lucide="shield-alert"></i>
            <span class="vx-permission-title">${c.permission.title}</span>
            <span class="vx-permission-status">${c.permission.pending}</span>
          </div>
          <div class="vx-permission-body">
            <span>${c.permission.desc}</span>
            <code>${c.command}</code>
            <div class="vx-permission-actions">
              <button class="vx-btn is-outline" type="button">${c.permission.always}</button>
              <button class="vx-btn is-danger" type="button"><i data-lucide="x"></i>${c.permission.deny}</button>
              <button class="vx-btn is-primary" type="button"><i data-lucide="check"></i>${c.permission.approve}</button>
            </div>
          </div>
        </div>`;
    case "form":
      return `
        <div class="vx-form-card" data-r="form">
          <div class="vx-form-title"><i data-lucide="info"></i><span>${c.form.title}</span></div>
          <div class="vx-form-fields">
            <div class="vx-form-field">
              <label>${c.form.strategy} <em>*</em></label>
              <div class="vx-form-choices">
                <button class="vx-form-choice" type="button"><i data-lucide="check"></i>${c.form.rebase}</button>
                <button class="vx-form-choice" type="button">${c.form.squash}</button>
              </div>
            </div>
            <div class="vx-form-field">
              <label>${c.form.summary} <em>*</em></label>
              <div class="vx-form-input">${c.form.summaryValue}</div>
            </div>
          </div>
          <div class="vx-form-actions">
            <button class="vx-btn is-outline" type="button"><i data-lucide="x"></i>${c.form.decline}</button>
            <button class="vx-btn is-primary" type="button" data-r="form-submit"><i data-lucide="check"></i>${c.form.submit}</button>
          </div>
        </div>`;
    case "fileop":
      return `
        <div class="vx-fileop-card">
          <i data-lucide="file-text"></i>
          <strong>Editing timeline.rs</strong>
          <i class="vx-caret" data-lucide="chevron-down"></i>
          <span class="vx-diff-del">-31</span>
          <span class="vx-diff-add">+86</span>
          <span class="vx-fileop-open"><i data-lucide="folder-open"></i></span>
        </div>`;
    case "answer":
      return `
        <div class="vx-answer" data-r="answer">
          <p data-r="answer-text"></p>
          <div class="vx-answer-rest" hidden>
            <div class="vx-answer-sub">${c.answerSubhead1}</div>
            <ul>${c.answerBullets.map((item) => `<li>${item}</li>`).join("")}</ul>
            <div class="vx-answer-sub">${c.answerTableTitle}</div>
            <table class="vx-answer-table">
              <thead><tr>${c.answerTableHead.map((head) => `<th>${head}</th>`).join("")}</tr></thead>
              <tbody>${c.answerTableRows
                .map((row) => `<tr>${row.map((cell, index) => `<td${index === 0 ? ' class="is-name"' : ""}>${cell}</td>`).join("")}</tr>`)
                .join("")}</tbody>
            </table>
            <div class="vx-answer-sub">${c.answerChartTitle}</div>
            <div class="vx-bars">
              ${c.answerBars
                .map(
                  (bar) => `
                <div class="vx-bar-row">
                  <span class="vx-bar-label">${bar.label}</span>
                  <span class="vx-bar-track"><span class="vx-bar-fill ${bar.cls}" style="width:${bar.width}%"></span></span>
                  <span class="vx-bar-val">${bar.value}</span>
                </div>`,
                )
                .join("")}
            </div>
          </div>
          <div class="vx-answer-foot" hidden>
            <span class="vx-answer-meta">
              <img src=${openaiLight} alt="" />
              <span>Agent account · gpt-6-astra</span>
              <i data-lucide="clock-3"></i>
              <span data-r="answer-time">16s</span>
            </span>
            <span class="vx-answer-actions">
              <span><i data-lucide="copy"></i></span>
              <span><i data-lucide="arrow-up-to-line"></i></span>
              <span><i data-lucide="git-branch"></i></span>
            </span>
          </div>
        </div>`;
    default:
      return "";
  }
}

function renderStrip() {
  const m = replay.metrics;
  if (!statusStrip || !m) return;
  const query = (selector) => statusStrip.querySelector(selector);
  query("[data-strip-phase]").textContent =
    currentLanguage === "zh" ? (PHASE_LABELS_ZH[m.phase] ?? m.phase) : m.phase;
  query("[data-elapsed]").textContent = fmtClock(Date.now() - m.start);
  const tools = query("[data-strip-tools]");
  tools.textContent =
    currentLanguage === "zh"
      ? `${m.tools} 次工具调用`
      : `${m.tools} tool call${m.tools === 1 ? "" : "s"}`;
  query('[data-seg="tools"]').hidden = m.tools === 0;
  query("[data-strip-add]").textContent = `+${m.add}`;
  query("[data-strip-del]").textContent = `-${m.del}`;
  query('[data-seg="diff"]').hidden = m.add === 0 && m.del === 0;
  query("[data-strip-input-n]").textContent = fmtTokens(m.inTok);
  query('[data-seg="input"]').hidden = m.inTok < 1;
  query("[data-strip-output-n]").textContent = fmtTokens(m.outTok);
  query('[data-seg="output"]').hidden = m.outTok < 1;
  query("[data-strip-cache]").textContent = `${Math.round(m.cache)}%`;
  query('[data-seg="cache"]').hidden = !m.cacheShown;
  query("[data-strip-rate]").textContent = `${m.tps.toFixed(1)} t/s`;
  query('[data-seg="rate"]').hidden = !m.generating;
}

function scrollTimeline() {
  if (timelineEl) timelineEl.scrollTop = timelineEl.scrollHeight;
}

function replayStartTicker() {
  replay.clock = window.setInterval(() => {
    const m = replay.metrics;
    if (!m || statusStrip.classList.contains("is-idle")) return;
    const label = fmtClock(Date.now() - m.start);
    if (m.timeEl) m.timeEl.textContent = `${replayCopy().workedFor} ${label}`;
    const elapsedEl = statusStrip.querySelector("[data-elapsed]");
    if (elapsedEl) elapsedEl.textContent = label;
    if (m.phase !== "Generating" && m.phase !== "Finalizing") {
      m.inTok = Math.min(12300, m.inTok + (12300 - m.inTok) * 0.08 + 40 + Math.random() * 80);
      m.outTok = Math.min(1400, m.outTok + (900 - m.outTok) * 0.05 + 20 + Math.random() * 40);
    }
    if (m.generating) {
      m.outTok += (4500 - m.outTok) * 0.09 + 60 + Math.random() * 90;
      m.tps = Math.min(86.9, m.tps + 2.2 + Math.random() * 1.6);
      m.cache += (38 - m.cache) * 0.06;
    }
    renderStrip();
  }, 450);
}

// The session stage of the agent demo: the task message has already been
// sent from the new-session home, so the timeline opens straight on the
// running turn (bubble → thinking → tool calls → answer), mirroring the app.
async function runAgentTurn(gen) {
  const alive = () => gen === scriptGeneration && gen === replayGeneration;
  const { processSlot, userSlot, turnSlot, answerSlot, changesSlot, liveRow } = replay.refs;
  const m = replay.metrics;
  const c = replayCopy();
  const append = (html) => {
    processSlot.insertAdjacentHTML("beforeend", html);
    processSlot.lastElementChild?.classList.add("vx-reveal");
    renderIcons();
    scrollTimeline();
  };
  const setLive = (text) => {
    const body = liveRow.querySelector(".vx-reasoning-body");
    // An expanded live row is being read; don't yank its text mid-scroll.
    if (body && !liveRow.querySelector('[data-r="reason"]')?.classList.contains("is-open")) {
      body.textContent = text;
    }
  };

  // The session opens with the user message already sent from the home
  // composer; the composer below the timeline is empty again.
  userSlot.innerHTML = `<div class="vx-user-bubble-wrap"><div class="vx-user-bubble">${c.message}</div><span class="vx-user-reaction" aria-hidden="true">👀</span></div>
    ${blockHtml("user-actions")}`;
  renderIcons();
  turnSlot.hidden = false;
  turnSlot.classList.add("vx-reveal");
  turnSlot.querySelector("[data-turn-body]")?.classList.remove("is-collapsed");
  statusStrip.classList.remove("is-idle");
  replaySetSessionState(true);
  m.start = Date.now();
  renderStrip();
  scrollTimeline();

  // Thinking: the shimmer line pins to the very bottom of the timeline and
  // its label tracks whatever the agent is doing right now, exactly like the
  // app's agent_pending_response flow. Click it to peek at the full thought.
  m.phase = "Thinking"; renderStrip();
  await replaySleep(400); if (!alive()) return;
  liveRow.innerHTML = blockHtml("reasoning");
  liveRow.hidden = false;
  liveRow.classList.add("vx-reveal");
  renderIcons();
  scrollTimeline();
  await replaySleep(2400); if (!alive()) return;
  setLive(c.reasoningPreview);

  // Tool activity lines.
  m.phase = "Calling tool"; m.tools = 1; renderStrip();
  setLive(c.live.search);
  append(blockHtml("activity", ["search", c.activitySearch]));
  await replaySleep(1000); if (!alive()) return;
  m.tools = 2; renderStrip();
  setLive(c.live.read);
  append(blockHtml("activity", ["file-code", c.activityRead]));
  await replaySleep(1100); if (!alive()) return;

  // Command runs, but first waits for approval like the app's linked
  // command/permission card pair.
  m.tools = 3; m.phase = "Waiting for approval"; renderStrip();
  setLive(c.live.confirm);
  append(blockHtml("command", [c.badgeWaiting]));
  append(blockHtml("permission"));
  await replaySleep(2400); if (!alive()) return;
  const permission = processSlot.querySelector('[data-r="permission"]');
  permission.classList.add("is-approved");
  permission.querySelector(".vx-permission-status").textContent = c.permission.approved;
  permission.querySelector(".vx-permission-actions")?.remove();
  m.phase = "Calling tool"; renderStrip();
  await replaySleep(600); if (!alive()) return;

  const commandCard = processSlot.querySelector(".vx-command-card");
  const badge = commandCard.querySelector('[data-r="badge"]');
  setLive(c.live.run);
  badge.textContent = c.badgeRunning;
  commandCard.insertAdjacentHTML("beforeend", blockHtml("command-output"));
  renderIcons();
  scrollTimeline();
  m.cacheShown = true; renderStrip();
  await replaySleep(1900); if (!alive()) return;
  badge.textContent = c.badgeCompleted;
  badge.classList.remove("is-running");
  await replaySleep(500); if (!alive()) return;

  // File edit lands; the strip diff starts counting.
  m.tools = 4; m.add = 86; m.del = 31; renderStrip();
  setLive(c.live.edit);
  append(blockHtml("fileop"));
  await replaySleep(1300); if (!alive()) return;

  // The form card is filled and submitted.
  setLive(c.live.form);
  append(blockHtml("form"));
  await replaySleep(1400); if (!alive()) return;
  processSlot.querySelector('[data-r="form"] .vx-form-choice')?.classList.add("is-selected");
  await replaySleep(900); if (!alive()) return;
  processSlot.querySelector('[data-r="form"]').outerHTML = blockHtml("activity", ["check", c.activityResolved]);
  renderIcons();
  scrollTimeline();

  // Answer streams in as the turn's conclusion; the reasoning line settles,
  // then the app collapses the finished turn's process rows so only the
  // conclusion stays visible.
  setLive(c.live.write);
  await replaySleep(700); if (!alive()) return;
  m.phase = "Generating"; m.generating = true; renderStrip();
  answerSlot.innerHTML = blockHtml("answer");
  answerSlot.classList.add("vx-reveal");
  renderIcons();
  const answerText = answerSlot.querySelector('[data-r="answer-text"]');
  await typeInto(answerText, c.answerP1, 2900, alive);
  if (!alive()) return;
  answerText.innerHTML = c.answerP1.replace("WorktreeBridge", "<code>WorktreeBridge</code>");
  const answerRest = answerSlot.querySelector(".vx-answer-rest");
  answerRest.hidden = false;
  answerRest.classList.add("vx-reveal");
  scrollTimeline();
  await replaySleep(700); if (!alive()) return;
  const foot = answerSlot.querySelector(".vx-answer-foot");
  foot.hidden = false;
  answerSlot.querySelector('[data-r="answer-time"]').textContent = fmtClock(Date.now() - m.start);
  // Collapse the work in progress — mirrors timeline_turn_process_expanded
  // flipping false once the turn completes.
  turnSlot.querySelector("[data-turn-body]")?.classList.add("is-collapsed");
  turnSlot.querySelector('[data-desktop-toggle="turn"]')?.classList.add("is-collapsed");
  scrollTimeline();
  await replaySleep(600); if (!alive()) return;
  changesSlot.hidden = false;
  changesSlot.classList.add("vx-reveal");
  scrollTimeline();
  const rows = [...changesSlot.querySelectorAll(".vx-changes-row")];
  for (const row of rows) {
    row.hidden = false;
    scrollTimeline();
    await replaySleep(380); if (!alive()) return;
  }

  // Turn complete — the reasoning line settles into the (collapsed) process
  // history and the app drops the status strip once nothing is running.
  m.phase = "Finalizing"; m.generating = false;
  m.inTok = 12300; m.outTok = 4500; m.cache = 38; renderStrip();
  liveRow.hidden = true;
  processSlot.insertAdjacentHTML("afterbegin", blockHtml("reasoning", [true]));
  processSlot.firstElementChild?.classList.add("vx-reveal");
  renderIcons();
  if (replay.refs.timeEl) replay.refs.timeEl.textContent = `${c.workedFor} ${fmtClock(Date.now() - m.start)}`;
  answerSlot.querySelector('[data-r="answer-time"]').textContent = fmtClock(Date.now() - m.start);
  replaySetSessionState(false);
  await replaySleep(700); if (!alive()) return;
  statusStrip.classList.add("is-idle");
  replayStop();
}

function buildFinalState() {
  if (!replay.refs) resetReplaySurface();
  const { processSlot, userSlot, turnSlot, answerSlot, changesSlot, liveRow } = replay.refs;
  const c = replayCopy();
  // Idempotent: every slot is rebuilt from scratch so the settled state can
  // be (re)applied any time — e.g. after a language switch or when the tools
  // demo picks up from the completed session.
  userSlot.innerHTML = `<div class="vx-user-bubble-wrap"><div class="vx-user-bubble">${c.message}</div><span class="vx-user-reaction" aria-hidden="true">👀</span></div>
    ${blockHtml("user-actions")}`;
  turnSlot.hidden = false;
  processSlot.innerHTML = "";
  processSlot.insertAdjacentHTML("beforeend", blockHtml("reasoning", [true]));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("activity", ["search", c.activitySearch]));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("activity", ["file-code", c.activityRead]));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("command", [c.badgeCompleted]));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("command-output"));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("permission"));
  const permission = processSlot.querySelector('[data-r="permission"]');
  permission.classList.add("is-approved");
  permission.querySelector(".vx-permission-status").textContent = c.permission.approved;
  permission.querySelector(".vx-permission-actions")?.remove();
  processSlot.insertAdjacentHTML("beforeend", blockHtml("activity", ["check", c.activityResolved]));
  processSlot.insertAdjacentHTML("beforeend", blockHtml("fileop"));
  answerSlot.innerHTML = blockHtml("answer");
  answerSlot.classList.add("vx-reveal");
  answerSlot.querySelector('[data-r="answer-text"]').innerHTML = c.answerP1.replace("WorktreeBridge", "<code>WorktreeBridge</code>");
  answerSlot.querySelector(".vx-answer-rest").hidden = false;
  answerSlot.querySelector(".vx-answer-foot").hidden = false;
  answerSlot.querySelector('[data-r="answer-time"]').textContent = "16s";
  // Finished turns keep their process rows collapsed by default.
  turnSlot.querySelector("[data-turn-body]")?.classList.add("is-collapsed");
  turnSlot.querySelector('[data-desktop-toggle="turn"]')?.classList.add("is-collapsed");
  changesSlot.hidden = false;
  changesSlot.querySelectorAll(".vx-changes-row").forEach((row) => { row.hidden = false; });
  liveRow.hidden = true;
  liveRow.innerHTML = "";
  // The settled turn matches the one the animated replay lands on: its header
  // states the duration in the reader's language, and the timeline rests on
  // the latest row instead of leaving the changes card half cut off.
  turnSlot.querySelector('[data-r="time"]').textContent = `${c.workedFor} 1m 32s`;
  renderIcons();
  statusStrip.classList.add("is-idle");
  scrollTimeline();
}

// ---------------------------------------------------------------------------
// Demo scripts for the integrated tools / Config Center / Usage views. These
// run on a second tiny runner (script.*) so they never fight the agent
// replay; each start function stops the other runner first, and the rotation
// loop holds while either one is running.
// ---------------------------------------------------------------------------
let scriptGeneration = 0;
const script = { timers: [], running: false };

function scriptStop() {
  scriptGeneration += 1;
  script.timers.forEach((id) => window.clearTimeout(id));
  script.timers = [];
  script.running = false;
}

function scriptSleep(ms) {
  return new Promise((resolve) => {
    script.timers.push(window.setTimeout(resolve, ms));
  });
}

function clockLabel() {
  const now = new Date();
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
}

// The sidebar session row created by the agent demo: agent logo, task title,
// live clock, and a running spinner exactly like the app's active session.
function demoRowHtml(clock, running) {
  const state = running ? " is-running" : "";
  // The 76px status lane: the running session trades its timestamp for the
  // activity indicator, and the hover action cluster paints over the lane.
  return `<button class="vx-session-row is-selected is-new" type="button" data-demo-session-row>
    <span class="vx-agent-logo"><img src=${openaiLight} alt="" /></span>
    <span class="vx-session-name${state ? " is-shimmering" : ""}">${replayCopy().message}</span>
    <span class="vx-session-status"><span class="vx-session-state${state}"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time${state}">${clock}</span></span>
    <span class="vx-session-actions"><i data-lucide="pin"></i><i data-lucide="pencil"></i><i data-lucide="trash-2"></i></span>
  </button>`;
}

function clearDemoSessionRow() {
  desktopShowcase?.querySelector("[data-demo-session-row]")?.remove();
  // Pulling the demo row hands the selection back to the list's own session.
  const first = desktopShowcase?.querySelector(".vx-session-list .vx-session-row");
  if (first) selectSessionRow(first);
}

function resetProjectCount() {
  const count = desktopShowcase?.querySelector("[data-project-count]");
  if (count) count.textContent = "8";
}

function resetHomeComposer() {
  const home = desktopShowcase?.querySelector('[data-desktop-panel="home"]');
  home?.querySelector(".vx-home-composer")?.classList.remove("is-typing");
  home?.querySelectorAll("[data-typed-text]").forEach((node) => {
    node.textContent = "";
    syncComposerHint(node);
  });
}

function resetReplaySurface() {
  if (!timelineEl) return;
  const userSlot = timelineEl.querySelector('[data-replay-slot="user"]');
  const turnSlot = timelineEl.querySelector('[data-replay-slot="turn"]');
  const processSlot = timelineEl.querySelector('[data-replay-slot="process"]');
  const answerSlot = timelineEl.querySelector('[data-replay-slot="answer"]');
  const changesSlot = timelineEl.querySelector('[data-replay-slot="changes"]');
  const liveRow = timelineEl.querySelector("[data-live-row]");
  const timeEl = timelineEl.querySelector('[data-r="time"]');

  userSlot.innerHTML = "";
  turnSlot.hidden = true;
  turnSlot.classList.remove("vx-reveal");
  processSlot.innerHTML = "";
  answerSlot.innerHTML = "";
  liveRow.hidden = true;
  liveRow.innerHTML = "";
  liveRow.classList.remove("vx-reveal", "is-open");
  changesSlot.hidden = true;
  changesSlot.classList.remove("vx-reveal");
  changesSlot.querySelectorAll(".vx-changes-row").forEach((row) => { row.hidden = true; });
  if (agentTypedNode) {
    agentTypedNode.textContent = "";
    syncComposerHint(agentTypedNode);
  }
  agentComposer?.classList.remove("is-sent", "is-expanded", "is-focused", "is-typing");
  statusStrip.classList.remove("is-idle");

  replay.refs = { userSlot, turnSlot, processSlot, answerSlot, changesSlot, liveRow, timeEl };
  replay.metrics = {
    phase: "Preparing",
    tools: 0,
    add: 0,
    del: 0,
    inTok: 0,
    outTok: 0,
    cache: 12,
    cacheShown: false,
    tps: 58,
    generating: false,
    start: Date.now(),
    timeEl,
  };
  renderStrip();
  timelineEl.classList.add("is-scrollable");
  timelineEl.scrollTop = 0;
}

function pulseNode(node) {
  node?.classList.add("is-pulse");
  scriptSleep(820).then(() => node?.classList.remove("is-pulse"));
}

// ---------------------------------------------------------------------------
// Agent demo: new-session home → task typed → Enter → session row lands in
// the project list → the session opens and the turn streams to its summary.
// ---------------------------------------------------------------------------
function startAgentDemo() {
  if (!timelineEl || !desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  resetGitRailState();
  resetPreviewTabs();
  const shell = desktopShowcase.querySelector("[data-desktop-shell]");
  // The new-session home is a fullpage surface — no activity bar, like the
  // app's onboarding view. Opening a session brings it back.
  shell?.classList.add("is-fullpage");
  shell?.classList.remove("is-rail-collapsed");
  setPreviewOpen(false);
  setDesktopRail("files");
  setActivePanel("home");
  syncSessionTitle(false);
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    // Settled state: the demo session exists and the finished turn shows.
    desktopShowcase.querySelector(".vx-session-list")?.insertAdjacentHTML("afterbegin", demoRowHtml("12:41", false));
    renderIcons();
    const count = desktopShowcase.querySelector("[data-project-count]");
    if (count) count.textContent = "9";
    shell?.classList.remove("is-fullpage");
    shell?.classList.add("is-rail-collapsed");
    setActivePanel("agent");
    syncSessionTitle(true);
    resetReplaySurface();
    buildFinalState();
    return;
  }
  replay.running = true;
  script.running = true;
  runSessionDemo(gen);
}

async function runSessionDemo(gen) {
  const alive = () => gen === scriptGeneration;
  const home = desktopShowcase?.querySelector('[data-desktop-panel="home"]');
  const homeComposer = home?.querySelector(".vx-home-composer");
  const homeTyped = home?.querySelector("[data-typed-text]");
  const homeSend = home?.querySelector(".vx-home-foot .vx-send-btn");
  const shell = desktopShowcase?.querySelector("[data-desktop-shell]");

  // Phase 1 — new-session home: the user types the task into the composer.
  homeDemoActive = true;
  await scriptSleep(700); if (!alive()) return;
  homeComposer?.classList.add("is-typing");
  if (homeTyped) await typeInto(homeTyped, replayCopy().message, 2100, alive);
  if (!alive()) return;
  await scriptSleep(550); if (!alive()) return;

  // Enter: the send button pulses and the task lands as a sidebar session
  // row (clock timestamp + running spinner), project count 8 → 9.
  homeSend?.classList.add("is-pulse");
  replayAfter(700, () => homeSend?.classList.remove("is-pulse"));
  await scriptSleep(340); if (!alive()) return;
  desktopShowcase?.querySelector(".vx-session-list")?.insertAdjacentHTML("afterbegin", demoRowHtml(clockLabel(), true));
  renderIcons();
  // The new session takes the selection: the app opens the session it just
  // created, so the row it lands on is the only one painted as current.
  selectSessionRow(desktopShowcase?.querySelector("[data-demo-session-row]"));
  const projectCount = desktopShowcase?.querySelector("[data-project-count]");
  if (projectCount) projectCount.textContent = "9";
  if (homeTyped) homeTyped.textContent = "";
  syncComposerHint(homeTyped);
  homeComposer?.classList.remove("is-typing");

  // Phase 2 — the main screen opens the session right away. The dock rail
  // stays closed but the activity bar returns, like the app's session view.
  homeDemoActive = false;
  shell?.classList.remove("is-fullpage");
  shell?.classList.add("is-rail-collapsed");
  setActivePanel("agent");
  syncSessionTitle(true);
  resetReplaySurface();
  replaySetSessionState(true);
  replayStartTicker();
  await runAgentTurn(gen);
  if (!alive()) return;

  // Turn complete: the sidebar row settles back to a quiet timestamp.
  replaySetSessionState(false);
  desktopShowcase?.querySelector("[data-demo-session-row]")?.classList.remove("is-new");
  replayStop();
  script.running = false;
}

// ---------------------------------------------------------------------------
// Integrated tools demo: Files panel → Git changes (stage files, commit
// message, commit) → Commits (drawer + commit diff tab) → Composer terminal.
// ---------------------------------------------------------------------------
function startToolsDemo() {
  if (!timelineEl || !desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  setActivePanel("agent");
  resetReplaySurface();
  buildFinalState();
  const shell = desktopShowcase.querySelector("[data-desktop-shell]");
  shell?.classList.remove("is-fullpage", "is-rail-collapsed");
  setPreviewOpen(false);
  setDesktopRail("files");
  resetGitRailState();
  resetPreviewTabs();
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    // Settled state: the commit exists and the drawer/diff are visible.
    setDesktopRail("git");
    setGitTab("commits");
    insertHistoryCommit();
    openCommitDrawer();
    showPreviewTab("commit");
    desktopShowcase.querySelector('[data-preview-tab="commit"]')?.removeAttribute("hidden");
    setPreviewOpen(true);
    return;
  }
  script.running = true;
  runToolsDemo(gen);
}

// Git Changes entry state: nothing staged, workspace totals, ahead 1.
function resetGitRailState() {
  if (!desktopShowcase) return;
  // Scope queries to the real app (desktopApp) once the mirror exists: the
  // mirror replays these writes and must not be mutated a second time here.
  const scope = desktopApp ?? desktopShowcase;
  scope.querySelector("[data-demo-history]")?.remove();
  scope.querySelectorAll("[data-git-list] [data-demo-commit-row]").forEach((row, index) => {
    row.hidden = false;
    row.classList.remove("is-committed", "is-selected");
    // The template preselects timeline.rs (index 1) like the app's default.
    const checked = index === 1;
    row.classList.toggle("is-selected", checked);
    row.querySelector(".vx-checkbox")?.classList.toggle("is-checked", checked);
  });
  scope.querySelectorAll("[data-git-list] .vx-git-row:not([data-demo-commit-row]) .vx-checkbox").forEach((box) => {
    box.classList.remove("is-checked");
  });
  const wsFiles = scope.querySelector("[data-ws-files]");
  if (wsFiles) wsFiles.textContent = "(4 files)";
  const wsAdd = scope.querySelector("[data-ws-add]");
  if (wsAdd) wsAdd.textContent = "+132";
  const wsDel = scope.querySelector("[data-ws-del]");
  if (wsDel) wsDel.textContent = "−49";
  const ahead = desktopShowcase.querySelector("[data-git-ahead]");
  if (ahead) ahead.textContent = "↗ 1";
  const aheadBadge = desktopShowcase.querySelector("[data-git-ahead-badge]");
  if (aheadBadge) aheadBadge.textContent = "1";
  const typed = desktopShowcase.querySelector("[data-commit-typed]");
  if (typed) typed.textContent = "";
  syncComposerHint(typed);
  desktopShowcase.querySelector("[data-commit-input]")?.classList.remove("is-typing");
  const commitBtn = desktopShowcase.querySelector("[data-commit-btn]");
  commitBtn?.classList.remove("is-running");
  const spinner = commitBtn?.querySelector(".vx-commit-spinner");
  if (spinner) spinner.hidden = true;
  syncGitSelection();
  setGitTab("changes");
  const drawer = desktopShowcase.querySelector("[data-commit-drawer]");
  if (drawer) { drawer.hidden = true; drawer.classList.remove("is-open"); }
}

// The commit chip mirrors the app: staged file count inside the Commit
// button, disabled until at least one file is checked.
// Zed's tree checkbox behaviour: a directory checks itself once every file
// below it is checked, and unchecks as soon as one file drops out.
function syncDirCheckbox(row) {
  if (!desktopShowcase || !row) return;
  // Mirror rows replay the real app's checkboxes; syncing them here would
  // write stale state behind the observer's back.
  if (desktopApp && row.closest(".desktop-app") !== desktopApp) return;
  const list = row.closest("[data-git-list]");
  if (!list) return;
  const rows = [...list.querySelectorAll("[data-demo-commit-row]")];
  const index = rows.indexOf(row);
  if (index < 0) return;
  const depth = (node) => Number(node.style.getPropertyValue("--depth") || 0);
  let dir = null;
  for (let i = index - 1; i >= 0; i -= 1) {
    if (depth(rows[i]) < depth(row)) { dir = rows[i]; break; }
  }
  if (!dir || !dir.classList.contains("is-dir")) return;
  const siblings = [];
  for (let i = index; i < rows.length; i += 1) {
    if (i !== index && depth(rows[i]) <= depth(dir)) break;
    if (!rows[i].classList.contains("is-dir")) siblings.push(rows[i]);
  }
  const allChecked = siblings.every((node) => node.querySelector(".vx-checkbox")?.classList.contains("is-checked"));
  dir.querySelector(".vx-checkbox")?.classList.toggle("is-checked", allChecked);
}

function syncGitSelection() {
  if (!desktopShowcase) return;
  // Count only the real app's rows: the light sweep mirror lives inside the
  // showcase too and would double every number if it were iterated.
  const fileRows = [...(desktopApp ?? desktopShowcase).querySelectorAll("[data-git-list] [data-demo-commit-row]")]
    .filter((row) => !row.classList.contains("is-dir") && !row.hidden);
  const checked = fileRows.filter((row) => row.querySelector(".vx-checkbox")?.classList.contains("is-checked"));
  const adds = checked.reduce((total, row) => total + Number((row.querySelector(".vx-diff-add")?.textContent ?? "0").replace(/[^0-9]/g, "") || 0), 0);
  const dels = checked.reduce((total, row) => total + Number((row.querySelector(".vx-diff-del")?.textContent ?? "0").replace(/[^0-9]/g, "") || 0), 0);
  const scope = desktopApp ?? desktopShowcase;
  const count = scope.querySelector("[data-commit-count]");
  if (count) count.textContent = String(checked.length);
  const btn = scope.querySelector("[data-commit-btn]");
  btn?.classList.toggle("is-disabled", checked.length === 0);
  const wsFiles = scope.querySelector("[data-ws-files]");
  if (wsFiles) wsFiles.textContent = `(${checked.length} files)`;
  const wsAdd = scope.querySelector("[data-ws-add]");
  if (wsAdd) wsAdd.textContent = `+${adds}`;
  const wsDel = scope.querySelector("[data-ws-del]");
  if (wsDel) wsDel.textContent = `−${dels}`;
}

function insertHistoryCommit() {
  const history = desktopShowcase?.querySelector("[data-git-history]");
  if (!history) return;
  history.querySelector("[data-demo-history]")?.remove();
  history.querySelectorAll(".vx-history-card").forEach((card) => card.classList.remove("is-selected"));
  const row = document.createElement("div");
  row.className = "vx-history-row is-new";
  row.setAttribute("data-demo-history", "");
  row.innerHTML = `<span class="vx-history-graph"><svg viewBox="0 0 28 64"><path d="M14 0 V64" stroke="#e4e4e7" stroke-width="1.8" fill="none" /></svg><span class="vx-history-node is-main"></span></span>
    <div class="vx-history-card is-selected"><div class="vx-history-subj">rework worktree merge backfill</div><div class="vx-history-meta"><span>now</span><span>peatboy</span><span class="vx-history-hash">b7e42d1</span></div></div>`;
  history.prepend(row);
  const when = desktopShowcase.querySelector("[data-drawer-when]");
  if (when) when.textContent = "now";
  renderIcons();
}

function openCommitDrawer() {
  const drawer = desktopShowcase?.querySelector("[data-commit-drawer]");
  if (!drawer) return;
  drawer.hidden = false;
  // Restart the staggered row reveal on repeat entries.
  drawer.classList.remove("is-open");
  void drawer.offsetWidth;
  drawer.classList.add("is-open");
  renderIcons();
}

// Static file contents served to the mock preview tabs.
const DEMO_FILE_CONTENT = {
  "apps/src/app.rs": "mod app_state;\nmod workbench;\n\nfn main() {\n    vibex::run(vibex::Config::load().expect(\"valid config\"));\n}",
  "crates/workbench/src/code_workbench.rs": "impl CodeWorkbench {\n    pub fn open_session(&mut self, id: SessionId) {\n        self.session = self.store.load(id);\n        self.timeline.reset(&self.session);\n        self.notify();\n    }\n}",
  "src/timeline.rs": "pub struct Timeline {\n    rows: Vec<TypedRow>,\n    clock: Clock,\n}\n\nimpl Timeline {\n    pub fn push(&mut self, event: TurnEvent) {\n        self.rows.push(TypedRow::from(event));\n        self.notify();\n    }\n}\n",
  "README.md": "# Vibex\n\nA local-first agent workbench.\n\n- Task sessions with a live timeline\n- Integrated tools, git and usage panels",
  "crates/core/tokens.json": "{\n  \"color\": { \"accent\": \"#51a2ff\", \"success\": \"#4cc38a\" },\n  \"radius\": { \"card\": \"10px\", \"chip\": \"6px\" }\n}",
  "Cargo.toml": "[package]\nname = \"vibex\"\nversion = \"0.4.3\"\nedition = \"2024\"\n\n[workspace]\nmembers = [\"crates/core\", \"crates/workbench\"]",
};

// The editor prints the language the buffer is associated with, not the raw
// extension (crates/agent-* / language_for_path in the real workbench).
const FILE_LANGUAGE_BY_EXTENSION = {
  rs: "rust", ts: "typescript", tsx: "typescript", js: "javascript", jsx: "javascript",
  json: "json", md: "markdown", toml: "toml", css: "css", html: "html", yml: "yaml", yaml: "yaml",
};

const CODE_KEYWORDS = [
  "pub", "fn", "impl", "struct", "enum", "trait", "let", "mut", "self", "use", "mod", "return",
  "if", "else", "match", "for", "in", "while", "loop", "const", "static", "async", "await",
  "move", "ref", "type", "dyn", "crate", "super", "as", "break", "continue", "where", "unsafe",
  "extern", "true", "false", "import", "from", "export", "default", "class", "new", "this",
];

// One left-to-right pass: a comment or string consumes the rest of its match, so
// keywords and numbers inside them are never re-coloured.
const CODE_TOKEN_RE = new RegExp(
  [
    "(\\/\\/[^\\n]*)",
    "(\"(?:[^\"\\\\\\n]|\\\\.)*\")",
    "('(?:[^'\\\\\\n]|\\\\.)*')",
    "\\b(\\d+(?:\\.\\d+)?)\\b",
    `\\b(${CODE_KEYWORDS.join("|")})\\b`,
    "\\b([A-Z][A-Za-z0-9_]*)\\b",
  ].join("|"),
  "g",
);

function escapeCodeText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightCode(source) {
  const escaped = escapeCodeText(source);
  return escaped.replace(CODE_TOKEN_RE, (match, comment, string, char, number, keyword, type) => {
    if (comment) return `<span class="vx-tok-comment">${comment}</span>`;
    if (string || char) return `<span class="vx-tok-string">${match}</span>`;
    if (number) return `<span class="vx-tok-number">${number}</span>`;
    if (keyword) return `<span class="vx-tok-keyword">${keyword}</span>`;
    if (type) return `<span class="vx-tok-type">${type}</span>`;
    return match;
  });
}

// The status bar's byte count matches the editor's own short sizes.
function formatEditorBytes(bytes) {
  const kib = 1024;
  const mib = 1024 * kib;
  if (bytes >= mib) return `${(bytes / mib).toFixed(1)} MB`;
  if (bytes >= kib) return `${(bytes / kib).toFixed(1)} KB`;
  return `${bytes} B`;
}

function renderFilePreview(path, content) {
  const slash = path.lastIndexOf("/");
  const name = slash === -1 ? path : path.slice(slash + 1);
  const parent = slash === -1 ? "" : path.slice(0, slash);
  const extension = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
  const language = FILE_LANGUAGE_BY_EXTENSION[extension] ?? "plaintext";
  const lines = content.replace(/\n$/, "").split("\n");
  const tabName = desktopShowcase.querySelector("[data-preview-file-name]");
  if (tabName) tabName.textContent = name;
  const tabParent = desktopShowcase.querySelector("[data-preview-file-parent]");
  if (tabParent) {
    tabParent.textContent = parent;
    tabParent.hidden = !parent;
  }
  const title = desktopShowcase.querySelector("[data-preview-file-title]");
  if (title) title.textContent = name;
  const headParent = desktopShowcase.querySelector("[data-preview-file-head-parent]");
  if (headParent) {
    headParent.textContent = parent;
    headParent.hidden = !parent;
  }
  const code = desktopShowcase.querySelector("[data-preview-file-code]");
  if (code) {
    code.innerHTML = lines
      .map((line, index) => `<span class="vx-file-line"><span class="vx-file-ln">${index + 1}</span><span class="vx-file-text">${highlightCode(line) || " "}</span></span>`)
      .join("");
  }
  const lineCount = desktopShowcase.querySelector("[data-preview-file-lines]");
  if (lineCount) lineCount.textContent = `${lines.length} lines`;
  const languageNode = desktopShowcase.querySelector("[data-preview-file-language]");
  if (languageNode) languageNode.textContent = language;
  const sizeNode = desktopShowcase.querySelector("[data-preview-file-size]");
  if (sizeNode) sizeNode.textContent = formatEditorBytes(new TextEncoder().encode(content).length);
}

function openFilePreview(path) {
  if (!desktopShowcase) return;
  const content = DEMO_FILE_CONTENT[path];
  if (content == null) return;
  renderFilePreview(path, content);
  desktopShowcase.querySelector('[data-preview-tab="file"]')?.removeAttribute("hidden");
  setPreviewOpen(true);
  showPreviewTab("file");
}

function showPreviewTab(name) {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-preview-tab]").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.previewTab === name);
  });
  desktopShowcase.querySelectorAll("[data-preview-body]").forEach((body) => {
    body.hidden = body.dataset.previewBody !== name;
  });
}

function resetPreviewTabs() {
  if (!desktopShowcase) return;
  desktopShowcase.querySelector('[data-preview-tab="commit"]')?.setAttribute("hidden", "");
  desktopShowcase.querySelector('[data-preview-tab="file"]')?.setAttribute("hidden", "");
  showPreviewTab("terminal");
  // Drop any demo command/output from the terminal buffer.
  const body = desktopShowcase.querySelector('[data-preview-body="terminal"]');
  if (!body) return;
  body.querySelectorAll("[data-demo-term]").forEach((line) => line.remove());
  const last = body.querySelector(".vx-term-line:last-child");
  if (last && !last.querySelector(".vx-term-cursor")) {
    last.insertAdjacentHTML("beforeend", '<span class="vx-term-cursor"></span>');
  }
}

async function runToolsDemo(gen) {
  const alive = () => gen === scriptGeneration;
  await scriptSleep(900); if (!alive()) return;

  // Files panel first: the workspace tree, then a file opens as a tab in
  // the preview dock.
  pulseNode(desktopShowcase.querySelector('button[data-desktop-rail="files"]'));
  setDesktopRail("files");
  await scriptSleep(1400); if (!alive()) return;
  const fileRow = desktopShowcase.querySelector('[data-demo-file="src/timeline.rs"]');
  if (fileRow) {
    desktopShowcase.querySelectorAll(".vx-filetree .vx-file-row").forEach((other) => {
      other.classList.toggle("is-selected", other === fileRow);
    });
    pulseNode(fileRow);
    openFilePreview("src/timeline.rs");
  }
  await scriptSleep(2400); if (!alive()) return;

  // Git panel opens on the Changes tab.
  pulseNode(desktopShowcase.querySelector('button[data-desktop-rail="git"]'));
  setDesktopRail("git");
  await scriptSleep(1700); if (!alive()) return;

  // Stage the task's changed files one by one; the commit chip follows.
  // Scope to the real app: the sweep mirror replays every write and must not
  // be touched a second time here.
  const fileRows = [...(desktopApp ?? desktopShowcase).querySelectorAll("[data-git-list] [data-demo-commit-row]")]
    .filter((row) => !row.classList.contains("is-dir"));
  for (const row of fileRows) {
    row.querySelector(".vx-checkbox")?.classList.add("is-checked");
    row.classList.add("is-selected");
    syncDirCheckbox(row);
    syncGitSelection();
    await scriptSleep(650); if (!alive()) return;
  }
  await scriptSleep(800); if (!alive()) return;

  // Commit message typed below the staged list.
  const commitInput = desktopShowcase.querySelector("[data-commit-input]");
  const typed = desktopShowcase.querySelector("[data-commit-typed]");
  commitInput?.classList.add("is-typing");
  if (typed) await typeInto(typed, "rework worktree merge backfill", 1500, alive);
  if (!alive()) return;
  commitInput?.classList.remove("is-typing");
  await scriptSleep(700); if (!alive()) return;

  // Commit: spinner on the button, staged rows clear out, ahead 1 → 2.
  const commitScope = desktopApp ?? desktopShowcase;
  const commitBtn = commitScope.querySelector("[data-commit-btn]");
  commitBtn?.classList.add("is-running");
  const spinner = commitBtn?.querySelector(".vx-commit-spinner");
  if (spinner) spinner.hidden = false;
  await scriptSleep(1700); if (!alive()) return;
  if (spinner) spinner.hidden = true;
  commitBtn?.classList.remove("is-running");
  commitScope.querySelectorAll("[data-git-list] [data-demo-commit-row]").forEach((row) => {
    row.classList.add("is-committed");
    row.querySelector(".vx-checkbox")?.classList.remove("is-checked");
  });
  if (typed) typed.textContent = "";
  syncComposerHint(typed);
  const wsFiles = commitScope.querySelector("[data-ws-files]");
  if (wsFiles) wsFiles.textContent = "(1 file)";
  const wsAdd = commitScope.querySelector("[data-ws-add]");
  if (wsAdd) wsAdd.textContent = "+4";
  const wsDel = commitScope.querySelector("[data-ws-del]");
  if (wsDel) wsDel.textContent = "−2";
  const count = commitScope.querySelector("[data-commit-count]");
  if (count) count.textContent = "0";
  commitBtn?.classList.add("is-disabled");
  const ahead = desktopShowcase.querySelector("[data-git-ahead]");
  if (ahead) ahead.textContent = "↗ 2";
  const aheadBadge = desktopShowcase.querySelector("[data-git-ahead-badge]");
  if (aheadBadge) aheadBadge.textContent = "2";
  await scriptSleep(1100); if (!alive()) return;

  // Commits tab: the fresh commit lands selected at the top of the history.
  setGitTab("commits");
  insertHistoryCommit();
  await scriptSleep(2200); if (!alive()) return;

  // The selected commit opens the changed-files drawer plus a commit diff
  // tab in the preview dock.
  openCommitDrawer();
  desktopShowcase.querySelector('[data-preview-tab="commit"]')?.removeAttribute("hidden");
  showPreviewTab("commit");
  setPreviewOpen(true);
  await scriptSleep(3800); if (!alive()) return;

  // Composer terminal: the rail button opens the terminal tab, a command
  // runs and its output lands under the prompt.
  pulseNode(desktopShowcase.querySelector('[data-desktop-action="preview-open"]'));
  showPreviewTab("terminal");
  await scriptSleep(900); if (!alive()) return;
  await runTerminalCommand(gen, alive);
  if (!alive()) return;
  script.running = false;
}

async function runTerminalCommand(gen, alive) {
  const body = desktopShowcase?.querySelector('[data-preview-body="terminal"]');
  if (!body) return;
  // Swap the idle trailing prompt for the live one that types the command.
  const idlePrompt = [...body.querySelectorAll(".vx-term-line")].reverse().find((line) => line.querySelector(".vx-term-cursor"));
  const promptLine = document.createElement("div");
  promptLine.className = "vx-term-line";
  promptLine.setAttribute("data-demo-term", "");
  promptLine.innerHTML = `<span class="vx-term-prompt">❯</span><span class="vx-term-typed"></span><span class="vx-term-cursor"></span>`;
  idlePrompt?.remove();
  body.appendChild(promptLine);
  const typed = promptLine.querySelector(".vx-term-typed");
  await typeInto(typed, "git log --oneline -4", 1400, alive);
  if (!alive()) return;
  await scriptSleep(500); if (!alive()) return;
  // Enter: the command line stays, the output streams in below it.
  promptLine.querySelector(".vx-term-cursor")?.remove();
  const output = [
    "b7e42d1 (HEAD -> main) rework worktree merge backfill",
    "a3f9c12 feat: stream timeline rows from typed events",
    "7b21e04 fix: guard timeline replay against partial turns",
    "c91d7f3 chore: bump gpui-component pin",
  ];
  for (const [index, line] of output.entries()) {
    const row = document.createElement("div");
    row.className = index === 0 ? "vx-term-line" : "vx-term-line is-dim";
    row.setAttribute("data-demo-term", "");
    row.innerHTML = `<span>${line}</span>`;
    body.appendChild(row);
    await scriptSleep(280); if (!alive()) return;
  }
  // Fresh prompt waits at the bottom.
  const nextPrompt = document.createElement("div");
  nextPrompt.className = "vx-term-line";
  nextPrompt.setAttribute("data-demo-term", "");
  nextPrompt.innerHTML = `<span class="vx-term-prompt">❯</span><span class="vx-term-cursor"></span>`;
  body.appendChild(nextPrompt);
}

// ---------------------------------------------------------------------------
// Config Center demo: check for updates → upgrade → toast → add a model
// provider profile (Astra) → back on the new-session home, pick the new
// provider's model from the runtime picker.
// ---------------------------------------------------------------------------
// The runtime chip names the account it is bound to; "Agent account" is the
// product's own concept, so the app names it in the reader's language.
const RUNTIME_LABEL_KEYS = {
  agent: "showcase.desktop.runtime.agent",
  astra: "showcase.desktop.runtime.astra",
};

function mgmtCountLabel(n) {
  return translate(currentLanguage, "showcase.desktop.mgmt.configCount").replace("{n}", String(n));
}

function mgmtModelCountLabel(n) {
  return translate(currentLanguage, "showcase.desktop.mgmt.modelCount").replace("{n}", String(n));
}

// Profile counts and the "· N models" line on a provider row are built from
// numbers, so they cannot live in a `data-i18n` binding: the demo rewrites the
// numbers, and a language switch has to re-render the sentence around them.
function syncMgmtCounts() {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-mgmt-count]").forEach((node) => {
    node.textContent = mgmtCountLabel(Number(node.dataset.mgmtCount ?? 0));
  });
  desktopShowcase.querySelectorAll("[data-mgmt-models]").forEach((node) => {
    node.textContent = mgmtModelCountLabel(Number(node.dataset.mgmtModels ?? 0));
  });
}

function setMgmtCount(selector, n) {
  const node = desktopShowcase?.querySelector(selector);
  if (!node) return;
  node.dataset.mgmtCount = String(n);
  syncMgmtCounts();
}

function selectPickerModel(key) {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-picker-model]").forEach((model) => {
    model.classList.toggle("is-selected", model.dataset.pickerModel === key);
  });
  syncRuntimeLabels();
}

function syncRuntimeLabels() {
  if (!desktopShowcase) return;
  // Write the real app only; the light sweep mirror replays the label change.
  const scope = desktopApp ?? desktopShowcase;
  const astra = Boolean(scope.querySelector('[data-picker-model="astra"].is-selected'));
  const label = translate(currentLanguage, RUNTIME_LABEL_KEYS[astra ? "astra" : "agent"]);
  scope.querySelectorAll("[data-runtime-label]").forEach((node) => {
    node.textContent = label;
  });
}

function syncSessionTitleText() {
  const title = desktopShowcase?.querySelector("[data-desktop-title]");
  if (!title) return;
  const agentActive = Boolean(desktopShowcase?.querySelector('[data-desktop-panel="agent"].is-active'));
  // The app titles the bar with the session it has open, so the heading reads
  // the selected row's name rather than a fixed string.
  const selected = desktopShowcase?.querySelector("[data-desktop-shell] .vx-session-row.is-selected .vx-session-name");
  title.textContent = agentActive
    ? (selected?.textContent?.trim() || replayCopy().sessionTitle)
    : translate(currentLanguage, "showcase.desktop.home.newSession");
}

// Exactly one sidebar row carries the selection, the way the app paints the
// session it has open. Moving it also retitles the chrome.
function selectSessionRow(row) {
  desktopShowcase?.querySelectorAll("[data-desktop-shell] .vx-session-row").forEach((other) => {
    other.classList.toggle("is-selected", other === row);
  });
  syncSessionTitleText();
}

function resetManagementState() {
  if (!desktopShowcase) return;
  setMgmtTab("agents");
  selectMgmtAgent("codex");
  selectMgmtProvider("gateway");
  setGatewayTab("overview");
  const version = desktopShowcase.querySelector("[data-mgmt-version]");
  if (version) version.textContent = "v0.4.2";
  const available = desktopShowcase.querySelector("[data-mgmt-available]");
  if (available) available.hidden = true;
  const upgrade = desktopShowcase.querySelector("[data-mgmt-upgrade]");
  if (upgrade) upgrade.hidden = true;
  const check = desktopShowcase.querySelector("[data-mgmt-check]");
  if (check) check.hidden = false;
  const checkIcon = check?.querySelector(".vx-mgmt-btn-icon");
  if (checkIcon) checkIcon.hidden = false;
  const checkLoader = check?.querySelector(".vx-mgmt-btn-loader");
  if (checkLoader) checkLoader.hidden = true;
  const dot = desktopShowcase.querySelector("[data-mgmt-codex-dot]");
  if (dot) dot.hidden = true;
  setMgmtCount("[data-mgmt-codex-subtitle]", 3);
  setMgmtCount("[data-provider-count]", 3);
  desktopShowcase.querySelector('[data-provider-row="astra"]')?.setAttribute("hidden", "");
  const astraGroup = desktopShowcase.querySelector('[data-picker-group="astra"]');
  if (astraGroup) astraGroup.hidden = true;
  const astraModel = desktopShowcase.querySelector('[data-picker-model="astra"]');
  if (astraModel) astraModel.hidden = true;
  selectPickerModel("agent");
  const editor = desktopShowcase.querySelector("[data-provider-editor]");
  if (editor) { editor.hidden = true; editor.classList.remove("is-open"); }
  desktopShowcase.querySelector("[data-mgmt-upgrading]")?.setAttribute("hidden", "");
  const toast = desktopShowcase.querySelector("[data-mgmt-toast]");
  if (toast) { toast.hidden = true; toast.classList.remove("is-visible"); }
  desktopShowcase.querySelectorAll("[data-editor-text]").forEach((node) => {
    node.textContent = "";
    syncComposerHint(node);
  });
  desktopShowcase.querySelectorAll("[data-provider-editor] [data-editor]").forEach((input) => {
    input.classList.remove("is-typing");
  });
  const models = desktopShowcase.querySelector("[data-editor-models]");
  if (models) models.innerHTML = "";
}

function startManagementDemo() {
  if (!desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  const shell = desktopShowcase.querySelector("[data-desktop-shell]");
  shell?.classList.add("is-fullpage");
  shell?.classList.remove("is-rail-collapsed");
  setPreviewOpen(false);
  setActivePanel("management");
  syncSessionTitle(false);
  resetManagementState();
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    // Settled state: update applied, Astra profile created and picked.
    const version = desktopShowcase.querySelector("[data-mgmt-version]");
    if (version) version.textContent = "v0.4.3";
    desktopShowcase.querySelector('[data-provider-row="astra"]')?.removeAttribute("hidden");
    const astraGroup = desktopShowcase.querySelector('[data-picker-group="astra"]');
    if (astraGroup) astraGroup.hidden = false;
    const astraModel = desktopShowcase.querySelector('[data-picker-model="astra"]');
    if (astraModel) astraModel.hidden = false;
    selectPickerModel("astra");
    setMgmtCount("[data-mgmt-codex-subtitle]", 4);
    setMgmtCount("[data-provider-count]", 4);
    return;
  }
  script.running = true;
  runManagementDemo(gen);
}

async function typeEditor(key, text, alive) {
  const input = desktopShowcase?.querySelector(`[data-editor="${key}"]`);
  const target = desktopShowcase?.querySelector(`[data-editor-text="${key}"]`);
  input?.classList.add("is-typing");
  if (target) await typeInto(target, text, Math.max(500, text.length * 30), alive);
  input?.classList.remove("is-typing");
}

async function runManagementDemo(gen) {
  const alive = () => gen === scriptGeneration;
  await scriptSleep(1400); if (!alive()) return;

  // 1. Check for updates: the button spinner runs, then v0.4.3 shows up.
  const check = desktopShowcase.querySelector("[data-mgmt-check]");
  const checkIcon = check?.querySelector(".vx-mgmt-btn-icon");
  const checkLoader = check?.querySelector(".vx-mgmt-btn-loader");
  checkIcon?.setAttribute("hidden", "");
  checkLoader?.removeAttribute("hidden");
  await scriptSleep(1800); if (!alive()) return;
  checkLoader?.setAttribute("hidden", "");
  checkIcon?.removeAttribute("hidden");
  if (check) check.hidden = true;
  const upgrade = desktopShowcase.querySelector("[data-mgmt-upgrade]");
  if (upgrade) upgrade.hidden = false;
  const available = desktopShowcase.querySelector("[data-mgmt-available]");
  if (available) available.hidden = false;
  desktopShowcase.querySelector("[data-mgmt-codex-dot]")?.removeAttribute("hidden");
  await scriptSleep(1800); if (!alive()) return;

  // 2. Upgrade: the loading card takes over, then the toast confirms.
  if (upgrade) upgrade.hidden = true;
  desktopShowcase.querySelector("[data-mgmt-upgrading]")?.removeAttribute("hidden");
  await scriptSleep(2400); if (!alive()) return;
  desktopShowcase.querySelector("[data-mgmt-upgrading]")?.setAttribute("hidden", "");
  const version = desktopShowcase.querySelector("[data-mgmt-version]");
  if (version) version.textContent = "v0.4.3";
  if (available) available.hidden = true;
  const toast = desktopShowcase.querySelector("[data-mgmt-toast]");
  const toastText = toast?.querySelector("span");
  if (toastText) toastText.textContent = translate(currentLanguage, "showcase.desktop.mgmt.toastUpgraded");
  if (toast) { toast.hidden = false; toast.classList.add("is-visible"); }
  await scriptSleep(2000); if (!alive()) return;
  if (toast) { toast.hidden = true; toast.classList.remove("is-visible"); }

  // 2b. Briefly inspect the Providers & Local Gateway workspace.
  pulseNode(desktopShowcase.querySelector('[data-mgmt-tab="providers"]'));
  setMgmtTab("providers");
  selectMgmtProvider("gateway");
  setGatewayTab("overview");
  await scriptSleep(2100); if (!alive()) return;
  pulseNode(desktopShowcase.querySelector('[data-mgmt-tab="agents"]'));
  setMgmtTab("agents");
  await scriptSleep(600); if (!alive()) return;

  // 3. Add a model provider profile: the header button opens the dialog.
  pulseNode(desktopShowcase.querySelector("[data-mgmt-add-config]"));
  const editor = desktopShowcase.querySelector("[data-provider-editor]");
  if (editor) { editor.hidden = false; editor.classList.add("is-open"); }
  await scriptSleep(650); if (!alive()) return;
  await typeEditor("name", "Astra", alive); if (!alive()) return;
  await typeEditor("key", "sk-astra-2f8c9e4b71", alive); if (!alive()) return;
  await typeEditor("url", "https://api.astra.example/v1", alive); if (!alive()) return;
  await typeEditor("model", "gpt-6-astra", alive); if (!alive()) return;
  await scriptSleep(450); if (!alive()) return;
  const models = desktopShowcase.querySelector("[data-editor-models]");
  if (models) {
    models.insertAdjacentHTML("beforeend", '<span class="vx-mgmt-model-chip is-new"><i data-lucide="sparkles"></i>gpt-6-astra</span>');
    renderIcons();
  }
  const modelText = desktopShowcase.querySelector('[data-editor-text="model"]');
  if (modelText) modelText.textContent = "";
  syncComposerHint(modelText);
  await scriptSleep(1000); if (!alive()) return;

  // 4. Create: the profile lands in the provider list, counts tick to 4.
  if (editor) { editor.hidden = true; editor.classList.remove("is-open"); }
  desktopShowcase.querySelector('[data-provider-row="astra"]')?.removeAttribute("hidden");
  const astraGroup = desktopShowcase.querySelector('[data-picker-group="astra"]');
  if (astraGroup) astraGroup.hidden = false;
  const astraModel = desktopShowcase.querySelector('[data-picker-model="astra"]');
  if (astraModel) astraModel.hidden = false;
  setMgmtCount("[data-mgmt-codex-subtitle]", 4);
  setMgmtCount("[data-provider-count]", 4);
  await scriptSleep(1800); if (!alive()) return;

  // 5. Back on the new-session home the docked provider picker opens and the
  // fresh Astra / gpt-6-astra model gets selected.
  setActivePanel("home");
  syncSessionTitle(false);
  await scriptSleep(900); if (!alive()) return;
  const pickerMenu = desktopShowcase.querySelector("[data-picker-menu]");
  const pickerChip = desktopShowcase.querySelector('[data-desktop-action="runtime-picker"]');
  pickerMenu?.removeAttribute("hidden");
  pickerChip?.setAttribute("aria-expanded", "true");
  await scriptSleep(1500); if (!alive()) return;
  selectPickerModel("astra");
  await scriptSleep(600); if (!alive()) return;
  pickerMenu?.setAttribute("hidden", "");
  pickerChip?.setAttribute("aria-expanded", "false");
  pulseNode(desktopShowcase.querySelector('[data-desktop-panel="home"] .vx-home-foot .vx-send-btn'));
  await scriptSleep(2200); if (!alive()) return;
  script.running = false;
}

// ---------------------------------------------------------------------------
// Usage demo: the Agent filter opens, Codex gets picked, and every stat
// below (summary, trend bars, composition, ranked breakdown, quotas, table)
// updates to match.
// ---------------------------------------------------------------------------
const USAGE_DATA = {
  all: {
    tokens: "55.26B", turns: "38,520", input: "38.88B", output: "6.93B", cached: "9.45B", hitRate: "62%",
    comp: {
      uncached: ["20.12B", 36],
      cacheRead: ["18.76B", 34],
      cacheWrite: ["6.18B", 11],
      output: ["6.93B", 13],
      thought: ["3.27B", 6],
    },
  },
  codex: {
    tokens: "12.48B", turns: "12,270", input: "8.88B", output: "1.59B", cached: "2.07B", hitRate: "68%",
    comp: {
      uncached: ["3.62B", 29],
      cacheRead: ["5.26B", 42],
      cacheWrite: ["1.25B", 10],
      output: ["1.59B", 13],
      thought: ["0.76B", 6],
    },
  },
  claude: {
    tokens: "29.49B", turns: "18,360", input: "21.06B", output: "3.72B", cached: "4.71B", hitRate: "64%",
    comp: {
      uncached: ["9.73B", 33],
      cacheRead: ["11.33B", 38],
      cacheWrite: ["3.24B", 11],
      output: ["3.72B", 13],
      thought: ["1.47B", 5],
    },
  },
  gemini: {
    tokens: "10.83B", turns: "5,610", input: "7.83B", output: "1.26B", cached: "1.74B", hitRate: "59%",
    comp: {
      uncached: ["4.22B", 39],
      cacheRead: ["3.61B", 33],
      cacheWrite: ["1.08B", 10],
      output: ["1.26B", 12],
      thought: ["0.66B", 6],
    },
  },
  copilot: {
    tokens: "5.82B", turns: "2,880", input: "4.29B", output: "0.63B", cached: "0.90B", hitRate: "57%",
    comp: {
      uncached: ["2.39B", 41],
      cacheRead: ["1.90B", 33],
      cacheWrite: ["0.64B", 11],
      output: ["0.63B", 11],
      thought: ["0.26B", 4],
    },
  },
};

// Daily total-token profiles per agent; stacked segments derive from each
// bar's total (input 55%, output 22%) so stacks always fit the grid.
const USAGE_BAR_PROFILE = {
  all: [68, 52, 84, 40, 96, 60, 76, 48, 88, 56, 72, 44, 80, 64, 92],
  codex: [58, 44, 71, 34, 80, 50, 63, 40, 73, 47, 60, 37, 66, 53, 76],
  claude: [50, 38, 62, 30, 70, 44, 55, 34, 62, 40, 51, 31, 56, 45, 64],
  gemini: [36, 28, 45, 22, 51, 32, 40, 25, 45, 29, 37, 23, 41, 33, 47],
  copilot: [24, 18, 30, 15, 34, 21, 26, 16, 30, 19, 25, 15, 27, 22, 31],
};

const USAGE_AGENT_NAMES = {
  claude: "Claude Code",
  codex: "Codex",
  gemini: "Gemini CLI",
  copilot: "GitHub Copilot",
};

function syncUsageAgentLabel() {
  if (!desktopShowcase) return;
  const label = desktopShowcase.querySelector("[data-usage-agent-label]");
  if (!label) return;
  const agent = desktopShowcase.querySelector("[data-usage-agent].is-selected")?.dataset.usageAgent ?? "all";
  label.textContent = agent === "all"
    ? translate(currentLanguage, "showcase.desktop.usage.allAgent")
    : (USAGE_AGENT_NAMES[agent] ?? "Agent");
}

function applyUsageAgent(agent) {
  if (!desktopShowcase) return;
  desktopShowcase.querySelectorAll("[data-usage-agent]").forEach((option) => {
    option.classList.toggle("is-selected", option.dataset.usageAgent === agent);
  });
  desktopShowcase.querySelectorAll("[data-usage-models]").forEach((block) => {
    block.hidden = block.dataset.usageModels !== agent;
  });
  desktopShowcase.querySelectorAll("[data-usage-rows]").forEach((block) => {
    block.hidden = block.dataset.usageRows !== agent;
  });
  const stats = USAGE_DATA[agent] ?? USAGE_DATA.all;
  const setMetric = (key, value) => {
    const node = desktopShowcase.querySelector(`[data-usage-metric="${key}"]`);
    if (node) node.textContent = value;
  };
  setMetric("tokens", stats.tokens);
  setMetric("turns", stats.turns);
  setMetric("input", stats.input);
  setMetric("output", stats.output);
  setMetric("cached", stats.cached);
  setMetric("hitRate", stats.hitRate);
  const compHit = desktopShowcase.querySelector("[data-comp-hit]");
  if (compHit) compHit.textContent = stats.hitRate;
  if (stats.comp) {
    Object.entries(stats.comp).forEach(([key, [val, pct]]) => {
      const seg = desktopShowcase.querySelector(`[data-comp-seg="${key}"]`);
      if (seg) seg.style.width = `${pct}%`;
      const valNode = desktopShowcase.querySelector(`[data-comp-val="${key}"]`);
      if (valNode) valNode.textContent = val;
      const pctNode = desktopShowcase.querySelector(`[data-comp-pct="${key}"]`);
      if (pctNode) pctNode.textContent = `${pct}%`;
    });
  }
  // Trend bars redraw for the agent: baseline y=144, stacked bottom-up
  // (total, input, output) exactly like the static markup.
  const profile = USAGE_BAR_PROFILE[agent] ?? USAGE_BAR_PROFILE.all;
  desktopShowcase.querySelectorAll("[data-usage-bar]").forEach((group, index) => {
    const total = profile[index];
    if (!total) return;
    const rects = group.querySelectorAll("rect");
    if (rects.length < 3) return;
    const input = Math.round(total * 0.55);
    const output = Math.max(4, Math.round(total * 0.22));
    const y1 = 144 - total;
    const y2 = y1 - input;
    const y3 = y2 - output;
    rects[0].setAttribute("y", String(y1));
    rects[0].setAttribute("height", String(total));
    rects[1].setAttribute("y", String(y2));
    rects[1].setAttribute("height", String(input));
    rects[2].setAttribute("y", String(y3));
    rects[2].setAttribute("height", String(output));
  });
}

function resetUsageState() {
  if (!desktopShowcase) return;
  setUsageView("bars");
  setRankedTab("models");
  setQuotaScope("active");
  desktopShowcase.querySelector("[data-usage-menu]")?.setAttribute("hidden", "");
  applyUsageAgent("all");
  syncUsageAgentLabel();
}

const REPOHUB_COPY = {
  en: {
    repo: "vibex-ai/vibex",
    stewardName: "Milo",
    newBtn: "New",
    tabs: {
      prs: "PRs",
      issues: "Issues",
      ci: "CI Runs",
      releases: "Releases",
      projects: "Projects",
      branches: "Branches",
      automation: "Automation",
    },
    searchPlaceholder: "Search title, author, or #number",
    states: ["Open", "Merged", "Closed", "All"],
    mergeBtn: "Merge",
    previewBtn: "Preview",
    subtabs: ["Overview", "Checks (12)", "Files (14)"],
    prs: [
      {
        num: "#418",
        title: "feat(bot): SayGo floating subtitles & offline STT",
        branch: "feat/bot-saygo",
        author: "peatboy · 2h ago · +412 −88",
        badge: "CI 12/12",
        badgeOk: true,
        summaryTitle: "Description",
        summary: "Adds frameless 68px SayGo floating mascot, 3 translucent depth-faded subtitle cards, SenseVoice Small + Silero VAD offline STT, and polite CoOp auto-yield.",
        stewardHead: "Repo Steward · Milo (Multi-model deep review)",
        stewardBody: "Audited 14 changed files across crates/vibex-bot-ui and crates/speech. Zero unsafe FFI buffers; verified SenseVoice auto-download defers recording cleanly. Merge remains gated on human approval.",
      },
      {
        num: "#415",
        title: "perf(remote): binary relay frames & deflate",
        branch: "perf/remote-v2-frames",
        author: "peatboy · 5h ago · +289 −104",
        badge: "Reviewed",
        badgeOk: true,
        summaryTitle: "Description",
        summary: "Introduces negotiated relay_binary_v1 + frame_deflate_v1 compression with clean fallback to v0.1.17 JSON frames and bounded 512 KiB chunking.",
        stewardHead: "Repo Steward · Milo (Protocol compatibility verified)",
        stewardBody: "All 412 remote transport & backward-compatibility soak tests passed on linux-arm64 and macos-arm64. Payload overhead trimmed by 58%.",
      },
      {
        num: "#412",
        title: "feat(git): inline diff review annotations",
        branch: "feat/git-inline-review",
        author: "peatboy · 1d ago · +194 −42",
        badge: "Draft",
        badgeOk: false,
        summaryTitle: "Description",
        summary: "Allows attaching inline code review comments directly on changed diff lines and dispatching the annotation set to the active Agent turn.",
        stewardHead: "Repo Steward · Milo (Draft check)",
        stewardBody: "Line-range anchoring holds across hunk collapses and theme switches. Ready for final review once keyboard shortcut docs land.",
      },
    ],
    check1Label: "Rust fmt & clippy",
    check1Val: "Passed · 1m 14s",
    check2Label: "Desktop & Mobile",
    check2Val: "Passed · 4m 38s",
    check3Label: "Steward Guardrail",
    check3Val: "Human merge gate",
    branchLocal: "Local branches",
    branchRemote: "Remotes",
    graphTitle: "Commit topology · Local Git",
    graphHint: "gh CLI · Authenticated",
    commits: [
      { lane: 0, color: "#00c950", ref: "main", msg: "chore(release): prepare v0.2.0 manifest & notes", sha: "8f42c1a", time: "22m ago" },
      { lane: 1, color: "#4ca5ff", ref: "feat/bot-saygo", msg: "feat(bot): animated 3-card translucent subtitles", sha: "4d91e0b", time: "2h ago" },
      { lane: 1, color: "#4ca5ff", ref: "", msg: "feat(speech): SenseVoice Small + Silero VAD offline pipeline", sha: "2b80f7c", time: "4h ago" },
      { lane: 2, color: "#ff951c", ref: "feat/project-port", msg: "feat(port): resumable chunks & remote wipe receipts", sha: "9c17a4e", time: "6h ago" },
      { lane: 0, color: "#00c950", ref: "origin/main", msg: "perf(remote): binary relay framing & deflate negotiation", sha: "1e65d90", time: "Yesterday" },
    ],
    autoTitle: "Repo Steward Console",
    autoSub: "Autonomous watcher bound to Milo · Balanced preset",
    autoKv: [
      ["Autonomy preset", "Balanced (Proactive review, human merge gate)"],
      ["Watch scope", "All repository events (Contributor mode supported)"],
      ["Policy file", ".vibex/steward.yml · Loaded"],
      ["Inbound webhook", "POST /webhooks/github · HMAC verified"],
      ["Budget & workers", "2 concurrent workers · 400k tokens/day"],
      ["Hard invariant", "Auto-approve & unapproved merge forbidden"],
    ],
    offerHead: "Pending human offer · PR #418",
    offerBody: "linux-arm64 shard stalled for 14m waiting for runner lease. Ready to trigger targeted failed-job rerun once approved.",
    offerApprove: "Approve rerun",
    offerDismiss: "Dismiss",
    runsHead: "Recent Steward audit runs",
    runs: [
      ["PR #418 · Deep multi-model review", "14 files · 0 blockers", "12m ago"],
      ["PR #415 · Remote v2 compatibility check", "412/412 tests green", "2h ago"],
      ["Run #892 · CI flake classifier", "Marked runner stall", "3h ago"],
    ],
  },
  zh: {
    repo: "vibex-ai/vibex",
    stewardName: "橘子",
    newBtn: "新建",
    tabs: {
      prs: "PRs",
      issues: "Issues",
      ci: "CI 运行",
      releases: "发布",
      projects: "看板",
      branches: "分支图",
      automation: "自动化",
    },
    searchPlaceholder: "搜索标题、作者或 #编号",
    states: ["开放", "已合并", "已关闭", "全部"],
    mergeBtn: "合并",
    previewBtn: "预览",
    subtabs: ["概览", "检查 (12)", "文件 (14)"],
    prs: [
      {
        num: "#418",
        title: "feat(bot): SayGo 悬浮字幕与离线语音转写",
        branch: "feat/bot-saygo",
        author: "peatboy · 2 小时前 · +412 −88",
        badge: "CI 12/12",
        badgeOk: true,
        summaryTitle: "变更说明",
        summary: "新增无边框 68px SayGo 悬浮伴随形象、3 层半透明浮动字幕、SenseVoice Small + Silero VAD 本地离线转写，以及 CoOp 物理输入自动礼让。",
        stewardHead: "Repo Steward · 橘子（多模型专家深度评审）",
        stewardBody: "已完成 crates/vibex-bot-ui 与 crates/speech 共 14 个文件审阅：离线模型自动下载与延迟录音状态机无竞态，未发现阻塞性回归。合并操作始终受人工审批门禁保护。",
      },
      {
        num: "#415",
        title: "perf(remote): Remote v2 二进制中继帧与压缩",
        branch: "perf/remote-v2-frames",
        author: "peatboy · 5 小时前 · +289 −104",
        badge: "已评审",
        badgeOk: true,
        summaryTitle: "变更说明",
        summary: "引入可协商的 relay_binary_v1 与 frame_deflate_v1 帧压缩，对 v0.1.17 旧客户端安全回退 JSON 帧并约束 512 KiB 分片边界。",
        stewardHead: "Repo Steward · 橘子（协议兼容性验证通过）",
        stewardBody: "全部 412 项远端传输与向下兼容压测在 linux-arm64 与 macos-arm64 全绿，载荷体积压缩 58%。",
      },
      {
        num: "#412",
        title: "feat(git): 行内 Diff 评审批注直派 Agent",
        branch: "feat/git-inline-review",
        author: "peatboy · 1 天前 · +194 −42",
        badge: "草稿",
        badgeOk: false,
        summaryTitle: "变更说明",
        summary: "支持在 Diff 变更行直接添加行内评审批注，并将审阅集合一键派发给当前 Agent 回合自动修复。",
        stewardHead: "Repo Steward · 橘子（草稿检查）",
        stewardBody: "行号锚定在折叠区块与明暗主题切换下保持稳定，补全快捷键文档后即可转正评审。",
      },
    ],
    check1Label: "Rust 格式与检查",
    check1Val: "通过 · 1m 14s",
    check2Label: "桌面端与移动端构建",
    check2Val: "通过 · 4m 38s",
    check3Label: "Steward 安全护栏",
    check3Val: "人工确认方可合并",
    branchLocal: "本地分支",
    branchRemote: "远端引用",
    graphTitle: "提交拓扑图 · 本地 Git",
    graphHint: "gh CLI · 已复用本机登录",
    commits: [
      { lane: 0, color: "#00c950", ref: "main", msg: "chore(release): 准备 v0.2.0 发布清单与说明", sha: "8f42c1a", time: "22 分钟前" },
      { lane: 1, color: "#4ca5ff", ref: "feat/bot-saygo", msg: "feat(bot): 3 层半透明深度渐变悬浮字幕", sha: "4d91e0b", time: "2 小时前" },
      { lane: 1, color: "#4ca5ff", ref: "", msg: "feat(speech): SenseVoice Small + Silero VAD 离线管线", sha: "2b80f7c", time: "4 小时前" },
      { lane: 2, color: "#ff951c", ref: "feat/project-port", msg: "feat(port): 断点续传分片与远端擦除回执", sha: "9c17a4e", time: "6 小时前" },
      { lane: 0, color: "#00c950", ref: "origin/main", msg: "perf(remote): 二进制中继帧与压缩协商", sha: "1e65d90", time: "昨天" },
    ],
    autoTitle: "Repo Steward 控制台",
    autoSub: "绑定橘子自动值守 · Balanced 平衡预设",
    autoKv: [
      ["自治预设", "Balanced（主动评审，合并严格人工确认）"],
      ["关注范围", "全部仓库事件（支持贡献者 AuthoredByMe 模式）"],
      ["策略文件", ".vibex/steward.yml · 已加载"],
      ["入站 Webhook", "POST /webhooks/github · HMAC 验签通过"],
      ["预算与并发", "2 个并发 Worker · 400k tokens/日"],
      ["硬性护栏", "严禁自动批准或未经确认合并 PR"],
    ],
    offerHead: "待人工确认提案 · PR #418",
    offerBody: "检测到 linux-arm64 分片已等待 runner 心跳 14 分钟，批准后即可定向重跑失败分片。",
    offerApprove: "批准重跑",
    offerDismiss: "忽略",
    runsHead: "近期 Steward 审计记录",
    runs: [
      ["PR #418 · 多模型深度评审", "14 个文件 · 0 阻塞项", "12 分钟前"],
      ["PR #415 · Remote v2 兼容验证", "412/412 测试全绿", "2 小时前"],
      ["运行 #892 · CI 抖动分类器", "已归类为 runner 卡死", "3 小时前"],
    ],
  },
};

let repoHubTab = "prs";
let repoHubPrIndex = 0;

function renderRepoHubCommitGraphSvg(commit, idx, total) {
  const x = [16, 38, 60];
  const cx = x[commit.lane] ?? 16;
  const topLine = idx > 0 ? `<line x1="16" y1="0" x2="16" y2="44" stroke="#00c950" stroke-opacity="0.45" stroke-width="2" />` : `<line x1="16" y1="22" x2="16" y2="44" stroke="#00c950" stroke-opacity="0.45" stroke-width="2" />`;
  let extra = "";
  if (idx === 1) {
    extra = `<path d="M 16 0 C 16 14 38 10 38 22 L 38 44" fill="none" stroke="#4ca5ff" stroke-width="2" />`;
  } else if (idx === 2) {
    extra = `<path d="M 38 0 L 38 22 C 38 34 16 32 16 44" fill="none" stroke="#4ca5ff" stroke-width="2" />`;
  } else if (idx === 3) {
    extra = `<path d="M 16 0 C 16 12 60 12 60 22 C 60 32 16 32 16 44" fill="none" stroke="#ff951c" stroke-width="2" />`;
  } else if (idx === total - 1) {
    extra = "";
  }
  return `
    <svg width="76" height="44" viewBox="0 0 76 44" aria-hidden="true">
      ${topLine}
      ${extra}
      <circle cx="${cx}" cy="22" r="4.5" fill="${commit.color}" stroke="var(--vx-card)" stroke-width="2" />
    </svg>
  `;
}

function renderRepoHubPanel(tabKey = repoHubTab) {
  repoHubTab = ["prs", "branches", "automation"].includes(tabKey) ? tabKey : "prs";
  const host = desktopShowcase?.querySelector("[data-repohub-root]");
  if (!host) return;
  destroyBotAvatars(host);
  const c = REPOHUB_COPY[currentLanguage] ?? REPOHUB_COPY.en;
  const activePr = c.prs[repoHubPrIndex] ?? c.prs[0];

  let bodyHtml = "";
  if (repoHubTab === "prs") {
    bodyHtml = `
      <div class="vx-rh-master-detail">
        <div class="vx-rh-master">
          <div class="vx-rh-master-controls">
            <div class="vx-rh-search"><i data-lucide="search"></i><span>${c.searchPlaceholder}</span></div>
            <div class="vx-rh-state-seg">
              ${c.states.map((label, i) => `<span${i === 0 ? ' class="is-active"' : ""}>${label}</span>`).join("")}
            </div>
          </div>
          <div class="vx-rh-pr-list">
            ${c.prs
              .map(
                (pr, idx) => `
              <button class="vx-rh-pr-row${idx === repoHubPrIndex ? " is-selected" : ""}" type="button" data-rh-pr="${idx}">
                <div class="vx-rh-pr-top"><i data-lucide="git-pull-request"></i><span>${pr.num} ${pr.title}</span></div>
                <div class="vx-rh-pr-meta"><span>${pr.author}</span><span class="vx-rh-badge${pr.badgeOk ? " is-green" : ""}">${pr.badge}</span></div>
              </button>
            `,
              )
              .join("")}
          </div>
        </div>
        <div class="vx-rh-detail">
          <div class="vx-rh-detail-head">
            <div class="vx-rh-detail-title">
              <h4>${activePr.title}<span>${activePr.num}</span></h4>
              <div class="vx-rh-detail-branch">
                <span class="vx-rh-badge is-green">${c.states[0]}</span>
                <code>${activePr.branch}</code>
                <span>→</span>
                <code>main</code>
              </div>
            </div>
            <div class="vx-rh-detail-actions">
              <button class="vx-rh-btn is-primary" type="button"><i data-lucide="git-merge"></i><span>${c.mergeBtn}</span></button>
              <button class="vx-rh-btn" type="button"><i data-lucide="eye"></i><span>${c.previewBtn}</span></button>
              <button class="vx-rh-btn" type="button" aria-label="More"><i data-lucide="ellipsis"></i></button>
            </div>
          </div>
          <div class="vx-rh-subtabs">
            ${c.subtabs.map((s, i) => `<span${i === 0 ? ' class="is-active"' : ""}>${s}</span>`).join("")}
          </div>
          <div class="vx-rh-detail-body">
            <div class="vx-rh-md-plate">
              <strong>${activePr.summaryTitle}</strong>
              ${activePr.summary}
            </div>
            <div class="vx-rh-steward-card">
              <div class="vx-rh-steward-head">
                ${botAvatarSlot("preset-kitty", { color: "amber", size: 26, state: "idle", mood: "happy", depth: 6 })}
                <span>${activePr.stewardHead}</span>
              </div>
              <p>${activePr.stewardBody}</p>
            </div>
            <div class="vx-rh-checks">
              <div class="vx-rh-check"><small>${c.check1Label}</small><strong>${c.check1Val}</strong></div>
              <div class="vx-rh-check"><small>${c.check2Label}</small><strong>${c.check2Val}</strong></div>
              <div class="vx-rh-check"><small>${c.check3Label}</small><strong>${c.check3Val}</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (repoHubTab === "branches") {
    bodyHtml = `
      <div class="vx-rh-branches-split">
        <div class="vx-rh-branch-side">
          <div class="vx-rh-branch-sec">${c.branchLocal}</div>
          <div class="vx-rh-branch-item is-selected"><i data-lucide="git-branch"></i><code>main</code><span>HEAD</span></div>
          <div class="vx-rh-branch-item"><i data-lucide="git-branch"></i><code>feat/bot-saygo</code><span>+14</span></div>
          <div class="vx-rh-branch-item"><i data-lucide="git-branch"></i><code>feat/project-port</code><span>+9</span></div>
          <div class="vx-rh-branch-sec">${c.branchRemote}</div>
          <div class="vx-rh-branch-item"><i data-lucide="globe"></i><code>origin/main</code><span>synced</span></div>
        </div>
        <div class="vx-rh-graph-pane">
          <div class="vx-rh-graph-title">
            <span>${c.graphTitle}</span>
            <span class="vx-rh-badge is-green">${c.graphHint}</span>
          </div>
          <div class="vx-rh-graph-list">
            ${c.commits
              .map(
                (cm, idx) => `
              <div class="vx-rh-graph-row">
                ${renderRepoHubCommitGraphSvg(cm, idx, c.commits.length)}
                <div class="vx-rh-graph-msg">
                  ${cm.ref ? `<span class="vx-rh-ref-tag" style="background:${cm.color}">${cm.ref}</span>` : ""}
                  <span>${cm.msg}</span>
                </div>
                <span class="vx-rh-sha">${cm.sha}</span>
                <span class="vx-rh-time">${cm.time}</span>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="vx-rh-steward-split">
        <div class="vx-rh-steward-panel">
          <div class="vx-rh-steward-head">
            ${botAvatarSlot("preset-kitty", { color: "amber", size: 38, state: "working", mood: "happy", depth: 6 })}
            <div>
              <strong>${c.autoTitle}</strong>
              <div style="font-size:11px;color:var(--vx-muted-fg);font-weight:400">${c.autoSub}</div>
            </div>
            <span class="vx-rh-badge is-green" style="margin-left:auto">Online</span>
          </div>
          ${c.autoKv.map(([k, v]) => `<div class="vx-rh-kv"><span>${k}</span><strong>${v}</strong></div>`).join("")}
        </div>
        <div class="vx-rh-steward-panel">
          <div class="vx-rh-offer-card">
            <strong>${c.offerHead}</strong>
            <p>${c.offerBody}</p>
            <div class="vx-rh-detail-actions" style="margin-top:10px">
              <button class="vx-rh-btn is-primary" type="button"><i data-lucide="check"></i><span>${c.offerApprove}</span></button>
              <button class="vx-rh-btn" type="button">${c.offerDismiss}</button>
            </div>
          </div>
          <div style="font-size:11.5px;font-weight:600;color:var(--vx-muted-fg);margin-top:4px">${c.runsHead}</div>
          ${c.runs
            .map(
              ([title, sub, time]) => `
            <div class="vx-rh-kv">
              <div><strong>${title}</strong><div style="font-size:10.5px;color:var(--vx-muted-fg)">${sub}</div></div>
              <span>${time}</span>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>
    `;
  }

  host.innerHTML = `
    <div class="vx-rh-topbar">
      <div class="vx-rh-scope">
        <i data-lucide="git-branch"></i>
        <span>${c.repo}</span>
        <i data-lucide="chevron-down"></i>
      </div>
      <div class="vx-rh-pill-strip" role="tablist">
        <button class="${repoHubTab === "prs" ? "is-active" : ""}" type="button" data-rh-tab="prs"><i data-lucide="git-pull-request"></i><span>${c.tabs.prs}</span><b>3</b></button>
        <button type="button" data-rh-tab="prs"><i data-lucide="circle-dot"></i><span>${c.tabs.issues}</span><b>12</b></button>
        <button type="button" data-rh-tab="branches"><i data-lucide="play"></i><span>${c.tabs.ci}</span></button>
        <button type="button" data-rh-tab="branches"><i data-lucide="tag"></i><span>${c.tabs.releases}</span></button>
        <button type="button" data-rh-tab="prs"><i data-lucide="layout-dashboard"></i><span>${c.tabs.projects}</span></button>
        <button class="${repoHubTab === "branches" ? "is-active" : ""}" type="button" data-rh-tab="branches"><i data-lucide="git-branch"></i><span>${c.tabs.branches}</span></button>
        <button class="${repoHubTab === "automation" ? "is-active" : ""}" type="button" data-rh-tab="automation"><i data-lucide="bot"></i><span>${c.tabs.automation}</span></button>
      </div>
      <div class="vx-rh-right-tools">
        <button class="vx-rh-steward-pill" type="button" data-rh-tab="automation">
          ${botAvatarSlot("preset-kitty", { color: "amber", size: 22, state: "idle", depth: 5 })}
          <span>${c.stewardName}</span>
          <span class="vx-rh-steward-dot"></span>
        </button>
        <button class="vx-rh-new-btn" type="button"><i data-lucide="plus"></i><span>${c.newBtn}</span></button>
      </div>
    </div>
    <div class="vx-rh-body">${bodyHtml}</div>
  `;
  hydrateBotAvatars(host, { reducedMotion: prefersReducedMotion });
  renderIcons();
}

desktopShowcase?.addEventListener("click", (event) => {
  const rhPr = event.target.closest("[data-rh-pr]");
  if (rhPr) {
    repoHubPrIndex = Number(rhPr.dataset.rhPr) || 0;
    renderRepoHubPanel("prs");
    return;
  }
  const rhTab = event.target.closest("[data-rh-tab]");
  if (rhTab) {
    renderRepoHubPanel(rhTab.dataset.rhTab);
  }
});

function startRepoHubDemo() {
  if (!desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  const shell = desktopShowcase.querySelector("[data-desktop-shell]");
  shell?.classList.add("is-fullpage");
  shell?.classList.remove("is-rail-collapsed");
  setPreviewOpen(false);
  setActivePanel("repohub");
  syncSessionTitle(false);
  renderRepoHubPanel("prs");
  const gen = scriptGeneration;
  if (prefersReducedMotion) return;
  script.running = true;
  (async () => {
    const alive = () => gen === scriptGeneration;
    await scriptSleep(4200); if (!alive()) return;
    renderRepoHubPanel("branches");
    await scriptSleep(3600); if (!alive()) return;
    renderRepoHubPanel("automation");
    await scriptSleep(4000); if (!alive()) return;
    script.running = false;
  })();
}

function startUsageDemo() {
  if (!desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  clearDemoSessionRow();
  resetProjectCount();
  resetHomeComposer();
  const shell = desktopShowcase.querySelector("[data-desktop-shell]");
  shell?.classList.add("is-fullpage");
  shell?.classList.remove("is-rail-collapsed");
  setPreviewOpen(false);
  setActivePanel("usage");
  syncSessionTitle(false);
  resetUsageState();
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    applyUsageAgent("codex");
    syncUsageAgentLabel();
    return;
  }
  script.running = true;
  runUsageDemo(gen);
}

async function runUsageDemo(gen) {
  const alive = () => gen === scriptGeneration;
  await scriptSleep(1300); if (!alive()) return;

  // The Agent filter opens its dropdown.
  const menu = desktopShowcase.querySelector("[data-usage-menu]");
  const filter = desktopShowcase.querySelector('[data-usage-filter="agent"]');
  menu?.removeAttribute("hidden");
  filter?.setAttribute("aria-expanded", "true");
  await scriptSleep(1500); if (!alive()) return;

  // Codex is picked; the menu closes and every stat (metrics, bars, composition) swaps over.
  applyUsageAgent("codex");
  syncUsageAgentLabel();
  menu?.setAttribute("hidden", "");
  filter?.setAttribute("aria-expanded", "false");
  await scriptSleep(2400); if (!alive()) return;

  // Trend tabs: the Heatmap view swaps the chart for the activity grid.
  pulseNode(desktopShowcase.querySelector('[data-usage-view="heatmap"]'));
  setUsageView("heatmap");
  await scriptSleep(2200); if (!alive()) return;

  // Ranked breakdown toggles to Agents and Subscription Quotas expands to All (5).
  pulseNode(desktopShowcase.querySelector('[data-ranked-tab="agents"]'));
  setRankedTab("agents");
  await scriptSleep(1600); if (!alive()) return;
  pulseNode(desktopShowcase.querySelector('[data-quota-scope="all"]'));
  setQuotaScope("all");
  await scriptSleep(2200); if (!alive()) return;

  // Back to the trend chart & active quotas before the demo hands over.
  pulseNode(desktopShowcase.querySelector('[data-usage-view="bars"]'));
  setUsageView("bars");
  setRankedTab("models");
  setQuotaScope("active");
  await scriptSleep(1600); if (!alive()) return;
  script.running = false;
}

// ---------------------------------------------------------------------------
// Phone Control demo: Desktop and Mobile sit in the exact same session,
// streaming in lockstep. Desktop invokes Phone-virtual-screen MCP tools, the
// Android VScreenOverlay floating window appears over the mobile app to show
// live taps & swipes, Desktop renders the 1:1 MCP timeline + phone frame cards
// (timeline_activity.rs / timeline_phone.rs), then the overlay closes and both
// devices settle on the final summary.
// ---------------------------------------------------------------------------
const PHONE_CONTROL_COPY = {
  en: {
    sessionTitle: "Check tomorrow's schedule & add release sync",
    user: "Check tomorrow's schedule on my phone and add a 10:30 AM \"Vibex v0.5 Release Sync\" with a 15m reminder.",
    userTime: "09:41",
    workingFor: (s) => `Working ${s}s`,
    workedFor: "Worked for 38s",
    phaseWorking: "Working",
    phasePhone: "Controlling phone",
    phaseDone: "Completed",
    toolCalls: (n) => `${n} tool ${n === 1 ? "call" : "calls"}`,
    reasoning: "Checking the paired phone virtual screen, reading tomorrow's calendar, then creating the 10:30 AM release sync.",
    mcpAction: "MCP",
    screenAction: "Screen",
    tapAction: "Tap",
    swipeAction: "Swipe",
    devTarget: "Phone-virtual-screen · phone_list_devices",
    devMeta: "Pixel 9 Pro · virtual screen ready",
    launchTarget: "Phone-virtual-screen · phone_launch_app",
    launchMeta: "Calendar (com.google.android.calendar)",
    observeTarget: "(Phone-virtual-screen · phone_observe)",
    actTarget: "(Phone-virtual-screen · phone_act)",
    endTarget: "Phone-virtual-screen · phone_session_end",
    endMeta: "Virtual screen closed",
    mobileObserve: "Observed tomorrow's schedule",
    mobileTapAdd: "Tapped + New event",
    mobileSwipe: "Set 10:30 AM & 15m reminder",
    mobileTapSave: "Tapped Save",
    calHeader: "Tomorrow · Thu",
    calEv1Time: "09:00",
    calEv1Title: "Design review",
    calEv2Time: "14:00",
    calEv2Title: "Infra sync",
    calNewTime: "10:30",
    calNewTitle: "Vibex v0.5 Release Sync",
    calNewTitleHeader: "New event",
    calSave: "Save",
    calTimeSlot: "10:30 – 11:00",
    calReminder: "15 min before",
    answerLead: "Tomorrow's calendar has been checked and updated on Pixel 9 Pro:",
    answerBullets: [
      "Existing events: 09:00 Design review, 14:00 Infra sync (10:30 slot was open).",
      "Added 10:30 – 11:00 Vibex v0.5 Release Sync with a 15-minute reminder.",
      "Closed the virtual screen session once the saved event was confirmed.",
    ],
    mobileAnswer: "Checked tomorrow's schedule (09:00 Design review, 14:00 Infra sync) and added 10:30 Vibex v0.5 Release Sync with a 15m reminder. Virtual screen closed.",
    attribution: "Agent account · gpt-6-astra",
  },
  zh: {
    sessionTitle: "查看明日日程并添加发版同步会",
    user: "看下我手机明天的日程，在上午 10:30 加一个「Vibex v0.5 发版同步」，提前 15 分钟提醒。",
    userTime: "09:41",
    workingFor: (s) => `正在工作 ${s}s`,
    workedFor: "工作了 38s",
    phaseWorking: "运行中",
    phasePhone: "正在控制手机",
    phaseDone: "已完成",
    toolCalls: (n) => `${n} 次工具调用`,
    reasoning: "先检查已配对手机的副屏状态，打开日历读取明日安排，再创建 10:30 的发版同步会并设置提醒。",
    mcpAction: "MCP",
    screenAction: "画面",
    tapAction: "点击",
    swipeAction: "滑动",
    devTarget: "Phone-virtual-screen · phone_list_devices",
    devMeta: "Pixel 9 Pro · 虚拟副屏就绪",
    launchTarget: "Phone-virtual-screen · phone_launch_app",
    launchMeta: "日历 (com.google.android.calendar)",
    observeTarget: "(Phone-virtual-screen · phone_observe)",
    actTarget: "(Phone-virtual-screen · phone_act)",
    endTarget: "Phone-virtual-screen · phone_session_end",
    endMeta: "已关闭虚拟副屏",
    mobileObserve: "读取明日日程列表",
    mobileTapAdd: "点击新建日程按钮",
    mobileSwipe: "填写 10:30 并开启 15 分钟提醒",
    mobileTapSave: "点击保存",
    calHeader: "明天 · 周四",
    calEv1Time: "09:00",
    calEv1Title: "设计评审",
    calEv2Time: "14:00",
    calEv2Title: "基础设施同步",
    calNewTime: "10:30",
    calNewTitle: "Vibex v0.5 发版同步",
    calNewTitleHeader: "新建日程",
    calSave: "保存",
    calTimeSlot: "10:30 – 11:00",
    calReminder: "提前 15 分钟",
    answerLead: "已在 Pixel 9 Pro 上核对明日日程并完成添加：",
    answerBullets: [
      "原有日程：09:00 设计评审、14:00 基础设施同步，10:30 时段空闲。",
      "已新增 10:30 – 11:00「Vibex v0.5 发版同步」，并开启提前 15 分钟提醒。",
      "确认保存成功后已自动关闭手机虚拟副屏。",
    ],
    mobileAnswer: "已核对明日日程（09:00 设计评审、14:00 基础设施同步），新增 10:30「Vibex v0.5 发版同步」并设 15 分钟提醒，虚拟副屏已关闭。",
    attribution: "Agent 账户 · gpt-6-astra",
  },
};
const phoneControlCopy = () => PHONE_CONTROL_COPY[currentLanguage] ?? PHONE_CONTROL_COPY.en;

function vscreenCalendarMarkup(mode, c) {
  if (mode === "editor" || mode === "editor-filled") {
    const filled = mode === "editor-filled";
    return `
      <div class="vx-cal-screen is-editor">
        <div class="vx-cal-top">
          <span class="vx-cal-close">×</span>
          <span class="vx-cal-top-title">${c.calNewTitleHeader}</span>
          <span class="vx-cal-save">${c.calSave}</span>
        </div>
        <div class="vx-cal-field ${filled ? "is-filled" : ""}">${filled ? c.calNewTitle : ""}</div>
        <div class="vx-cal-row">
          <span class="vx-cal-dot is-blue"></span>
          <span>${c.calHeader} · ${c.calTimeSlot}</span>
        </div>
        <div class="vx-cal-row ${filled ? "is-highlight" : ""}">
          <span class="vx-cal-dot is-amber"></span>
          <span>${c.calReminder}</span>
          <span class="vx-cal-toggle ${filled ? "is-on" : ""}"></span>
        </div>
      </div>`;
  }
  const hasNew = mode === "saved";
  return `
    <div class="vx-cal-screen">
      <div class="vx-cal-top">
        <span class="vx-cal-top-title">${c.calHeader}</span>
        <span class="vx-cal-badge">${hasNew ? "3" : "2"}</span>
      </div>
      <div class="vx-cal-list">
        <div class="vx-cal-event is-sky">
          <small>${c.calEv1Time}</small>
          <strong>${c.calEv1Title}</strong>
        </div>
        ${hasNew ? `
        <div class="vx-cal-event is-added">
          <small>${c.calNewTime}</small>
          <strong>${c.calNewTitle}</strong>
        </div>` : ""}
        <div class="vx-cal-event is-violet">
          <small>${c.calEv2Time}</small>
          <strong>${c.calEv2Title}</strong>
        </div>
      </div>
      <span class="vx-cal-fab">+</span>
    </div>`;
}

// 1:1 Desktop timeline_phone.rs frame card: screenshot + blue tap dot or
// dotted swipe trail (DOT = 14px, trail dots 6px spaced along path).
function desktopPhoneFrameCardHtml(screenMode, gesture, c) {
  let overlay = "";
  if (gesture?.kind === "tap") {
    overlay = `<span class="vx-gesture-tap" style="left:${gesture.x}%;top:${gesture.y}%"></span>`;
  } else if (gesture?.kind === "swipe") {
    const steps = 4;
    const dots = [];
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps;
      const dx = gesture.x1 + (gesture.x2 - gesture.x1) * t;
      const dy = gesture.y1 + (gesture.y2 - gesture.y1) * t;
      dots.push(`<span class="vx-gesture-trail" style="left:${dx}%;top:${dy}%"></span>`);
    }
    overlay = `
      <span class="vx-gesture-start" style="left:${gesture.x1}%;top:${gesture.y1}%"></span>
      ${dots.join("")}
      <span class="vx-gesture-tap" style="left:${gesture.x2}%;top:${gesture.y2}%"></span>`;
  }
  return `
    <div class="vx-phone-frame-card">
      <div class="vx-phone-frame-inner">
        ${vscreenCalendarMarkup(screenMode, c)}
        ${overlay}
      </div>
    </div>`;
}

function desktopMcpRailRowHtml({ icon, action, target, meta, live = false, frameHtml = "" }) {
  return `
    <div class="vx-mcp-row ${live ? "is-live" : ""} ${frameHtml ? "has-frame" : ""}">
      <span class="vx-mcp-rail"><i data-lucide="${icon}"></i></span>
      <div class="vx-mcp-main">
        <div class="vx-mcp-head">
          <span class="vx-mcp-action">${action}</span>
          <span class="vx-mcp-target">${target}</span>
          ${meta ? `<span class="vx-mcp-meta">${meta}</span>` : ""}
          ${frameHtml ? `<i class="vx-mcp-chev" data-lucide="chevron-down"></i>` : ""}
        </div>
        ${frameHtml}
      </div>
    </div>`;
}

function mobileSyncedStepHtml({ icon, action, target, live = false }) {
  return `
    <div class="iphone-step ${live ? "is-live" : ""}">
      <span class="iphone-step-rail"><i data-lucide="${icon}"></i></span>
      <div class="iphone-step-body">
        ${action ? `<span class="iphone-activity-action">${action}</span>` : ""}
        <span class="iphone-activity-target">${target}</span>
      </div>
    </div>`;
}

function setVScreenState(stage, { visible, mode = "thinking", screen = "agenda", fx = "" }, c) {
  const overlay = stage.querySelector("[data-vscreen-overlay]");
  const app = stage.querySelector("[data-vscreen-app]");
  const fxEl = stage.querySelector("[data-vscreen-fx]");
  if (!overlay) return;
  if (!visible) {
    overlay.classList.add("is-closing");
    overlay.classList.remove("is-open");
    script.timers.push(window.setTimeout(() => {
      if (overlay.classList.contains("is-closing")) {
        overlay.hidden = true;
        overlay.classList.remove("is-closing");
      }
    }, 240));
    return;
  }
  overlay.classList.remove("is-closing");
  overlay.hidden = false;
  overlay.classList.toggle("is-active", mode === "active");
  overlay.classList.toggle("is-thinking", mode === "thinking");
  if (app) app.innerHTML = vscreenCalendarMarkup(screen, c);
  if (fxEl) fxEl.innerHTML = fx;
  // Trigger open animation cleanly on next frame.
  window.requestAnimationFrame(() => overlay.classList.add("is-open"));
}

function scrollToBottom(el) {
  if (!el) return;
  el.scrollTop = el.scrollHeight;
}

function syncPhoneControlRunning(stage, running, { phase, elapsed, tools } = {}, c) {
  const row = stage.querySelector("[data-pc-session-row]");
  const strip = stage.querySelector("[data-pc-strip]");
  const phaseEl = stage.querySelector("[data-pc-strip-phase]");
  const elapsedEl = stage.querySelector("[data-pc-strip-elapsed]");
  const toolsEl = stage.querySelector("[data-pc-strip-tools]");
  const deskSend = stage.querySelector("[data-pc-desktop-send]");
  const mobMark = stage.querySelector("[data-pc-mobile-mark]");
  const mobSend = stage.querySelector("[data-pc-mobile-send]");
  row?.classList.toggle("is-running", running);
  strip?.classList.toggle("is-idle", !running);
  if (phaseEl && phase) phaseEl.textContent = phase;
  if (elapsedEl && elapsed != null) elapsedEl.textContent = `${elapsed}s`;
  if (toolsEl && tools != null) toolsEl.textContent = c.toolCalls(tools);
  deskSend?.classList.toggle("is-running", running);
  mobMark?.classList.toggle("is-running", running);
  mobSend?.classList.toggle("is-running", running);
}

function renderPhoneControlSettled(stage, c) {
  const desktopTl = stage.querySelector("[data-pc-desktop-timeline]");
  const mobileTl = stage.querySelector("[data-pc-mobile-thread]");
  const overlay = stage.querySelector("[data-vscreen-overlay]");
  if (overlay) {
    overlay.hidden = true;
    overlay.classList.remove("is-open", "is-closing", "is-active", "is-thinking");
  }
  if (desktopTl) {
    desktopTl.innerHTML = `
      <div class="vx-user-row"><div class="vx-user-bubble">${c.user}</div></div>
      <div class="vx-turn">
        <div class="vx-turn-head">
          <div class="vx-turn-headline">
            <span class="vx-turn-agent"><img src=${openaiLight} alt="" /></span>
            <button class="vx-turn-toggle" type="button"><span>${c.workedFor}</span><i data-lucide="chevron-down"></i></button>
          </div>
          <span class="vx-turn-runtime">${c.attribution}</span>
        </div>
        <div class="vx-mcp-timeline">
          ${desktopMcpRailRowHtml({ icon: "brain", action: "", target: c.reasoning })}
          ${desktopMcpRailRowHtml({ icon: "plug-zap", action: c.mcpAction, target: c.devTarget, meta: c.devMeta })}
          ${desktopMcpRailRowHtml({ icon: "plug-zap", action: c.mcpAction, target: c.launchTarget, meta: c.launchMeta })}
          ${desktopMcpRailRowHtml({
            icon: "zap",
            action: c.tapAction,
            target: c.actTarget,
            frameHtml: desktopPhoneFrameCardHtml("agenda", { kind: "tap", x: 84, y: 83 }, c),
          })}
          ${desktopMcpRailRowHtml({
            icon: "zap",
            action: c.swipeAction,
            target: c.actTarget,
            frameHtml: desktopPhoneFrameCardHtml("editor-filled", { kind: "swipe", x1: 52, y1: 72, x2: 52, y2: 40 }, c),
          })}
          ${desktopMcpRailRowHtml({ icon: "plug-zap", action: c.mcpAction, target: c.endTarget, meta: c.endMeta })}
        </div>
        <div class="vx-answer">
          <p>${c.answerLead}</p>
          <ul>${c.answerBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        </div>
      </div>`;
  }
  if (mobileTl) {
    mobileTl.innerHTML = `
      <div class="iphone-user">
        <span class="iphone-user-time">${c.userTime}</span>
        <div class="iphone-msg-wrap">
          <div class="iphone-msg is-user"><p>${c.user}</p></div>
          <span class="iphone-user-reaction" aria-hidden="true">👀</span>
        </div>
      </div>
      <div class="iphone-steps">
        <div class="iphone-step">
          <span class="iphone-step-rail"><img src=${openaiLight} alt="" /></span>
          <div class="iphone-step-body"><span class="iphone-turn-label">${c.workedFor}</span></div>
        </div>
        ${mobileSyncedStepHtml({ icon: "plug-zap", action: c.mcpAction, target: c.launchMeta })}
        ${mobileSyncedStepHtml({ icon: "zap", action: c.tapAction, target: c.mobileTapAdd })}
        ${mobileSyncedStepHtml({ icon: "zap", action: c.swipeAction, target: c.mobileSwipe })}
        ${mobileSyncedStepHtml({ icon: "plug-zap", action: c.mcpAction, target: c.endMeta })}
      </div>
      <div class="iphone-msg is-agent"><p>${c.mobileAnswer}</p></div>`;
  }
  syncPhoneControlRunning(stage, false, { phase: c.phaseDone, elapsed: 38, tools: 6 }, c);
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);
}

function startPhoneControlDemo() {
  if (!desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  showDualStage("phone");
  const scope = desktopApp ?? desktopShowcase;
  const stage = scope.querySelector('[data-dual-stage="phone"]');
  if (!stage) return;
  const c = phoneControlCopy();
  stage.querySelectorAll("[data-pc-desktop-title], [data-pc-session-name], [data-pc-mobile-title]").forEach((el) => {
    el.textContent = c.sessionTitle;
  });
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    renderPhoneControlSettled(stage, c);
    return;
  }
  script.running = true;
  runPhoneControlDemo(stage, gen, c);
}

async function runPhoneControlDemo(stage, gen, c) {
  const alive = () => gen === scriptGeneration;
  const desktopTl = stage.querySelector("[data-pc-desktop-timeline]");
  const mobileTl = stage.querySelector("[data-pc-mobile-thread]");
  const overlay = stage.querySelector("[data-vscreen-overlay]");
  if (!desktopTl || !mobileTl) return;

  if (overlay) {
    overlay.hidden = true;
    overlay.classList.remove("is-open", "is-closing", "is-active", "is-thinking");
  }

  // Beat 0: Both Desktop & Mobile sit in the same live session, starting generation in sync.
  desktopTl.innerHTML = `
    <div class="vx-user-row"><div class="vx-user-bubble">${c.user}</div></div>
    <div class="vx-turn">
      <div class="vx-turn-head">
        <div class="vx-turn-headline">
          <span class="vx-turn-agent"><img src=${openaiLight} alt="" /></span>
          <button class="vx-turn-toggle" type="button"><span data-pc-d-turn>${c.workingFor(1)}</span><i data-lucide="chevron-down"></i></button>
        </div>
        <span class="vx-turn-runtime">${c.attribution}</span>
      </div>
      <div class="vx-mcp-timeline" data-pc-d-steps></div>
      <div data-pc-d-answer></div>
    </div>`;

  mobileTl.innerHTML = `
    <div class="iphone-user">
      <span class="iphone-user-time">${c.userTime}</span>
      <div class="iphone-msg-wrap">
        <div class="iphone-msg is-user"><p>${c.user}</p></div>
        <span class="iphone-user-reaction" aria-hidden="true">👀</span>
      </div>
    </div>
    <div class="iphone-steps" data-pc-m-steps>
      <div class="iphone-step is-live">
        <span class="iphone-step-rail"><img src=${openaiLight} alt="" /></span>
        <div class="iphone-step-body"><span class="iphone-turn-label" data-pc-m-turn>${c.workingFor(1)}</span></div>
      </div>
    </div>
    <div data-pc-m-answer></div>`;

  renderIcons();
  syncPhoneControlRunning(stage, true, { phase: c.phaseWorking, elapsed: 1, tools: 0 }, c);

  const dSteps = desktopTl.querySelector("[data-pc-d-steps]");
  const mSteps = mobileTl.querySelector("[data-pc-m-steps]");
  const dTurn = desktopTl.querySelector("[data-pc-d-turn]");
  const mTurn = mobileTl.querySelector("[data-pc-m-turn]");

  const updateTick = (sec, tools, phase = c.phaseWorking) => {
    if (dTurn) dTurn.textContent = c.workingFor(sec);
    if (mTurn) mTurn.textContent = c.workingFor(sec);
    syncPhoneControlRunning(stage, true, { phase, elapsed: sec, tools }, c);
  };

  const clearLive = () => {
    dSteps?.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live"));
    mSteps?.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live"));
  };

  // Beat 1: Reasoning streams in lockstep on Desktop & Mobile.
  await scriptSleep(750); if (!alive()) return;
  updateTick(3, 0, c.phaseWorking);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({ icon: "brain", action: "", target: c.reasoning, live: true }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({ icon: "brain", action: "", target: c.reasoning, live: true }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 2: Desktop discovers paired phone via phone_list_devices.
  await scriptSleep(1200); if (!alive()) return;
  clearLive();
  updateTick(6, 1, c.phasePhone);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.devTarget,
    meta: c.devMeta,
    live: true,
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.devMeta,
    live: true,
  }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 3: phone_launch_app -> Android VScreenOverlay 副屏浮窗 pops up over mobile app!
  await scriptSleep(1250); if (!alive()) return;
  clearLive();
  updateTick(10, 2, c.phasePhone);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.launchTarget,
    meta: c.launchMeta,
    live: true,
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.launchMeta,
    live: true,
  }));
  setVScreenState(stage, { visible: true, mode: "thinking", screen: "agenda" }, c);
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 4: phone_observe -> Desktop renders 1:1 Screen frame card; overlay turns AI_ACTIVE blue.
  await scriptSleep(1450); if (!alive()) return;
  clearLive();
  updateTick(15, 3, c.phasePhone);
  setVScreenState(stage, { visible: true, mode: "active", screen: "agenda" }, c);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "zap",
    action: c.screenAction,
    target: c.observeTarget,
    live: true,
    frameHtml: desktopPhoneFrameCardHtml("agenda", null, c),
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "zap",
    action: c.screenAction,
    target: c.mobileObserve,
    live: true,
  }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 5: phone_act (Tap + FAB) -> blue ripple on 副屏浮窗 + Desktop Tap frame card!
  await scriptSleep(1800); if (!alive()) return;
  clearLive();
  updateTick(21, 4, c.phasePhone);
  setVScreenState(stage, {
    visible: true,
    mode: "active",
    screen: "agenda",
    fx: `<span class="vx-vscreen-ripple" style="left:84%;top:83%"></span>`,
  }, c);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "zap",
    action: c.tapAction,
    target: c.actTarget,
    live: true,
    frameHtml: desktopPhoneFrameCardHtml("agenda", { kind: "tap", x: 84, y: 83 }, c),
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "zap",
    action: c.tapAction,
    target: c.mobileTapAdd,
    live: true,
  }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  await scriptSleep(650); if (!alive()) return;
  setVScreenState(stage, { visible: true, mode: "active", screen: "editor" }, c);

  // Beat 6: phone_act (Fill & Swipe reminder) -> blue swipe trail on 副屏浮窗 + Desktop Swipe frame card!
  await scriptSleep(1300); if (!alive()) return;
  clearLive();
  updateTick(28, 5, c.phasePhone);
  setVScreenState(stage, {
    visible: true,
    mode: "active",
    screen: "editor-filled",
    fx: `<span class="vx-vscreen-swipe"></span>`,
  }, c);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "zap",
    action: c.swipeAction,
    target: c.actTarget,
    live: true,
    frameHtml: desktopPhoneFrameCardHtml("editor-filled", { kind: "swipe", x1: 52, y1: 72, x2: 52, y2: 40 }, c),
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "zap",
    action: c.swipeAction,
    target: c.mobileSwipe,
    live: true,
  }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 7: phone_act (Tap Save) -> blue ripple on Save -> Calendar updates with the new event!
  await scriptSleep(1800); if (!alive()) return;
  clearLive();
  updateTick(33, 6, c.phasePhone);
  setVScreenState(stage, {
    visible: true,
    mode: "active",
    screen: "editor-filled",
    fx: `<span class="vx-vscreen-ripple" style="left:84%;top:12%"></span>`,
  }, c);
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "zap",
    action: c.tapAction,
    target: c.mobileTapSave,
    live: true,
  }));
  renderIcons();
  scrollToBottom(mobileTl);

  await scriptSleep(650); if (!alive()) return;
  setVScreenState(stage, { visible: true, mode: "thinking", screen: "saved" }, c);

  // Beat 8: phone_session_end -> 副屏浮窗 disappears cleanly!
  await scriptSleep(1550); if (!alive()) return;
  clearLive();
  updateTick(36, 7, c.phaseWorking);
  setVScreenState(stage, { visible: false }, c);
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.endTarget,
    meta: c.endMeta,
  }));
  mSteps?.insertAdjacentHTML("beforeend", mobileSyncedStepHtml({
    icon: "plug-zap",
    action: c.mcpAction,
    target: c.endMeta,
  }));
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);

  // Beat 9: Session finishes and summarizes on both Desktop & Mobile!
  await scriptSleep(1100); if (!alive()) return;
  if (dTurn) dTurn.textContent = c.workedFor;
  if (mTurn) mTurn.textContent = c.workedFor;
  const dAnswer = desktopTl.querySelector("[data-pc-d-answer]");
  const mAnswer = mobileTl.querySelector("[data-pc-m-answer]");
  if (dAnswer) {
    dAnswer.innerHTML = `
      <div class="vx-answer">
        <p>${c.answerLead}</p>
        <ul>${c.answerBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>`;
  }
  if (mAnswer) {
    mAnswer.innerHTML = `<div class="iphone-msg is-agent"><p>${c.mobileAnswer}</p></div>`;
  }
  syncPhoneControlRunning(stage, false, { phase: c.phaseDone, elapsed: 38, tools: 7 }, c);
  renderIcons();
  scrollToBottom(desktopTl);
  scrollToBottom(mobileTl);
  await scriptSleep(3600); if (!alive()) return;
  script.running = false;
}

// ---------------------------------------------------------------------------
// External Control demo: Muse (external personal AI agent) controls Vibex
// Desktop via Operator MCP end-to-end — creating a session, dispatching a
// Claude Code task, approving a pending test permission remotely, and
// reporting the final diff & test summary back inside Muse.
// ---------------------------------------------------------------------------
const EXTERNAL_CONTROL_COPY = {
  en: {
    musePrior: "dev-home Vibex Operator MCP is online (127.0.0.1:8766 · 168 unified tools · 1 workspace, 8 sessions).",
    userPrompt: "Ask Vibex on dev-home to fix the flaky worktree merge test, approve the test command if needed, and report back.",
    sessionTitle: "Fix flaky worktree merge test",
    desktopPrompt: "Fix the flaky worktree merge test and verify with cargo test -p vibex-core worktree.",
    museDispatchLead: "Connected to Vibex on <code>dev-home</code>. Created a Claude Code session in <code>vibex</code> and sent the task:",
    museToolCreate: "vibex_create_session",
    museToolCreateArg: "vibex · Claude Code",
    museToolSend: "vibex_send_message",
    museToolSendArg: "prompt dispatched",
    museToolWait: "vibex_wait",
    museToolWaitArg: "watching turn events…",
    museApprovalNote: "Vibex paused for permission to run <code>cargo test -p vibex-core worktree</code>. Approving via <code>vibex_decide_approval</code>.",
    museToolApprove: "vibex_decide_approval",
    museToolApproveArg: "approved · run_command",
    museFinalLead: "Done on <code>dev-home</code> — Claude Code fixed the race in <code>crates/core/src/worktree.rs</code> by serializing checkout lock acquisition before merge replay.",
    museFinalResult: "<code>cargo test -p vibex-core worktree</code> → 14 passed, 0 failed · 2 files changed (+24 / -9).",
    idleSessionUser: "Summarize the timeline refactor state before we merge.",
    idleSessionAnswer: "Timeline replay is clean and ready; waiting for the next task.",
    workingFor: (s) => `Working ${s}s`,
    workedFor: "Worked for 41s",
    phaseIdle: "Idle",
    phaseWorking: "Working",
    phaseWaiting: "Waiting for approval",
    phaseDone: "Completed",
    toolCalls: (n) => `${n} tool ${n === 1 ? "call" : "calls"}`,
    reasoning: "Inspecting worktree merge lock ordering and reproducing the intermittent test failure.",
    readAction: "Read",
    editAction: "Edit",
    permTitle: "Run command",
    permCmdLabel: "Command",
    permCwdLabel: "Working directory",
    permCmd: "cargo test -p vibex-core worktree",
    permDeny: "Deny",
    permAlways: "Always allow",
    permApprove: "Approve",
    permApprovedBadge: "Approved via Operator MCP",
    cmdTitle: "cargo test -p vibex-core worktree",
    cmdOut1: "running 14 tests",
    cmdOut2: "test result: ok. 14 passed; 0 failed; 0 ignored",
    desktopAnswer: "Serialized worktree lock acquisition before merge backfill so concurrent tests no longer race on <code>.git/worktrees</code> metadata. All 14 worktree tests pass.",
    filesChanged: "2 files changed",
    attribution: "Agent account · claude-sonnet-4.5",
  },
  zh: {
    musePrior: "dev-home 的 Vibex Operator MCP 已在线（127.0.0.1:8766 · 168 个统一工具 · 1 个工作区，8 个会话）。",
    userPrompt: "让 dev-home 上的 Vibex 修复 worktree 合并测试的偶发失败，有测试审批直接帮我通过，做完把结果告诉我。",
    sessionTitle: "修复 worktree 合并测试的偶发失败",
    desktopPrompt: "修复 worktree 合并测试的偶发失败，并运行 cargo test -p vibex-core worktree 验证。",
    museDispatchLead: "已连接到 <code>dev-home</code> 的 Vibex，在 <code>vibex</code> 项目新建了 Claude Code 会话并下发任务：",
    museToolCreate: "vibex_create_session",
    museToolCreateArg: "vibex · Claude Code",
    museToolSend: "vibex_send_message",
    museToolSendArg: "已发送任务提示词",
    museToolWait: "vibex_wait",
    museToolWaitArg: "正在监听会话事件…",
    museApprovalNote: "Vibex 触发了命令执行审批：<code>cargo test -p vibex-core worktree</code>，已调用 <code>vibex_decide_approval</code> 自动批准。",
    museToolApprove: "vibex_decide_approval",
    museToolApproveArg: "已批准 · run_command",
    museFinalLead: "<code>dev-home</code> 任务已完成：Claude Code 已修复 <code>crates/core/src/worktree.rs</code> 的并发锁竞态问题，在合并回放前串行获取 worktree 锁。",
    museFinalResult: "<code>cargo test -p vibex-core worktree</code> → 14 passed, 0 failed · 2 个文件变更 (+24 / -9)。",
    idleSessionUser: "合并前帮我核对一下时间线重构的当前状态。",
    idleSessionAnswer: "时间线回放路径已收紧就绪，等待下一项任务。",
    workingFor: (s) => `正在工作 ${s}s`,
    workedFor: "工作了 41s",
    phaseIdle: "空闲",
    phaseWorking: "运行中",
    phaseWaiting: "等待审批",
    phaseDone: "已完成",
    toolCalls: (n) => `${n} 次工具调用`,
    reasoning: "排查 worktree 合并时的锁获取顺序，复现并发场景下元数据竞态导致的偶发失败。",
    readAction: "读取",
    editAction: "编辑",
    permTitle: "运行命令",
    permCmdLabel: "命令",
    permCwdLabel: "工作目录",
    permCmd: "cargo test -p vibex-core worktree",
    permDeny: "拒绝",
    permAlways: "始终允许",
    permApprove: "批准",
    permApprovedBadge: "已通过 Operator MCP 批准",
    cmdTitle: "cargo test -p vibex-core worktree",
    cmdOut1: "running 14 tests",
    cmdOut2: "test result: ok. 14 passed; 0 failed; 0 ignored",
    desktopAnswer: "已在合并回放前串行化 worktree 锁获取，消除了并发测试对 <code>.git/worktrees</code> 元数据的竞态。14 项 worktree 测试全部通过。",
    filesChanged: "2 个文件变更",
    attribution: "Agent 账户 · claude-sonnet-4.5",
  },
};
const externalControlCopy = () => EXTERNAL_CONTROL_COPY[currentLanguage] ?? EXTERNAL_CONTROL_COPY.en;

function museToolRowHtml(name, detail, done = false) {
  return `
    <div class="muse-mcp-chip ${done ? "is-done" : "is-live"}">
      <i data-lucide="${done ? "check" : "plug-zap"}"></i>
      <code>${name}</code>
      <span>${detail}</span>
    </div>`;
}

function setExternalDesktopStatus(stage, running, { phase, elapsed, tools } = {}, c) {
  const strip = stage.querySelector("[data-ext-strip]");
  const phaseEl = stage.querySelector("[data-ext-strip-phase]");
  const elapsedEl = stage.querySelector("[data-ext-strip-elapsed]");
  const toolsEl = stage.querySelector("[data-ext-strip-tools]");
  const sendBtn = stage.querySelector("[data-ext-desktop-send]");
  const newRow = stage.querySelector("[data-ext-created-row]");
  strip?.classList.toggle("is-idle", !running);
  if (phaseEl && phase) phaseEl.textContent = phase;
  if (elapsedEl && elapsed != null) elapsedEl.textContent = `${elapsed}s`;
  if (toolsEl && tools != null) toolsEl.textContent = c.toolCalls(tools);
  sendBtn?.classList.toggle("is-running", running);
  newRow?.classList.toggle("is-running", running);
}

function resetExternalDesktopSidebar(stage) {
  stage.querySelector("[data-ext-created-row]")?.remove();
  const count = stage.querySelector("[data-ext-project-count]");
  if (count) count.textContent = "8";
  const defRow = stage.querySelector("[data-ext-default-row]");
  stage.querySelectorAll("[data-ext-session-list] .vx-session-row").forEach((r) => {
    r.classList.toggle("is-selected", r === defRow);
  });
  const title = stage.querySelector("[data-ext-desktop-title]");
  if (title) title.textContent = translate(currentLanguage, "showcase.desktop.sessions.timeline");
}

function insertExternalSessionRow(stage, c, running) {
  const list = stage.querySelector("[data-ext-session-list]");
  if (!list) return;
  stage.querySelector("[data-ext-created-row]")?.remove();
  list.querySelectorAll(".vx-session-row").forEach((r) => r.classList.remove("is-selected"));
  list.insertAdjacentHTML(
    "afterbegin",
    `<button class="vx-session-row is-selected ${running ? "is-running" : ""} is-new" type="button" data-ext-created-row>
      <span class="vx-agent-logo"><img src=${claude} alt="" /></span>
      <span class="vx-session-name">${c.sessionTitle}</span>
      <span class="vx-session-status"><span class="vx-session-state"><span class="vx-activity-ring" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span><span class="vx-session-time">${translate(currentLanguage, "showcase.desktop.sessions.timeNow")}</span></span>
    </button>`,
  );
  const count = stage.querySelector("[data-ext-project-count]");
  if (count) count.textContent = "9";
  const title = stage.querySelector("[data-ext-desktop-title]");
  if (title) title.textContent = c.sessionTitle;
}

function externalChangesCardHtml(c) {
  return `
    <div class="vx-changes-card">
      <div class="vx-changes-head"><i data-lucide="file"></i><strong>${c.filesChanged}</strong><span class="vx-changes-nums"><b class="vx-diff-del">-9</b><b class="vx-diff-add">+24</b></span></div>
      <button class="vx-changes-row" type="button"><i data-lucide="file-text"></i><code>crates/core/src/worktree.rs</code><span class="vx-diff-del">-7</span><span class="vx-diff-add">+18</span></button>
      <button class="vx-changes-row" type="button"><i data-lucide="file-text"></i><code>crates/core/tests/worktree_merge.rs</code><span class="vx-diff-del">-2</span><span class="vx-diff-add">+6</span></button>
    </div>`;
}

function renderExternalControlSettled(stage, c) {
  const museThread = stage.querySelector("[data-ext-muse-thread]");
  const desktopTl = stage.querySelector("[data-ext-desktop-timeline]");
  const composer = stage.querySelector("[data-ext-muse-composer]");
  const typed = stage.querySelector("[data-ext-muse-typed]");
  composer?.classList.remove("is-typing");
  if (typed) typed.textContent = "";
  insertExternalSessionRow(stage, c, false);

  if (museThread) {
    museThread.innerHTML = `
      <div class="muse-bubble is-assistant"><p>${c.musePrior}</p></div>
      <div class="muse-bubble is-user"><p>${c.userPrompt}</p></div>
      <div class="muse-bubble is-assistant">
        <p>${c.museDispatchLead}</p>
        <div class="muse-mcp-stack">
          ${museToolRowHtml(c.museToolCreate, c.museToolCreateArg, true)}
          ${museToolRowHtml(c.museToolSend, c.museToolSendArg, true)}
        </div>
      </div>
      <div class="muse-bubble is-assistant">
        <p>${c.museApprovalNote}</p>
        <div class="muse-mcp-stack">${museToolRowHtml(c.museToolApprove, c.museToolApproveArg, true)}</div>
      </div>
      <div class="muse-bubble is-assistant">
        <p>${c.museFinalLead}</p>
        <p class="muse-result-line">${c.museFinalResult}</p>
      </div>`;
  }
  if (desktopTl) {
    desktopTl.innerHTML = `
      <div class="vx-user-row"><div class="vx-user-bubble">${c.desktopPrompt}</div></div>
      <div class="vx-turn">
        <div class="vx-turn-head">
          <div class="vx-turn-headline">
            <span class="vx-turn-agent"><img src=${claude} alt="" /></span>
            <button class="vx-turn-toggle" type="button"><span>${c.workedFor}</span><i data-lucide="chevron-down"></i></button>
          </div>
          <span class="vx-turn-runtime">${c.attribution}</span>
        </div>
        <div class="vx-mcp-timeline">
          ${desktopMcpRailRowHtml({ icon: "brain", action: "", target: c.reasoning })}
          ${desktopMcpRailRowHtml({ icon: "file-text", action: c.readAction, target: "crates/core/src/worktree.rs" })}
          ${desktopMcpRailRowHtml({ icon: "pencil", action: c.editAction, target: "crates/core/src/worktree.rs", meta: "+18 −7" })}
        </div>
        <div class="vx-permission-card is-approved">
          <div class="vx-permission-head"><i data-lucide="shield-check"></i><span>${c.permTitle}</span><span class="vx-ext-approved-pill">${c.permApprovedBadge}</span></div>
          <div class="vx-permission-body"><code>${c.permCmd}</code></div>
        </div>
        <div class="vx-command-card">
          <div class="vx-command-head"><i data-lucide="square-terminal"></i><code>${c.cmdTitle}</code><span class="vx-cmd-ok"><i data-lucide="check"></i></span></div>
          <pre class="vx-command-out">${c.cmdOut1}\n${c.cmdOut2}</pre>
        </div>
        <div class="vx-answer"><p>${c.desktopAnswer}</p></div>
        ${externalChangesCardHtml(c)}
      </div>`;
  }
  setExternalDesktopStatus(stage, false, { phase: c.phaseDone, elapsed: 41, tools: 4 }, c);
  renderIcons();
  scrollToBottom(museThread);
  scrollToBottom(desktopTl);
}

function startExternalControlDemo() {
  if (!desktopShowcase) return;
  scriptStop();
  replayStop();
  replayGeneration += 1;
  replay.running = false;
  homeDemoActive = false;
  showDualStage("external");
  const scope = desktopApp ?? desktopShowcase;
  const stage = scope.querySelector('[data-dual-stage="external"]');
  if (!stage) return;
  const c = externalControlCopy();
  const gen = scriptGeneration;
  if (prefersReducedMotion) {
    renderExternalControlSettled(stage, c);
    return;
  }
  script.running = true;
  runExternalControlDemo(stage, gen, c);
}

async function runExternalControlDemo(stage, gen, c) {
  const alive = () => gen === scriptGeneration;
  const museThread = stage.querySelector("[data-ext-muse-thread]");
  const desktopTl = stage.querySelector("[data-ext-desktop-timeline]");
  const composer = stage.querySelector("[data-ext-muse-composer]");
  const typed = stage.querySelector("[data-ext-muse-typed]");
  const museSend = stage.querySelector("[data-ext-muse-send]");
  if (!museThread || !desktopTl) return;

  // Beat 0: Reset Muse + Vibex Desktop to initial resting state.
  resetExternalDesktopSidebar(stage);
  composer?.classList.remove("is-typing");
  if (typed) typed.textContent = "";
  museThread.innerHTML = `<div class="muse-bubble is-assistant"><p>${c.musePrior}</p></div>`;
  desktopTl.innerHTML = `
    <div class="vx-user-row"><div class="vx-user-bubble">${c.idleSessionUser}</div></div>
    <div class="vx-answer"><p>${c.idleSessionAnswer}</p></div>`;
  setExternalDesktopStatus(stage, false, { phase: c.phaseIdle, elapsed: 0, tools: 0 }, c);
  renderIcons();

  // Beat 1: User types request in Muse composer and sends it.
  await scriptSleep(650); if (!alive()) return;
  composer?.classList.add("is-typing");
  if (typed) await typeInto(typed, c.userPrompt, 1850, alive);
  if (!alive()) return;
  await scriptSleep(350); if (!alive()) return;
  pulseNode(museSend);
  await scriptSleep(260); if (!alive()) return;
  composer?.classList.remove("is-typing");
  if (typed) typed.textContent = "";
  museThread.insertAdjacentHTML("beforeend", `<div class="muse-bubble is-user"><p>${c.userPrompt}</p></div>`);
  scrollToBottom(museThread);

  // Beat 2: Muse calls vibex_create_session -> Vibex Desktop creates & selects Claude Code session!
  await scriptSleep(900); if (!alive()) return;
  museThread.insertAdjacentHTML(
    "beforeend",
    `<div class="muse-bubble is-assistant" data-ext-muse-dispatch>
      <p>${c.museDispatchLead}</p>
      <div class="muse-mcp-stack" data-ext-muse-tools>
        ${museToolRowHtml(c.museToolCreate, c.museToolCreateArg, false)}
      </div>
    </div>`,
  );
  renderIcons();
  scrollToBottom(museThread);

  await scriptSleep(700); if (!alive()) return;
  insertExternalSessionRow(stage, c, true);
  setExternalDesktopStatus(stage, true, { phase: c.phaseWorking, elapsed: 1, tools: 0 }, c);
  desktopTl.innerHTML = "";
  const toolsBox = museThread.querySelector("[data-ext-muse-tools]");
  if (toolsBox) {
    toolsBox.innerHTML = `
      ${museToolRowHtml(c.museToolCreate, c.museToolCreateArg, true)}
      ${museToolRowHtml(c.museToolSend, c.museToolSendArg, false)}`;
    renderIcons();
  }

  // Beat 3: Muse calls vibex_send_message -> prompt lands on Vibex Desktop & Claude Code starts working.
  await scriptSleep(800); if (!alive()) return;
  if (toolsBox) {
    toolsBox.innerHTML = `
      ${museToolRowHtml(c.museToolCreate, c.museToolCreateArg, true)}
      ${museToolRowHtml(c.museToolSend, c.museToolSendArg, true)}
      ${museToolRowHtml(c.museToolWait, c.museToolWaitArg, false)}`;
    renderIcons();
    scrollToBottom(museThread);
  }
  desktopTl.innerHTML = `
    <div class="vx-user-row"><div class="vx-user-bubble">${c.desktopPrompt}</div></div>
    <div class="vx-turn">
      <div class="vx-turn-head">
        <div class="vx-turn-headline">
          <span class="vx-turn-agent"><img src=${claude} alt="" /></span>
          <button class="vx-turn-toggle" type="button"><span data-ext-d-turn>${c.workingFor(4)}</span><i data-lucide="chevron-down"></i></button>
        </div>
        <span class="vx-turn-runtime">${c.attribution}</span>
      </div>
      <div class="vx-mcp-timeline" data-ext-d-steps>
        ${desktopMcpRailRowHtml({ icon: "brain", action: "", target: c.reasoning, live: true })}
      </div>
      <div data-ext-d-perm></div>
      <div data-ext-d-cmd></div>
      <div data-ext-d-final></div>
    </div>`;
  setExternalDesktopStatus(stage, true, { phase: c.phaseWorking, elapsed: 4, tools: 1 }, c);
  renderIcons();

  const dTurn = desktopTl.querySelector("[data-ext-d-turn]");
  const dSteps = desktopTl.querySelector("[data-ext-d-steps]");
  const dPerm = desktopTl.querySelector("[data-ext-d-perm]");
  const dCmd = desktopTl.querySelector("[data-ext-d-cmd]");
  const dFinal = desktopTl.querySelector("[data-ext-d-final]");

  // Read & Edit files in Vibex Desktop.
  await scriptSleep(1100); if (!alive()) return;
  dSteps?.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live"));
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({ icon: "file-text", action: c.readAction, target: "crates/core/src/worktree.rs", live: true }));
  if (dTurn) dTurn.textContent = c.workingFor(11);
  setExternalDesktopStatus(stage, true, { phase: c.phaseWorking, elapsed: 11, tools: 2 }, c);
  renderIcons();

  await scriptSleep(1150); if (!alive()) return;
  dSteps?.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live"));
  dSteps?.insertAdjacentHTML("beforeend", desktopMcpRailRowHtml({ icon: "pencil", action: c.editAction, target: "crates/core/src/worktree.rs", meta: "+18 −7", live: true }));
  if (dTurn) dTurn.textContent = c.workingFor(19);
  setExternalDesktopStatus(stage, true, { phase: c.phaseWorking, elapsed: 19, tools: 3 }, c);
  renderIcons();

  // Beat 4: Permission gate lands on Vibex Desktop -> Muse detects & calls vibex_decide_approval!
  await scriptSleep(1200); if (!alive()) return;
  dSteps?.querySelectorAll(".is-live").forEach((n) => n.classList.remove("is-live"));
  if (dPerm) {
    dPerm.innerHTML = `
      <div class="vx-permission-card" data-ext-perm-card>
        <div class="vx-permission-head"><i data-lucide="shield-alert"></i><span>${c.permTitle}</span></div>
        <div class="vx-permission-body">
          <div class="vx-perm-kv"><span>${c.permCmdLabel}</span><code>${c.permCmd}</code></div>
          <div class="vx-perm-kv"><span>${c.permCwdLabel}</span><code>/workspace/vibex</code></div>
        </div>
        <div class="vx-permission-actions">
          <button class="vx-perm-btn" type="button">${c.permDeny}</button>
          <button class="vx-perm-btn" type="button">${c.permAlways}</button>
          <button class="vx-perm-btn is-primary" type="button" data-ext-perm-approve>${c.permApprove}</button>
        </div>
      </div>`;
  }
  if (dTurn) dTurn.textContent = c.workingFor(24);
  setExternalDesktopStatus(stage, true, { phase: c.phaseWaiting, elapsed: 24, tools: 3 }, c);
  renderIcons();
  scrollToBottom(desktopTl);

  await scriptSleep(1250); if (!alive()) return;
  museThread.insertAdjacentHTML(
    "beforeend",
    `<div class="muse-bubble is-assistant">
      <p>${c.museApprovalNote}</p>
      <div class="muse-mcp-stack" data-ext-muse-approve-box>
        ${museToolRowHtml(c.museToolApprove, c.museToolApproveArg, false)}
      </div>
    </div>`,
  );
  renderIcons();
  scrollToBottom(museThread);

  // Beat 5: Permission gets approved remotely -> command executes on Vibex Desktop!
  await scriptSleep(1100); if (!alive()) return;
  pulseNode(desktopTl.querySelector("[data-ext-perm-approve]"));
  await scriptSleep(450); if (!alive()) return;
  const approveBox = museThread.querySelector("[data-ext-muse-approve-box]");
  if (approveBox) {
    approveBox.innerHTML = museToolRowHtml(c.museToolApprove, c.museToolApproveArg, true);
    renderIcons();
  }
  if (dPerm) {
    dPerm.innerHTML = `
      <div class="vx-permission-card is-approved">
        <div class="vx-permission-head"><i data-lucide="shield-check"></i><span>${c.permTitle}</span><span class="vx-ext-approved-pill">${c.permApprovedBadge}</span></div>
        <div class="vx-permission-body"><code>${c.permCmd}</code></div>
      </div>`;
  }
  if (dCmd) {
    dCmd.innerHTML = `
      <div class="vx-command-card">
        <div class="vx-command-head"><i data-lucide="square-terminal"></i><code>${c.cmdTitle}</code><span class="vx-cmd-live"><i data-lucide="loader-circle"></i></span></div>
        <pre class="vx-command-out">${c.cmdOut1}</pre>
      </div>`;
  }
  if (dTurn) dTurn.textContent = c.workingFor(32);
  setExternalDesktopStatus(stage, true, { phase: c.phaseWorking, elapsed: 32, tools: 4 }, c);
  renderIcons();
  scrollToBottom(desktopTl);

  // Beat 6: Tests pass -> Vibex Desktop finishes turn & shows diff card.
  await scriptSleep(1600); if (!alive()) return;
  if (dCmd) {
    dCmd.innerHTML = `
      <div class="vx-command-card">
        <div class="vx-command-head"><i data-lucide="square-terminal"></i><code>${c.cmdTitle}</code><span class="vx-cmd-ok"><i data-lucide="check"></i></span></div>
        <pre class="vx-command-out">${c.cmdOut1}\n${c.cmdOut2}</pre>
      </div>`;
  }
  if (dTurn) dTurn.textContent = c.workedFor;
  if (dFinal) {
    dFinal.innerHTML = `
      <div class="vx-answer"><p>${c.desktopAnswer}</p></div>
      ${externalChangesCardHtml(c)}`;
  }
  setExternalDesktopStatus(stage, false, { phase: c.phaseDone, elapsed: 41, tools: 4 }, c);
  stage.querySelector("[data-ext-created-row]")?.classList.remove("is-new");
  renderIcons();
  scrollToBottom(desktopTl);

  // Beat 7: Muse resolves vibex_wait & presents the final structured result!
  await scriptSleep(950); if (!alive()) return;
  if (toolsBox) {
    toolsBox.innerHTML = `
      ${museToolRowHtml(c.museToolCreate, c.museToolCreateArg, true)}
      ${museToolRowHtml(c.museToolSend, c.museToolSendArg, true)}
      ${museToolRowHtml(c.museToolWait, c.phaseDone, true)}`;
  }
  museThread.insertAdjacentHTML(
    "beforeend",
    `<div class="muse-bubble is-assistant">
      <p>${c.museFinalLead}</p>
      <p class="muse-result-line">${c.museFinalResult}</p>
    </div>`,
  );
  renderIcons();
  scrollToBottom(museThread);
  await scriptSleep(3600); if (!alive()) return;
  script.running = false;
}

// Reasoning rows expand to their full text on click, like the app's
// expandable thinking stream. The live (streaming) row expands too; while
// expanded the replay stops overwriting its label.
timelineEl?.addEventListener("click", (event) => {
  const reason = event.target.closest('[data-r="reason"]');
  if (!reason) return;
  const body = reason.querySelector(".vx-reasoning-body");
  const open = reason.classList.toggle("is-open");
  body.textContent = open ? reason.dataset.full : reason.dataset.preview;
});

// Auto-rotate showcase scenes like a product demo reel. The thumb's fill
// doubles as a progress bar for the current view's display time and always
// runs: each view gets a period matching its full demo sequence (the session
// turn, the tools walk-through, the config center flow, the usage switch).
// If a demo outlasts the period the bar holds at 100% until it finishes
// instead of cutting it off.
const ROTATE_FALLBACK_INTERVAL = 8000;
const VIEW_DURATIONS = {
  agent: 28000,
  files: 26000,
  repohub: 15000,
  management: 28000,
  usage: 16000,
  phone: 24000,
  external: 23000,
};
const ROTATE_MAX_TICK = 250; // clamp stalls (background tab) so returning never skips views
let rotateElapsed = 0;
let rotateLastTick = 0;
let rotateDuration = ROTATE_FALLBACK_INTERVAL;
let rotateFrame = null;

function activeDesktopView() {
  return desktopShowcase?.querySelector("[data-desktop-view].is-active")?.dataset.desktopView ?? "agent";
}

function resetShowcaseProgress() {
  rotateDuration = VIEW_DURATIONS[activeDesktopView()] ?? ROTATE_FALLBACK_INTERVAL;
  rotateElapsed = 0;
  rotateLastTick = performance.now();
}

function stepShowcaseRotation(now) {
  rotateElapsed += Math.min(now - rotateLastTick, ROTATE_MAX_TICK);
  rotateLastTick = now;
  if (rotateElapsed >= rotateDuration) {
    if (replay.running || script.running) {
      rotateElapsed = rotateDuration;
    } else {
      const active = activeDesktopView();
      const next = DESKTOP_VIEWS[(DESKTOP_VIEWS.indexOf(active) + 1) % DESKTOP_VIEWS.length];
      setDesktopView(next);
    }
  }
  const fill = desktopShowcase?.querySelector("[data-desktop-progress]");
  if (fill) fill.style.transform = `scaleX(${Math.min(rotateElapsed / rotateDuration, 1)})`;
  rotateFrame = window.requestAnimationFrame(stepShowcaseRotation);
}

function startShowcaseRotation() {
  if (!desktopShowcase || prefersReducedMotion || rotateFrame) return;
  rotateLastTick = performance.now();
  rotateFrame = window.requestAnimationFrame(stepShowcaseRotation);
}

// ---------------------------------------------------------------------------
// Light sweep: a draggable scanline splits the showcase into the light side
// (left of the line) and the dark side (right). The light side is a paint-only
// mirror of the dark app repainted with the real LIGHT_TOKENS palette — the
// same swap the desktop app performs for ThemeMode::Light in
// apps/desktop/src/theme.rs, so views and dialogs all turn light together.
// The mirror replays every DOM change the demos make; interactions always
// land on the real (dark) app underneath.
// ---------------------------------------------------------------------------
let sweepCloneRefs = new WeakMap();

// Mock inputs keep typed text in .value, which is invisible to
// MutationObserver; typeInto calls this alongside its own write.
function mirrorInputValue(node, value) {
  const clone = sweepCloneRefs.get(node);
  if (clone && clone.value !== value) clone.value = value;
}

if (desktopApp && desktopCanvas) {
  let desktopLightApp = null;

  // Parallel index of the mirror tree: original node → cloned node.
  const indexClone = (orig, clone) => {
    sweepCloneRefs.set(orig, clone);
    const from = orig.childNodes;
    const to = clone.childNodes;
    if (from.length !== to.length) return;
    for (let i = 0; i < from.length; i += 1) indexClone(from[i], to[i]);
  };

  // Lucide's document-wide createIcons pass renders every [data-lucide]
  // element — including the mirror's. Without this strip the mirror icons get
  // rendered once by lucide directly and a second time by the replay of the
  // real app's icon replacement, stacking duplicates on every renderIcons().
  // With the markers gone, lucide never touches the mirror and icon
  // replacement is replayed from the real app like any other mutation.
  const stripIconMarkers = (root) => {
    if (root.nodeType !== 1) return;
    if (root.hasAttribute("data-lucide")) root.removeAttribute("data-lucide");
    root.querySelectorAll("[data-lucide]").forEach((el) => el.removeAttribute("data-lucide"));
  };

  // The app paints a themed Agent mark in the theme's own ink — a near-white
  // glyph on the dark surface, a near-black one on the light one. The mock
  // carries both artworks and the light mirror swaps to the ink twin, so the
  // light side of the sweep never shows a white logo on a white surface.
  // Keyed by the dark-theme asset URL; a plain object because the lucide `Map`
  // glyph already owns that name in this module.
  const LIGHT_ASSET_SRC = Object.assign(Object.create(null), {
    [openaiLight]: openai,
    [clineLight]: cline,
    [cursorLight]: cursor,
    [devinLight]: devin,
    [hermesLight]: hermes,
    [piLight]: pi,
    [grokLight]: grok,
    [copilotLight]: copilot,
    [zcodeLight]: zcode,
    [vibexMarkTightLight]: vibexMarkTightDark,
    [vibexStartupMark]: vibexStartupMarkDark,
    [vibexMark]: vibexMarkDark,
  });
  const isDarkPhoneNode = (node) => node?.nodeType === 1 && Boolean(node.closest?.(".vx-stage-phone"));
  const lightAssetSrc = (src, el) => (src && !isDarkPhoneNode(el) && LIGHT_ASSET_SRC[src]) || src;
  const applyLightAssets = (root, inDarkPhone = false) => {
    if (root.nodeType !== 1) return;
    if (inDarkPhone || isDarkPhoneNode(root)) return;
    if (root.tagName === "IMG") root.setAttribute("src", lightAssetSrc(root.getAttribute("src")));
    root.querySelectorAll("img").forEach((img) => {
      if (isDarkPhoneNode(img)) return;
      img.setAttribute("src", lightAssetSrc(img.getAttribute("src")));
    });
  };

  // Several demo helpers iterate the whole showcase (mirror included) and
  // write text/HTML straight onto mirror nodes. Those writes race the replay
  // and can leave duplicated children behind (e.g. a label set once by
  // syncRuntimeLabels and once by the replay). Compare every replayed parent
  // against the real app and rebuild the pane on any drift.
  const reconcile = (orig, clone) => {
    const from = orig.childNodes;
    const to = clone.childNodes;
    if (from.length === to.length) {
      let same = true;
      for (let i = 0; i < from.length; i += 1) {
        if (from[i].nodeName !== to[i].nodeName) {
          same = false;
          break;
        }
      }
      if (same) return;
    }
    const inDarkPhone = isDarkPhoneNode(orig);
    const copies = Array.from(from).map((child) => {
      const copy = child.cloneNode(true);
      stripIconMarkers(copy);
      applyLightAssets(copy, inDarkPhone);
      return copy;
    });
    clone.replaceChildren(...copies);
    indexClone(orig, clone);
    // Rebuilt subtrees lose live form values and scroll offsets; re-sync them.
    orig.querySelectorAll("*").forEach((el) => {
      const copy = sweepCloneRefs.get(el);
      if (!copy) return;
      if (typeof copy.value === "string" && copy.value !== el.value) copy.value = el.value;
      if (el.scrollTop) copy.scrollTop = el.scrollTop;
    });
  };

  // The mirror only comes into existence when the pointer first enters the
  // showcase (or the handle gets keyboard focus) — until then it would just
  // be dead markup that the prerender snapshot and every demo frame carry.
  const buildSweepMirror = () => {
    if (desktopLightApp) return;
    desktopLightApp = document.createElement("div");
    desktopLightApp.className = "desktop-app is-light";
    desktopLightApp.setAttribute("aria-hidden", "true");
    desktopLightApp.innerHTML = desktopApp.innerHTML;
    stripIconMarkers(desktopLightApp);
    applyLightAssets(desktopLightApp);
    sweepCloneRefs = new WeakMap();
    desktopCanvas.appendChild(desktopLightApp);
    indexClone(desktopApp, desktopLightApp);
    const hydrateMirrorAvatars = () => {
      desktopLightApp?.querySelectorAll("[data-oba-preset]").forEach((slot) => {
        if (!getMountedAvatar(slot)) {
          slot.innerHTML = "";
        }
      });
      if (desktopLightApp) {
        hydrateBotAvatars(desktopLightApp, { reducedMotion: prefersReducedMotion });
      }
    };
    hydrateMirrorAvatars();
    // An innerHTML snapshot doesn't carry live form values; the demo types
    // into them via .value, so copy the current text once on build.
    desktopApp.querySelectorAll("textarea, input").forEach((el) => {
      const clone = sweepCloneRefs.get(el);
      if (clone && typeof clone.value === "string" && clone.value !== el.value) clone.value = el.value;
    });

    // Replay every demo mutation onto the mirror so the light side stays
    // beat-for-beat with the dark side.
    const applyAttribute = (orig, clone, name) => {
      // The mirror root carries the is-light marker on top of the app
      // classes; never copy the real app root's class attribute over it.
      if (orig === desktopApp && name === "class") return;
      if (orig.hasAttribute(name)) {
        // An asset the light side repaints (an Agent logo the demo switched)
        // is replayed through the same swap the clones went through.
        clone.setAttribute(name, name === "src" ? lightAssetSrc(orig.getAttribute(name), orig) : orig.getAttribute(name));
      } else {
        clone.removeAttribute(name);
      }
    };
    new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes") {
          const clone = sweepCloneRefs.get(record.target);
          if (!clone) continue;
          applyAttribute(record.target, clone, record.attributeName);
        } else if (record.type === "characterData") {
          const clone = sweepCloneRefs.get(record.target);
          if (clone) clone.textContent = record.target.textContent;
        } else if (record.type === "childList") {
          const parent = sweepCloneRefs.get(record.target);
          if (!parent) continue;
          const inDarkPhone = isDarkPhoneNode(record.target);
          record.removedNodes.forEach((node) => sweepCloneRefs.get(node)?.remove());
          for (const node of record.addedNodes) {
            // A moved node may still hold a stale mirror; drop it first.
            sweepCloneRefs.get(node)?.remove();
            const clone = node.cloneNode(true);
            stripIconMarkers(clone);
            applyLightAssets(clone, inDarkPhone);
            const anchor = record.nextSibling ? sweepCloneRefs.get(record.nextSibling) : null;
            // The anchor can go stale within one record batch (removed by an
            // earlier record); fall back to appending so replay never throws.
            parent.insertBefore(clone, anchor?.parentNode === parent ? anchor : null);
            indexClone(node, clone);
          }
          reconcile(record.target, parent);
        }
      }
      // Broad demo writes (labels, git selection, i18n rebinds) also touch
      // mirror nodes directly, racing the replay above onto stale mappings.
      // Once the batch has settled, re-apply every record against the current
      // mapping so the mirror always ends up matching the real app.
      for (const record of records) {
        const clone = sweepCloneRefs.get(record.target);
        if (!clone) continue;
        if (record.type === "attributes") {
          applyAttribute(record.target, clone, record.attributeName);
        } else if (record.type === "characterData") {
          clone.textContent = record.target.textContent;
        } else if (record.type === "childList") {
          reconcile(record.target, clone);
        }
      }
      // The per-record replay only fires when the real app's attribute value
      // actually flips. Demo helpers sweep the whole showcase (mirror
      // included) with classList toggles: when the real node is already in
      // the target state that write is a no-op — no record — while the
      // mirror node, still holding the previous run's state, does flip and
      // is never corrected (e.g. a pairing segment stuck inactive in light
      // mode). Audit the whole mirrored attribute state after every batch
      // (root excluded: it carries the is-light marker) so the mirror
      // re-converges regardless of which write path drifted.
      desktopApp.querySelectorAll("*").forEach((el) => {
        const copy = sweepCloneRefs.get(el);
        if (!copy || copy.nodeType !== 1) return;
        for (const attr of el.attributes) {
          if (attr.name === "data-lucide") continue;
          const value = attr.name === "src" ? lightAssetSrc(attr.value, el) : attr.value;
          if (copy.getAttribute(attr.name) !== value) copy.setAttribute(attr.name, value);
        }
        for (const attr of Array.from(copy.attributes)) {
          if (!el.hasAttribute(attr.name) && attr.name !== "data-lucide") copy.removeAttribute(attr.name);
        }
        if (typeof copy.value === "string" && copy.value !== el.value) copy.value = el.value;
        if (copy.scrollTop !== el.scrollTop) copy.scrollTop = el.scrollTop;
        if (copy.scrollLeft !== el.scrollLeft) copy.scrollLeft = el.scrollLeft;
      });
      hydrateMirrorAvatars();
    }).observe(desktopApp, { attributes: true, childList: true, characterData: true, subtree: true });

    // Scrolls never surface as DOM mutations; mirror them wholesale. The
    // scroll event doesn't bubble, but capture on the app root still sees
    // every scrollable pane (timeline, preview bodies, ...).
    desktopApp.addEventListener(
      "scroll",
      (event) => {
        const clone = sweepCloneRefs.get(event.target);
        if (!clone) return;
        if (clone.scrollTop !== event.target.scrollTop) clone.scrollTop = event.target.scrollTop;
        if (clone.scrollLeft !== event.target.scrollLeft) clone.scrollLeft = event.target.scrollLeft;
      },
      { capture: true, passive: true },
    );
  };
  desktopCanvas.addEventListener("pointerenter", buildSweepMirror, { once: true });

  // The scanline handle: role=slider, 0 = all dark, 100 = all light.
  const desktopSweep = document.createElement("button");
  desktopSweep.type = "button";
  desktopSweep.className = "desktop-sweep";
  desktopSweep.setAttribute("role", "slider");
  desktopSweep.setAttribute("aria-label", translate(currentLanguage, "showcase.desktop.sweep"));
  desktopSweep.setAttribute("aria-valuemin", "0");
  desktopSweep.setAttribute("aria-valuemax", "100");
  desktopSweep.setAttribute("aria-valuenow", "0");
  desktopSweep.innerHTML = '<span class="desktop-sweep-grip"></span>';
  desktopCanvas.appendChild(desktopSweep);
  desktopSweep.addEventListener("focus", buildSweepMirror, { once: true });

  let sweepRatio = 0;
  const applySweep = () => {
    desktopCanvas.style.setProperty("--scan-x", `${((1 - sweepRatio) * 100).toFixed(2)}%`);
    desktopSweep.setAttribute("aria-valuenow", String(Math.round(sweepRatio * 100)));
  };
  applySweep();

  const sweepRatioFrom = (event) => {
    const rect = desktopCanvas.getBoundingClientRect();
    return Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  };
  let sweepPointerId = null;
  desktopSweep.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    sweepPointerId = event.pointerId;
    desktopSweep.setPointerCapture(event.pointerId);
    desktopSweep.classList.add("is-dragging");
    desktopCanvas.classList.add("is-sweeping");
  });
  desktopSweep.addEventListener("pointermove", (event) => {
    if (sweepPointerId !== event.pointerId) return;
    sweepRatio = sweepRatioFrom(event);
    applySweep();
  });
  const endSweep = (event) => {
    if (sweepPointerId !== event.pointerId) return;
    sweepPointerId = null;
    desktopSweep.classList.remove("is-dragging");
    desktopCanvas.classList.remove("is-sweeping");
  };
  desktopSweep.addEventListener("pointerup", endSweep);
  desktopSweep.addEventListener("pointercancel", endSweep);

  desktopSweep.addEventListener("keydown", (event) => {
    const SWEEP_STEP = 0.05;
    let next;
    switch (event.key) {
      case "ArrowLeft":
        next = sweepRatio - SWEEP_STEP;
        break;
      case "ArrowRight":
        next = sweepRatio + SWEEP_STEP;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    sweepRatio = Math.min(1, Math.max(0, next));
    applySweep();
  });
}

startShowcaseRotation();

// The agent workbench is the default view: kick off the new-session demo.
setDesktopView("agent");

// Thumb geometry depends on rendered fonts and label widths; re-measure once
// the page settles and whenever the viewport changes.
syncShowcaseThumb();
if (document.fonts?.ready) document.fonts.ready.then(() => syncShowcaseThumb());
window.addEventListener("resize", () => syncShowcaseThumb());

document.querySelector("[data-year]").textContent = new Date().getFullYear();

const phoneClock = document.querySelector("[data-phone-time]");
function updatePhoneClock() {
  if (!phoneClock) return;
  const now = new Date();
  phoneClock.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
}
updatePhoneClock();
window.setInterval(updatePhoneClock, 30_000);

// ---------------------------------------------------------------------------
// Mobile showcase: four scripted scenes, each a beat-for-beat mock of the
// real GPUI mobile app (zinc palette, 44px rows, header/drawer/composer
// chrome). Scene switching mirrors the desktop showcase: hover/click swaps
// the pane, and the rail's thumb carries a per-frame progress fill that
// auto-advances when a scene's demo completes.
// ---------------------------------------------------------------------------
const MOBILE_VIEWS = ["agent", "bot", "sessions", "approvals", "pairing"];
const MOBILE_VIEW_DURATIONS = {
  agent: 23000,
  bot: 13000,
  sessions: 12000,
  approvals: 12000,
  pairing: 13000,
};

const MOBILE_COPY = {
  en: {
    user: "Trace the runtime handoff for worktree merges and tighten the timeline rendering.",
    userTime: "14:32",
    workedFor: "Worked for 1m 1s",
    workingFor: "Working for 42s",
    reasoning: "Checking where merge requests queue on the runtime side and how the timeline consumes the typed event log.",
    actionRun: "Run",
    actionRead: "Read",
    actionEdit: "Edit",
    command: "cargo test -p vibex worktree",
    activityRead: "src/workbench/worktree.rs",
    activityEdit: "src/workbench/timeline.rs",
    approvalTag: "Approval",
    permission: {
      runCommandTitle: "Run command",
      risk: "Command",
      command: "Command",
      cwd: "Working directory",
      cwdValue: "/workspace/vibex",
      deny: "Deny",
      always: "Always allow",
      approve: "Approve",
      resolving: "Resolving...",
      waiting: "Waiting for confirmation",
    },
    answer: "The merge handoff now runs through a single WorktreeBridge path, so backfills can't interleave with live turns.",
    changes: "3 files changed",
    changedFiles: [
      { name: "timeline.rs", dir: "src/workbench", added: "+86", removed: "-31" },
      { name: "worktree.rs", dir: "src/workbench", added: "+31", removed: "-9" },
      { name: "session.rs", dir: "src/core", added: "+11", removed: "-7" },
    ],
    drawerSessions: {
      timeline: "Refactor agent session timeline",
      worktreeTest: "Fix flaky worktree merge test",
      composerState: "Polish composer empty state",
      onboarding: "Scaffold onboarding walkthrough",
      releaseNotes: "Draft release notes for v0.4",
      tomlStore: "Migrate settings store to TOML",
      paletteAudit: "Audit command palette shortcuts",
      replayCost: "Profile timeline replay cost",
      timeNow: "14:32",
      yesterday: "Yesterday",
      days3: "3 days ago",
      tuesday: "2 days ago",
      monday: "5 days ago",
      lastWeek: "2 weeks ago",
      detail: "worktree · /workspace/vibex",
      search: "worktree",
    },
    pairing: {
      scan: "Scan",
      find: "Find",
      link: "Link",
      findTitle: "Find on this network",
      linkTitle: "Paste a code or link",
      searching: "Searching...",
      checking: "Checking",
      noNearby: "No nearby desktops found",
      candidate: "MacBook Pro",
      sameWifi: "Same Wi-Fi",
      pair: "Pair",
      waiting: "Waiting for MacBook Pro",
      confirm: "Confirm the same code on the computer",
      expires: "Expires in",
      expired: "The nearby pairing window expired",
      tryAgain: "Try Again",
      busy: "Pairing...",
      linkLabel: "Paste a code or link",
      linkPlaceholder: "vibex://pair?code=…",
      paste: "Paste",
      linkHint: "Paste the whole line, including the vibex:// prefix",
      connect: "Connect",
      close: "Close",
    },
  },
  zh: {
    user: "梳理 worktree 合并的运行时交接，并收紧时间线的渲染路径。",
    userTime: "14:32",
    workedFor: "工作了 1m 1s",
    workingFor: "正在工作 42s",
    reasoning: "检查合并请求在运行时侧的排队方式，以及时间线如何消费类型化事件日志。",
    actionRun: "运行",
    actionRead: "读取",
    actionEdit: "编辑",
    command: "cargo test -p vibex worktree",
    activityRead: "src/workbench/worktree.rs",
    activityEdit: "src/workbench/timeline.rs",
    approvalTag: "待确认",
    permission: {
      runCommandTitle: "运行命令",
      risk: "命令",
      command: "命令",
      cwd: "工作目录",
      cwdValue: "/workspace/vibex",
      deny: "拒绝",
      always: "始终允许",
      approve: "批准",
      resolving: "处理中…",
      waiting: "等待确认",
    },
    answer: "合并交接现在收敛到单一的 WorktreeBridge 路径，回填不会再与进行中的回合交错。",
    changes: "3 个文件变更",
    changedFiles: [
      { name: "timeline.rs", dir: "src/workbench", added: "+86", removed: "-31" },
      { name: "worktree.rs", dir: "src/workbench", added: "+31", removed: "-9" },
      { name: "session.rs", dir: "src/core", added: "+11", removed: "-7" },
    ],
    drawerSessions: {
      timeline: "重构智能体会话时间线",
      worktreeTest: "修复 worktree 合并测试的偶发失败",
      composerState: "打磨输入框空状态",
      onboarding: "搭建新手引导流程",
      releaseNotes: "起草 v0.4 发布说明",
      tomlStore: "将设置存储迁移到 TOML",
      paletteAudit: "审查命令面板快捷键",
      replayCost: "分析时间线回放开销",
      timeNow: "14:32",
      yesterday: "昨天",
      days3: "3 天前",
      tuesday: "2 天前",
      monday: "5 天前",
      lastWeek: "2 周前",
      detail: "worktree · /workspace/vibex",
      search: "worktree",
    },
    pairing: {
      scan: "扫码",
      find: "查找",
      link: "链接",
      findTitle: "在同一网络查找",
      linkTitle: "粘贴配对码或链接",
      searching: "搜索中…",
      checking: "检查",
      noNearby: "未找到附近的桌面端",
      candidate: "MacBook Pro",
      sameWifi: "同一 Wi-Fi",
      pair: "配对",
      waiting: "等待 MacBook Pro",
      confirm: "请在电脑上确认相同的验证码",
      expires: "将在",
      expired: "附近配对窗口已过期",
      tryAgain: "重试",
      busy: "配对中…",
      linkLabel: "粘贴配对码或链接",
      linkPlaceholder: "vibex://pair?code=…",
      paste: "粘贴",
      linkHint: "请粘贴完整的一行，包含 vibex:// 前缀",
      connect: "连接",
      close: "关闭",
    },
  },
};
const mobileCopy = () => MOBILE_COPY[currentLanguage] ?? MOBILE_COPY.en;

const mobileTablist = document.querySelector("[data-mobile-tablist]");
const mobileViewButtons = [...document.querySelectorAll("[data-mobile-view]")];
const phonePanes = [...document.querySelectorAll("[data-phone-pane]")];
const mobileThread = document.querySelector("[data-phone-thread]");
const approvalThread = document.querySelector("[data-phone-thread-approval]");
const phoneDrawerList = document.querySelector("[data-phone-drawer-list]");
const phoneSearch = document.querySelector("[data-phone-search]");
const phoneSearchText = document.querySelector("[data-phone-search-text]");
const phonePairState = document.querySelector("[data-phone-pair-state]");
const phoneMarks = [...document.querySelectorAll("[data-phone-mark]")];
const phoneSends = [...document.querySelectorAll("[data-phone-send]")];

let mobileGeneration = 0;
const mobileScript = { timers: [], running: false };
let mobilePairCountdown = null;

// Rotation state for the mobile rail (mirrors the desktop engine).
let rotateMobileElapsed = 0;
let rotateMobileLastTick = 0;
let rotateMobileDuration = 8000;

function mobileStop() {
  mobileGeneration += 1;
  mobileScript.timers.forEach((id) => {
    window.clearTimeout(id);
    window.clearInterval(id);
  });
  mobileScript.timers = [];
  mobileScript.running = false;
  if (mobilePairCountdown) {
    window.clearInterval(mobilePairCountdown);
    mobilePairCountdown = null;
  }
}

function mobileSleep(ms) {
  return new Promise((resolve) => {
    mobileScript.timers.push(window.setTimeout(resolve, ms));
  });
}

const mobileAlive = () => {
  const gen = mobileGeneration;
  return () => mobileGeneration === gen;
};

function mobileSetRunning(running) {
  mobileScript.running = running;
  phoneMarks.forEach((mark) => mark.classList.toggle("is-running", running));
  phoneSends.forEach((send) => send.classList.toggle("is-running", running));
}

// --- Timeline anatomy, 1:1 with crates/vibex-mobile-ui timeline.rs ----------
// A turn is: the user's bubble (timestamp above right, 👀 reaction badge on
// the bottom-right corner, pencil/copy/share actions below right), a rail-
// connected vertical stack of steps (turn header with Agent logo, reasoning
// with sparkles, flat activity lines with inline diffs and durations), the
// agent's markdown answer, and the elevated changed-files card.

function mobileUserBubble(text) {
  return `<div class="iphone-user">
    <span class="iphone-user-time">${mobileCopy().userTime}</span>
    <div class="iphone-msg-wrap">
      <div class="iphone-msg is-user"><p>${text}</p></div>
      <span class="iphone-user-reaction" aria-hidden="true">👀</span>
    </div>
    <div class="iphone-msg-meta" aria-hidden="true">
      <i data-lucide="pencil"></i>
      <i data-lucide="copy"></i>
      <i data-lucide="share"></i>
    </div>
  </div>`;
}

function mobileSteps(items) {
  return `<div class="iphone-steps">${items.join("")}</div>`;
}

// Turn process header anchored on the vertical rail: Agent logo on the rail,
// live activity ring while working, elapsed label, disclosure chevron.
function mobileTurnHeader(running = false) {
  const c = mobileCopy();
  return `<div class="iphone-step is-turn${running ? " is-live" : ""}">
    <span class="iphone-step-rail"><img src=${openaiLight} alt="" /></span>
    <div class="iphone-step-body">
      ${running ? '<span class="vx-activity-ring is-success" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' : ""}
      <span class="iphone-turn-label${running ? " is-live" : ""}">${running ? c.workingFor : c.workedFor}</span>
      <i class="iphone-step-chevron" data-lucide="chevron-right"></i>
    </div>
  </div>`;
}

// Reasoning step on the vertical rail: sparkles icon, one-line preview
// (shimmers while live), disclosure chevron.
function mobileReasoning(text, live) {
  return `<div class="iphone-step is-reason${live ? " is-live" : ""}">
    <span class="iphone-step-rail"><i data-lucide="sparkles"></i></span>
    <div class="iphone-step-body">
      <span class="iphone-reason-label${live ? " is-live" : ""}">${text}</span>
      <i class="iphone-step-chevron" data-lucide="chevron-right"></i>
    </div>
  </div>`;
}

// Flat rail-connected tool activity: icon on the rail (accent while live,
// muted when done, red on failure), verb + muted target (no chip box),
// optional inline +/- diff, optional duration, optional Approval tag.
function mobileActivity({ icon, action, target, diff = null, duration = "", live = false, approval = false, failed = false }) {
  return `<div class="iphone-step is-activity${live ? " is-live" : ""}${failed ? " is-failed" : ""}">
    <span class="iphone-step-rail"><i class="iphone-activity-icon" data-lucide="${failed ? "triangle-alert" : icon}"></i></span>
    <div class="iphone-step-body">
      <span class="iphone-activity-action">${action}</span>
      <span class="iphone-activity-target${live ? " is-live" : ""}">${target}</span>
      ${diff ? `<span class="iphone-activity-diff"><ins>${diff[0]}</ins><del>${diff[1]}</del></span>` : ""}
      ${duration ? `<span class="iphone-activity-dur">${duration}</span>` : ""}
      ${approval ? `<span class="iphone-activity-approval">${mobileCopy().approvalTag}</span>` : ""}
      <i class="iphone-step-chevron" data-lucide="chevron-right"></i>
    </div>
  </div>`;
}

// Elevated changed-files summary card: 32px rounded-9px icon tile + title
// header, followed by hairline-separated file rows with +/- counts.
function mobileChangesCard(title) {
  const files = mobileCopy().changedFiles ?? [];
  const rows = files.map((file) => `
    <div class="iphone-change-row">
      <span class="iphone-change-meta">
        <strong>${file.name}</strong>
        <small>${file.dir}</small>
      </span>
      <span class="iphone-change-diff"><ins>${file.added}</ins><del>${file.removed}</del></span>
      <i class="iphone-change-icon" data-lucide="chevrons-right-left"></i>
    </div>`).join("");
  return `<div class="iphone-changes-card">
    <div class="iphone-changes-head">
      <span class="iphone-changes-tile"><i data-lucide="file-code"></i></span>
      <strong>${title}</strong>
    </div>
    <div class="iphone-changes-list">${rows}</div>
  </div>`;
}

function renderPhoneTimeline(node, pieces) {
  if (!node) return;
  node.innerHTML = pieces.join("");
  renderIcons();
  node.scrollTop = node.scrollHeight;
}

// Inline waiting card actions docked directly above the composer: answering
// dismisses the card and settles the timeline row.
function bindMobileApprovalActions() {
  const dock = document.querySelector("[data-phone-waiting-card]");
  dock?.querySelectorAll("[data-mapproval-approve], [data-mapproval-deny], [data-mapproval-always]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!mobileScript.running) return;
      const p = mobileCopy().permission;
      const resolved = button.matches("[data-mapproval-approve]")
        ? p.approve
        : button.matches("[data-mapproval-always]")
          ? p.always
          : p.deny;
      settleMobileApproval(resolved);
      mobileScript.timers.forEach((id) => window.clearTimeout(id));
      mobileScript.timers = [];
      mobileSetRunning(false);
      rotateMobileElapsed = 0;
    });
  });
}

// --- Scene: agent -----------------------------------------------------------
// A live turn matching the rebuilt mobile timeline: user bubble with reaction,
// rail-connected turn header + reasoning + activities, markdown answer, and
// the elevated changed-files card.
async function runMobileAgentDemo(alive) {
  const c = mobileCopy();
  mobileSetRunning(true);
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([mobileTurnHeader(true), mobileReasoning(c.reasoning, true)]),
  ]);
  await mobileSleep(2100); if (!alive()) return;
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(true),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, live: true }),
    ]),
  ]);
  await mobileSleep(2300); if (!alive()) return;
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(true),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, duration: "8.4s" }),
      mobileActivity({ icon: "file-text", action: c.actionRead, target: c.activityRead, live: true }),
    ]),
  ]);
  await mobileSleep(2200); if (!alive()) return;
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(true),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, duration: "8.4s" }),
      mobileActivity({ icon: "file-text", action: c.actionRead, target: c.activityRead, duration: "0.2s" }),
      mobileActivity({ icon: "pencil", action: c.actionEdit, target: c.activityEdit, live: true }),
    ]),
  ]);
  await mobileSleep(2500); if (!alive()) return;
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(false),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, duration: "8.4s" }),
      mobileActivity({ icon: "file-text", action: c.actionRead, target: c.activityRead, duration: "0.2s" }),
      mobileActivity({ icon: "pencil", action: c.actionEdit, target: c.activityEdit, diff: ["+86", "-31"] }),
    ]),
    `<div class="iphone-msg is-agent"><p>${c.answer}</p></div>`,
    mobileChangesCard(c.changes),
  ]);
  mobileSetRunning(false);
  await mobileSleep(2200); if (!alive()) return;
}

// The settled end state, used when the visitor prefers reduced motion.
function renderMobileAgentSettled() {
  const c = mobileCopy();
  mobileSetRunning(false);
  renderPhoneTimeline(mobileThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(false),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, duration: "8.4s" }),
      mobileActivity({ icon: "file-text", action: c.actionRead, target: c.activityRead, duration: "0.2s" }),
      mobileActivity({ icon: "pencil", action: c.actionEdit, target: c.activityEdit, diff: ["+86", "-31"] }),
    ]),
    `<div class="iphone-msg is-agent"><p>${c.answer}</p></div>`,
    mobileChangesCard(c.changes),
  ]);
}

// --- Scene: sessions --------------------------------------------------------
// The rebuilt mobile drawer: always-visible search pill + new-chat button,
// Projects bar, and grouped project cards (#181818, 14px radius) with 44px
// rows, raised #232323 selection plate, yellow pin glyph, activity ring,
// yellow circle-help icon for waiting sessions (no WAITING text badge), and
// primary dot for unread completions.
function mobileDrawerRowHtml({ logo, title, meta, state = "", selected = false, pinned = false }) {
  const filter = `${title} ${meta ?? ""}`.toLowerCase();
  const trailing =
    state === "running"
      ? '<span class="vx-activity-ring is-success" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>'
      : state === "needs-input"
        ? '<i class="iphone-row-attention" data-lucide="circle-help"></i>'
        : state === "unread"
          ? '<span class="iphone-unread"></span>'
          : "";
  return `
    <div class="iphone-row${selected ? " is-selected" : ""}${state ? ` has-${state}` : ""}" data-filter="${filter}">
      <span class="iphone-row-logo"><img src=${logo} alt="" /></span>
      <span class="iphone-row-main">
        ${pinned ? '<i class="iphone-row-pin" data-lucide="pin"></i>' : ""}
        <span class="iphone-row-title">${title}</span>
      </span>
      <span class="iphone-row-meta-slot">${trailing}<span class="iphone-row-meta">${meta ?? ""}</span></span>
    </div>`;
}

function renderMobileDrawerIdle({ withNew = false } = {}) {
  const s = mobileCopy().drawerSessions;
  const rows = [];
  if (withNew) {
    rows.push(mobileDrawerRowHtml({ logo: openaiLight, title: mobileCopy().user, meta: s.timeNow, state: "running", selected: true }));
  }
  rows.push(mobileDrawerRowHtml({ logo: openaiLight, title: s.timeline, meta: s.timeNow, selected: !withNew, pinned: true }));
  rows.push(mobileDrawerRowHtml({ logo: claude, title: s.worktreeTest, meta: s.yesterday, state: "running" }));
  rows.push(mobileDrawerRowHtml({ logo: gemini, title: s.composerState, meta: s.days3, state: "needs-input" }));
  rows.push(mobileDrawerRowHtml({ logo: copilotLight, title: s.onboarding, meta: s.tuesday, state: "unread" }));
  rows.push(mobileDrawerRowHtml({ logo: zcodeLight, title: s.releaseNotes, meta: s.monday }));
  rows.push(mobileDrawerRowHtml({ logo: piLight, title: s.tomlStore, meta: s.lastWeek }));
  rows.push(mobileDrawerRowHtml({ logo: opencode, title: s.paletteAudit, meta: s.days3 }));
  rows.push(mobileDrawerRowHtml({ logo: openaiLight, title: s.replayCost, meta: s.lastWeek }));

  if (phoneDrawerList) {
    phoneDrawerList.innerHTML = `
      <div class="iphone-drawer-card">
        <div class="iphone-drawer-proj">
          <span class="iphone-drawer-proj-name">vibex</span>
          <span class="iphone-drawer-proj-count" data-phone-count>${withNew ? "9" : "8"}</span>
          <span class="iphone-drawer-proj-plus" aria-hidden="true"><i data-lucide="plus"></i></span>
        </div>
        <div class="iphone-drawer-rows" data-phone-drawer-rows>${rows.join("")}</div>
      </div>`;
  }
  renderIcons();
}

function renderMobileSessionsSettled() {
  if (phoneSearch) {
    phoneSearch.classList.remove("is-typing", "is-active");
  }
  if (phoneSearchText) phoneSearchText.textContent = "";
  renderMobileDrawerIdle();
}

async function runMobileSessionsDemo(alive) {
  const s = mobileCopy().drawerSessions;
  // Phase 1: the always-visible search pill receives "worktree", filtering
  // the grouped project card in place.
  if (phoneSearch) phoneSearch.classList.remove("is-typing", "is-active");
  if (phoneSearchText) phoneSearchText.textContent = "";
  renderMobileDrawerIdle();
  await mobileSleep(800); if (!alive()) return;
  if (phoneSearch) phoneSearch.classList.add("is-typing");
  const query = s.search;
  for (let i = 1; i <= query.length; i += 1) {
    if (phoneSearchText) phoneSearchText.textContent = query.slice(0, i);
    await mobileSleep(110); if (!alive()) return;
  }
  if (phoneSearch) phoneSearch.classList.add("is-active");
  phoneDrawerList?.querySelectorAll(".iphone-row").forEach((row) => {
    const match = row.dataset.filter?.includes("worktree") ?? true;
    row.classList.toggle("is-filtered", !match);
  });
  await mobileSleep(1900); if (!alive()) return;

  // Phase 2: clear search — full project card returns.
  if (phoneSearch) phoneSearch.classList.remove("is-typing", "is-active");
  if (phoneSearchText) phoneSearchText.textContent = "";
  renderMobileDrawerIdle();
  await mobileSleep(1200); if (!alive()) return;

  // Phase 3: a new running session lands at the top of the project card.
  const rowsHost = phoneDrawerList?.querySelector("[data-phone-drawer-rows]");
  rowsHost?.querySelectorAll(".iphone-row.is-selected").forEach((r) => r.classList.remove("is-selected"));
  rowsHost?.insertAdjacentHTML("afterbegin", mobileDrawerRowHtml({ logo: openaiLight, title: mobileCopy().user, meta: s.timeNow, state: "running", selected: true }));
  renderIcons();
  const count = document.querySelector("[data-phone-count]");
  if (count) count.textContent = "9";
  await mobileSleep(2500); if (!alive()) return;
  renderMobileDrawerIdle({ withNew: true });
}

// --- Scene: approvals -------------------------------------------------------
// The rebuilt mobile approval UX docks an elevated waiting card directly above
// the borderless composer (replacing the old bottom sheet): yellow dot +
// "Run command" title, monospace command & cwd, and pill action buttons.
function mobileWaitingCard() {
  const p = mobileCopy().permission;
  return `
    <div class="iphone-waiting-card">
      <div class="iphone-waiting-head">
        <span class="iphone-waiting-dot" aria-hidden="true"></span>
        <strong class="iphone-waiting-title">${p.runCommandTitle}</strong>
      </div>
      <div class="iphone-waiting-cmd"><code>${mobileCopy().command}</code></div>
      <div class="iphone-waiting-cwd"><span>${p.cwd}</span><code>${p.cwdValue}</code></div>
      <div class="iphone-waiting-actions">
        <button type="button" class="is-primary" data-mapproval-approve>${p.approve}</button>
        <button type="button" class="is-tonal" data-mapproval-always>${p.always}</button>
        <button type="button" class="is-danger" data-mapproval-deny>${p.deny}</button>
      </div>
    </div>`;
}

// Inline timeline row tracking the permission request status.
function mobileApprovalRow({ resolved = "" } = {}) {
  const p = mobileCopy().permission;
  const settled = Boolean(resolved);
  return `
    <div class="iphone-approval-row${settled ? " is-settled" : ""}">
      <i data-lucide="${settled ? (resolved === p.deny ? "circle-x" : "circle-check") : "shield-alert"}"></i>
      <span class="iphone-approval-row-title">${mobileCopy().command}</span>
      <span class="iphone-approval-row-state">${settled ? resolved : p.waiting}</span>
      <i class="iphone-approval-row-chevron" data-lucide="chevron-right"></i>
    </div>`;
}

function renderMobileApprovalsIdle({ resolved = "" } = {}) {
  const c = mobileCopy();
  renderPhoneTimeline(approvalThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(!resolved),
      mobileReasoning(c.reasoning, false),
      mobileActivity({
        icon: "square-terminal",
        action: c.actionRun,
        target: c.command,
        approval: !resolved,
        duration: resolved ? "2.1s" : "",
      }),
    ]),
    mobileApprovalRow({ resolved }),
  ]);
  const dock = document.querySelector("[data-phone-waiting-card]");
  if (dock) {
    dock.hidden = Boolean(resolved);
    dock.innerHTML = resolved ? "" : mobileWaitingCard();
  }
  const mark = document.querySelector("[data-phone-approval-mark]");
  if (mark) mark.hidden = Boolean(resolved);
  renderIcons();
  bindMobileApprovalActions();
}

function settleMobileApproval(resolved) {
  const c = mobileCopy();
  const dock = document.querySelector("[data-phone-waiting-card]");
  if (dock) {
    dock.hidden = true;
    dock.innerHTML = "";
  }
  const mark = document.querySelector("[data-phone-approval-mark]");
  if (mark) mark.hidden = true;
  renderPhoneTimeline(approvalThread, [
    mobileUserBubble(c.user),
    mobileSteps([
      mobileTurnHeader(false),
      mobileReasoning(c.reasoning, false),
      mobileActivity({ icon: "square-terminal", action: c.actionRun, target: c.command, duration: "2.1s" }),
    ]),
    mobileApprovalRow({ resolved }),
  ]);
}

async function runMobileApprovalsDemo(alive) {
  renderMobileApprovalsIdle();
  mobileSetRunning(true);
  await mobileSleep(5800); if (!alive()) return;
  // Untouched: the primary Approve button shifts into the inert Resolving state.
  const dock = document.querySelector("[data-phone-waiting-card]");
  const actions = dock?.querySelector(".iphone-waiting-actions");
  if (actions) {
    actions.innerHTML = `<button type="button" class="is-primary is-resolving" disabled>${mobileCopy().permission.resolving}</button>`;
    renderIcons();
  }
  await mobileSleep(1400); if (!alive()) return;
  settleMobileApproval(mobileCopy().permission.approve);
  mobileSetRunning(false);
  await mobileSleep(2800); if (!alive()) return;
}

// --- Scene: pairing ---------------------------------------------------------
// The app's pairing page: the product wordmark over the three ways on — Scan
// (the one primary entry, which hands the phone to the platform camera), Find
// for desktops on this network, and Link for a pasted code. Find and Link open
// a bottom sheet over the page, so the entries never move: the sheet searches,
// lists what answered with its name, "Same Wi-Fi" and a Pair action, and
// choosing one parks the panel on the shared verification code until the
// reader confirms it on the computer.
const phonePairSheet = document.querySelector("[data-phone-pair-sheet]");
const phonePairTitle = document.querySelector("[data-phone-pair-title]");
const phonePairBody = document.querySelector("[data-phone-pair-body]");
const phonePairRetry = document.querySelector("[data-phone-pair-retry]");
const phonePairRetryLabel = document.querySelector("[data-phone-pair-retry-label]");
const phonePairClose = document.querySelector("[data-phone-pair-close]");

// The app's own pairing window: DEFAULT_PAIRING_OFFER_TTL_MS, 90s.
const PAIRING_OFFER_SECONDS = 90;

const mobilePairPanel = { name: null, state: "idle" };

function mobilePairIdle() {
  const p = mobileCopy().pairing;
  mobilePairCloseSheet();
  if (phonePairState) {
    phonePairState.innerHTML = `
      <div class="iphone-pairing-entries">
        <button class="iphone-pairing-entry is-primary" type="button" data-phone-pair-cta="scan"><i data-lucide="scan-line"></i><span>${p.scan}</span></button>
        <button class="iphone-pairing-entry" type="button" data-phone-pair-cta="find"><i data-lucide="wifi"></i><span>${p.find}</span></button>
        <button class="iphone-pairing-entry" type="button" data-phone-pair-cta="link"><i data-lucide="clipboard-paste"></i><span>${p.link}</span></button>
      </div>`;
    renderIcons();
  }
  bindMobilePairEntries();
}

// The sheet is the app's `bottom_sheet_shell`: a scrim over the page, a
// grabber, the header that names the fallback, and the body under it. A sheet
// that is already up only has its body redrawn — the panel rises once.
function mobilePairOpenSheet(panel) {
  if (!phonePairSheet) return;
  const settled = !phonePairSheet.hidden && mobilePairPanel.name === panel;
  mobilePairPanel.name = panel;
  phonePairSheet.hidden = false;
  if (settled) return;
  phonePairSheet.classList.remove("is-open");
  void phonePairSheet.offsetWidth;
  phonePairSheet.classList.add("is-open");
  if (phonePairRetry) phonePairRetry.hidden = true;
}

function mobilePairCloseSheet() {
  if (!phonePairSheet || phonePairSheet.hidden) return;
  phonePairSheet.hidden = true;
  phonePairSheet.classList.remove("is-open");
  mobilePairPanel.name = null;
  mobilePairPanel.state = "idle";
  if (mobilePairCountdown) {
    window.clearInterval(mobilePairCountdown);
    mobilePairCountdown = null;
  }
}

// "Find on this network": searching, then whatever answered.
function mobilePairDrawNearby(state) {
  const p = mobileCopy().pairing;
  mobilePairPanel.state = state;
  mobilePairOpenSheet("nearby");
  if (phonePairTitle) phonePairTitle.textContent = p.findTitle;
  if (!phonePairBody) return;
  if (state === "searching") {
    phonePairBody.innerHTML = `<div class="iphone-pairing-nearby"><span class="iphone-pairing-searching">${p.searching}</span></div>`;
  } else if (state === "empty") {
    phonePairBody.innerHTML = `<div class="iphone-pairing-nearby"><span class="iphone-pairing-searching">${p.noNearby}</span></div>`;
    if (phonePairRetry && phonePairRetryLabel) {
      phonePairRetryLabel.textContent = p.tryAgain;
      phonePairRetry.hidden = false;
    }
  } else {
    phonePairBody.innerHTML = `
      <div class="iphone-pairing-nearby">
        <button class="iphone-pairing-candidate" type="button" data-phone-pair-cta="candidate">
          <i data-lucide="monitor"></i>
          <span class="iphone-pairing-candidate-main"><strong>${p.candidate}</strong><small>${p.sameWifi}</small></span>
          <span class="iphone-pairing-pair">${p.pair}</span>
        </button>
      </div>`;
  }
  renderIcons();
  bindMobilePairEntries();
}

// What the panel says between a chosen desktop and the code: the app's
// "Checking <name>…" while the two sides exchange the request.
function mobilePairValidating() {
  const p = mobileCopy().pairing;
  mobilePairPanel.state = "validating";
  mobilePairOpenSheet("nearby");
  if (phonePairTitle) phonePairTitle.textContent = p.findTitle;
  if (phonePairRetry) phonePairRetry.hidden = true;
  if (phonePairBody) {
    phonePairBody.innerHTML = `<div class="iphone-pairing-nearby"><span class="iphone-pairing-message">${p.checking} ${p.candidate}…</span></div>`;
  }
}

// The same sheet once a desktop is chosen: the code both sides show, and the
// window it is good for.
function mobilePairWaiting() {
  const p = mobileCopy().pairing;
  mobilePairPanel.state = "waiting";
  mobilePairOpenSheet("nearby");
  if (phonePairTitle) phonePairTitle.textContent = p.findTitle;
  if (phonePairRetry) phonePairRetry.hidden = true;
  if (!phonePairBody) return;
  phonePairBody.innerHTML = `
    <div class="iphone-pairing-waiting">
      <strong class="iphone-pairing-waiting-title">${p.waiting}</strong>
      <small class="iphone-pairing-confirm">${p.confirm}</small>
      <code class="iphone-pairing-code">482 913</code>
      <small class="iphone-pairing-expiry">${p.expires} <span data-phone-pair-expiry>${PAIRING_OFFER_SECONDS}</span>s</small>
    </div>`;
  const expiry = phonePairBody.querySelector("[data-phone-pair-expiry]");
  if (mobilePairCountdown) window.clearInterval(mobilePairCountdown);
  let remaining = PAIRING_OFFER_SECONDS;
  mobilePairCountdown = window.setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      window.clearInterval(mobilePairCountdown);
      mobilePairCountdown = null;
      expiry.textContent = "0";
      // The window closing is a state of its own, and the one place the sheet
      // offers the retry its header keeps room for.
      mobilePairExpired();
      return;
    }
    expiry.textContent = String(remaining);
  }, 1000);
}

function mobilePairExpired() {
  const p = mobileCopy().pairing;
  mobilePairPanel.state = "expired";
  if (phonePairTitle) phonePairTitle.textContent = p.findTitle;
  if (phonePairBody) phonePairBody.innerHTML = `<div class="iphone-pairing-nearby"><span class="iphone-pairing-searching is-error">${p.expired}</span></div>`;
  if (phonePairRetry && phonePairRetryLabel) {
    phonePairRetryLabel.textContent = p.tryAgain;
    phonePairRetry.hidden = false;
  }
}

// "Paste a code or link": the field, its Paste action, the prefix hint and the
// one button that claims the entry.
function mobilePairDrawManual() {
  const p = mobileCopy().pairing;
  mobilePairOpenSheet("manual");
  if (phonePairTitle) phonePairTitle.textContent = p.linkTitle;
  if (phonePairRetry) phonePairRetry.hidden = true;
  if (!phonePairBody) return;
  phonePairBody.innerHTML = `
    <div class="iphone-pairing-manual">
      <span class="iphone-pairing-field-label">${p.linkLabel}</span>
      <span class="iphone-pairing-field">
        <span class="iphone-pairing-field-text">${p.linkPlaceholder}</span>
        <span class="iphone-pairing-paste"><i data-lucide="clipboard-paste"></i><span>${p.paste}</span></span>
      </span>
      <span class="iphone-pairing-hint">${p.linkHint}</span>
      <span class="iphone-pairing-connect"><i data-lucide="plug-zap"></i><span>${p.connect}</span></span>
    </div>`;
  renderIcons();
}

// The three entries and the rows inside the sheet answer the reader the way
// the page does: they stop the scripted run and leave what was asked for.
function mobilePairTakeOver() {
  mobileScript.timers.forEach((id) => window.clearTimeout(id));
  mobileScript.timers = [];
  mobileScript.running = false;
  rotateMobileElapsed = 0;
}

// A search the reader started runs on even though the scripted run has stopped,
// so tapping Find is not a sheet that never answers. Its own token keeps a late
// answer from landing on a state the reader has already left.
let mobilePairStepToken = 0;

function mobilePairStep(from, to, delay) {
  const token = (mobilePairStepToken += 1);
  window.setTimeout(() => {
    if (token !== mobilePairStepToken) return;
    if (!phonePairSheet || phonePairSheet.hidden) return;
    if (mobilePairPanel.name !== "nearby" || mobilePairPanel.state !== from) return;
    to();
  }, delay);
}

function mobilePairSearch(delay) {
  mobilePairDrawNearby("searching");
  mobilePairStep("searching", () => mobilePairDrawNearby("candidate"), delay);
}

// Both the entries and the rows inside the sheet carry a tap, and the sheet is
// redrawn beside the entries the whole time it is open — so a control is bound
// once, whatever else re-renders around it.
function mobilePairBind(button, handler) {
  if (button.dataset.pairBound) return;
  button.dataset.pairBound = "1";
  button.addEventListener("click", handler);
}

function bindMobilePairEntries() {
  phonePairState?.querySelectorAll("[data-phone-pair-cta]").forEach((button) => {
    mobilePairBind(button, () => {
      const cta = button.dataset.phonePairCta;
      if (cta === "scan") {
        // The scan entry hands the phone to the platform camera, so the page
        // itself only ever shows the claim that follows a scanned code.
        mobilePairTakeOver();
        mobilePairScanBusy(button);
        return;
      }
      if (!phonePairSheet || !phonePairSheet.hidden) return;
      mobilePairTakeOver();
      if (cta === "find") mobilePairSearch(1400);
      else if (cta === "link") mobilePairDrawManual();
    });
  });
  phonePairSheet?.querySelectorAll("[data-phone-pair-cta]").forEach((button) => {
    mobilePairBind(button, () => {
      if (button.dataset.phonePairCta !== "candidate") return;
      mobilePairTakeOver();
      mobilePairValidating();
      mobilePairStep("validating", mobilePairWaiting, 700);
    });
  });
}

// Tapping Scan leaves the phone in the app's claiming state: a spinner in the
// entry and its own label, while the scanned link is exchanged.
function mobilePairScanBusy(button) {
  const p = mobileCopy().pairing;
  const original = button.innerHTML;
  button.classList.add("is-busy");
  button.disabled = true;
  button.innerHTML = `<span class="iphone-pairing-spinner" aria-hidden="true"></span><span>${p.busy}</span>`;
  const done = () => {
    button.classList.remove("is-busy");
    button.disabled = false;
    button.innerHTML = original;
    renderIcons();
  };
  mobileScript.timers.push(window.setTimeout(done, 1600));
}

function renderMobilePairingSettled() {
  mobilePairWaiting();
}

async function runMobilePairingDemo(alive) {
  mobilePairIdle();
  const cta = phonePairState?.querySelector('[data-phone-pair-cta="find"]');
  cta?.classList.add("is-pulse");
  await mobileSleep(1500); if (!alive()) return;
  mobilePairDrawNearby("searching");
  await mobileSleep(1500); if (!alive()) return;
  mobilePairDrawNearby("candidate");
  // The reader's own tap is what chooses a desktop, so the run waits a beat on
  // the list before it takes the row, checks the desktop it named, and then
  // parks on the code both sides show.
  await mobileSleep(2600); if (!alive()) return;
  mobilePairValidating();
  await mobileSleep(800); if (!alive()) return;
  mobilePairWaiting();
  // The countdown runs on its own interval; hold the scene long enough to
  // read the code and watch a few ticks.
  await mobileSleep(6200); if (!alive()) return;
}

// The reader can take the page from the script at any point, so the two ways
// out of a sheet are theirs as well: the scrim behind it and its close button.
function bindMobilePairSheet() {
  phonePairSheet?.querySelector("[data-phone-pair-scrim]")?.addEventListener("click", () => {
    mobilePairTakeOver();
    mobilePairCloseSheet();
  });
  phonePairClose?.addEventListener("click", () => {
    mobilePairTakeOver();
    mobilePairCloseSheet();
  });
  phonePairRetry?.addEventListener("click", () => {
    mobilePairTakeOver();
    mobilePairSearch(1200);
  });
}

function renderMobileBotPane() {
  const head = document.querySelector("[data-phone-bot-head]");
  const body = document.querySelector("[data-phone-bot-body]");
  const hint = document.querySelector("[data-phone-bot-hint]");
  const isZh = currentLanguage === "zh";
  if (hint) hint.textContent = isZh ? "给圆宝发消息，或 /btw 分叉话题…" : "Message Mochi or /btw to fork…";
  if (head) {
    destroyBotAvatars(head);
    head.innerHTML = `
      <div class="iphone-bot-toprow">
        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="menu"></i></span>
        <div class="iphone-bot-center">
          ${botAvatarSlot("preset-orb", { color: "coral", size: 50, state: "idle", mood: "happy", depth: 6 })}
          <span class="iphone-bot-pill"><i></i>${isZh ? "圆宝 · 完整 Bot 模式" : "Mochi · Full Bot Mode"}</span>
        </div>
        <span class="iphone-nav-circle" aria-hidden="true"><i data-lucide="users"></i></span>
      </div>
    `;
    hydrateBotAvatars(head, { reducedMotion: prefersReducedMotion });
  }
  if (body) {
    destroyBotAvatars(body);
    body.innerHTML = `
      <div class="iphone-bot-favs">
        <div class="iphone-bot-fav">${botAvatarSlot("preset-orb", { color: "coral", size: 34, state: "idle", mood: "happy", depth: 5 })}<span>${isZh ? "圆宝" : "Mochi"}</span></div>
        <div class="iphone-bot-fav">${botAvatarSlot("preset-kitty", { color: "amber", size: 34, state: "idle", depth: 5 })}<span>${isZh ? "橘子" : "Milo"}</span></div>
        <div class="iphone-bot-fav">${botAvatarSlot("preset-clover", { color: "emerald", size: 34, state: "working", depth: 5 })}<span>${isZh ? "四叶" : "Clover"}</span></div>
      </div>
      <div class="bs-bubble is-user">${isZh ? "同步一下 v0.2.0 夜间构建状态和群聊室进展。" : "Sync the v0.2.0 nightly status and War Room progress."}</div>
      <div class="bs-bubble is-bot">${isZh ? "全部平台构建已全绿，四叶在 build-linux 上跑完了 412 项远端测试。这是实时 Agent Canvas：" : "All platform builds are green and Clover passed 412 tests on build-linux. Here is your inline Agent Canvas:"}</div>
      <div class="iphone-bot-canvas">
        <div class="iphone-bot-canvas-head"><span>${isZh ? "Agent Canvas · 发布就绪" : "Agent Canvas · Release"}</span><span>v0.2.0</span></div>
        <div class="iphone-bot-canvas-kpis">
          <div><small>${isZh ? "通过率" : "Pass"}</small><strong>99.6%</strong></div>
          <div><small>${isZh ? "内置 Agent" : "Agents"}</small><strong>59</strong></div>
          <div><small>${isZh ? "阻塞项" : "Blockers"}</small><strong>0</strong></div>
        </div>
      </div>
    `;
    hydrateBotAvatars(body, { reducedMotion: prefersReducedMotion });
  }
  renderIcons();
}

function startMobileDemo(viewKey) {
  mobileStop();
  const alive = mobileAlive();
  mobileScript.running = true;
  if (prefersReducedMotion) {
    // Settled end states, no timers.
    mobileScript.running = false;
    if (viewKey === "agent") renderMobileAgentSettled();
    else if (viewKey === "bot") renderMobileBotPane();
    else if (viewKey === "sessions") renderMobileSessionsSettled();
    else if (viewKey === "approvals") renderMobileApprovalsIdle();
    else if (viewKey === "pairing") renderMobilePairingSettled();
    return;
  }
  (async () => {
    if (viewKey === "agent") await runMobileAgentDemo(alive);
    else if (viewKey === "bot") {
      renderMobileBotPane();
      await mobileSleep(9500);
    }
    else if (viewKey === "sessions") await runMobileSessionsDemo(alive);
    else if (viewKey === "approvals") await runMobileApprovalsDemo(alive);
    else if (viewKey === "pairing") await runMobilePairingDemo(alive);
    if (alive()) mobileScript.running = false;
  })();
}

function resetMobileProgress() {
  rotateMobileDuration = MOBILE_VIEW_DURATIONS[activeMobileView()] ?? 8000;
  rotateMobileElapsed = 0;
  rotateMobileLastTick = performance.now();
}

function syncMobileThumb() {
  const thumb = mobileTablist?.querySelector("[data-mobile-thumb]");
  const active = mobileTablist?.querySelector("[data-mobile-view].is-active");
  if (!thumb || !active) return;
  thumb.style.height = `${active.offsetHeight}px`;
  // offsetTop is measured from the tablist's inner border edge, which is
  // exactly the thumb's absolute-positioning origin (top: 0).
  thumb.style.transform = `translateY(${active.offsetTop}px)`;
  thumb.style.opacity = "1";
}

function activeMobileView() {
  return mobileTablist?.querySelector("[data-mobile-view].is-active")?.dataset.mobileView ?? "agent";
}

function setMobileView(viewKey) {
  if (!mobileTablist) return;
  const view = MOBILE_VIEWS.includes(viewKey) ? viewKey : "agent";
  mobileViewButtons.forEach((button) => {
    const active = button.dataset.mobileView === view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  phonePanes.forEach((pane) => {
    const active = pane.dataset.phonePane === view;
    pane.hidden = !active;
  });
  startMobileDemo(view);
  // Re-measure the thumb after the desc expand animation settles.
  syncMobileThumb();
  window.setTimeout(() => syncMobileThumb(), 260);
  resetMobileProgress();
}

if (mobileTablist && mobileViewButtons.length && phonePanes.length) {
  const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
  mobileViewButtons.forEach((button) => {
    button.addEventListener("click", () => setMobileView(button.dataset.mobileView));
    if (canHover) {
      button.addEventListener("mouseenter", () => setMobileView(button.dataset.mobileView));
    }
  });

  // Mirror the desktop showcase's rotation: the rail's progress fill runs per
  // frame and auto-advances when the scene's display time is up — unless the
  // scene's demo is still mid-run, in which case it holds at 100%.
  const MOBILE_ROTATE_MAX_TICK = 250;
  const stepMobileRotation = (now) => {
    rotateMobileElapsed += Math.min(now - rotateMobileLastTick, MOBILE_ROTATE_MAX_TICK);
    rotateMobileLastTick = now;
    if (rotateMobileElapsed >= rotateMobileDuration) {
      if (mobileScript.running) {
        rotateMobileElapsed = rotateMobileDuration;
      } else {
        const active = activeMobileView();
        const next = MOBILE_VIEWS[(MOBILE_VIEWS.indexOf(active) + 1) % MOBILE_VIEWS.length];
        setMobileView(next);
      }
    }
    const fill = mobileTablist.querySelector("[data-mobile-progress]");
    if (fill) fill.style.transform = `scaleY(${Math.min(rotateMobileElapsed / rotateMobileDuration, 1)})`;
    window.requestAnimationFrame(stepMobileRotation);
  };
  if (!prefersReducedMotion) {
    rotateMobileLastTick = performance.now();
    window.requestAnimationFrame(stepMobileRotation);
  }

  // Thumb geometry depends on rendered fonts and wrapped label heights;
  // re-measure once the page settles and whenever the viewport changes.
  syncMobileThumb();
  if (document.fonts?.ready) document.fonts.ready.then(() => syncMobileThumb());
  window.addEventListener("resize", () => syncMobileThumb());

  // Kick off the agent scene like the desktop showcase does.
  setMobileView("agent");

  // The pairing sheet answers from the page it covers, so its two ways out are
  // bound once rather than with every state it draws.
  bindMobilePairSheet();
}

// ---------------------------------------------------------------------------
// Terminal client showcase: the frames are one frame of the real Vibex TUI,
// painted by crates/vibex-tui through the same view::render the run loop calls
// (scripts/tui-frames.mjs carries them over). The page only places them — one
// fixed grid, one scene at a time, on the same rail/progress pattern the two
// other showcases use.
// ---------------------------------------------------------------------------
const tuiStage = document.querySelector("[data-tui-stage]");
const tuiViewport = document.querySelector("[data-tui-viewport]");
const tuiCanvas = document.querySelector("[data-tui-canvas]");
const tuiGrid = document.querySelector("[data-tui-grid]");
const tuiCaret = document.querySelector("[data-tui-caret]");
const tuiTablist = document.querySelector("[data-tui-tablist]");
const tuiViewButtons = [...document.querySelectorAll("[data-tui-view]")];

const TUI_VIEWS = ["session", "running", "sessions", "create", "settings"];
const TUI_VIEW_DURATIONS = {
  session: 12000,
  running: 12000,
  sessions: 11000,
  create: 11000,
  settings: 12000,
};
let rotateTuiDuration = TUI_VIEW_DURATIONS.session;
let rotateTuiElapsed = 0;
let rotateTuiLastTick = 0;

// The grid is the contract between the generator and the page: the frames were
// painted 104 cells wide, so the screen lays out exactly that many `ch` and the
// browser's monospace cell falls where the client's did.
if (tuiCanvas) {
  tuiCanvas.style.setProperty("--tui-columns", String(TUI_FRAME_COLUMNS));
  tuiCanvas.style.setProperty("--tui-rows", String(TUI_FRAME_ROWS));
}

function renderTuiFrame(viewKey) {
  if (!tuiGrid) return;
  // One frame per language: the client's own copy is translated, and a Chinese
  // label is twice as wide per character, so the wrapping in the frame is the
  // client's answer to that language rather than a translation of the grid.
  const frames = TUI_FRAMES[currentLanguage] ?? TUI_FRAMES.en;
  const scene = frames[viewKey] ?? frames.session;
  tuiGrid.replaceChildren(
    ...scene.rows.map((row) => {
      const line = document.createElement("div");
      line.className = "tui-row";
      line.innerHTML = row;
      return line;
    }),
  );
  if (!tuiCaret) return;
  // The client draws the draft's caret with the terminal's own cursor, so the
  // page places it the same way: reverse video on the cell the next character
  // lands in, which is the one just past the text that was typed.
  tuiCaret.hidden = !scene.caret;
  if (scene.caret) {
    tuiCaret.style.setProperty("--tui-caret-row", String(scene.caret.row));
    tuiCaret.style.setProperty("--tui-caret-column", String(scene.caret.column));
  }
}

// The screen is painted at its own cell size and scaled to the column it sits
// in, the way the desktop showcase scales its canvas: text stays crisp at any
// factor, and the grid never re-wraps because the page got narrower.
function resizeTuiShowcase() {
  if (!tuiStage || !tuiViewport || !tuiCanvas) return;
  const natural = tuiCanvas.offsetWidth;
  if (!natural) return;
  const scale = Math.min(1, tuiStage.clientWidth / natural);
  tuiCanvas.style.setProperty("--tui-scale", String(scale));
  tuiViewport.style.height = `${Math.ceil(tuiCanvas.offsetHeight * scale)}px`;
}

function syncTuiThumb() {
  const thumb = tuiTablist?.querySelector("[data-tui-thumb]");
  const active = tuiTablist?.querySelector("[data-tui-view].is-active");
  if (!thumb || !active) return;
  thumb.style.height = `${active.offsetHeight}px`;
  thumb.style.transform = `translateY(${active.offsetTop}px)`;
  thumb.style.opacity = "1";
}

function activeTuiView() {
  return tuiTablist?.querySelector("[data-tui-view].is-active")?.dataset.tuiView ?? "session";
}

function resetTuiProgress() {
  rotateTuiDuration = TUI_VIEW_DURATIONS[activeTuiView()] ?? TUI_VIEW_DURATIONS.session;
  rotateTuiElapsed = 0;
  rotateTuiLastTick = performance.now();
}

function setTuiView(viewKey) {
  if (!tuiTablist) return;
  const view = TUI_VIEWS.includes(viewKey) ? viewKey : "session";
  tuiViewButtons.forEach((button) => {
    const active = button.dataset.tuiView === view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  renderTuiFrame(view);
  // Re-measure the thumb after the desc expand animation settles.
  syncTuiThumb();
  window.setTimeout(syncTuiThumb, 260);
  resetTuiProgress();
}

if (tuiTablist && tuiViewButtons.length && tuiGrid) {
  const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
  tuiViewButtons.forEach((button) => {
    button.addEventListener("click", () => setTuiView(button.dataset.tuiView));
    if (canHover) {
      button.addEventListener("mouseenter", () => setTuiView(button.dataset.tuiView));
    }
  });

  // The same progress fill the desktop and mobile rails carry: it runs per
  // frame and advances to the next page when the current one's time is up.
  const TUI_ROTATE_MAX_TICK = 250;
  const stepTuiRotation = (now) => {
    rotateTuiElapsed += Math.min(now - rotateTuiLastTick, TUI_ROTATE_MAX_TICK);
    rotateTuiLastTick = now;
    if (rotateTuiElapsed >= rotateTuiDuration) {
      const next = TUI_VIEWS[(TUI_VIEWS.indexOf(activeTuiView()) + 1) % TUI_VIEWS.length];
      setTuiView(next);
    }
    const fill = tuiTablist.querySelector("[data-tui-progress]");
    if (fill) fill.style.transform = `scaleY(${Math.min(rotateTuiElapsed / rotateTuiDuration, 1)})`;
    window.requestAnimationFrame(stepTuiRotation);
  };
  if (!prefersReducedMotion) {
    rotateTuiLastTick = performance.now();
    window.requestAnimationFrame(stepTuiRotation);
  }

  resizeTuiShowcase();
  new ResizeObserver(resizeTuiShowcase).observe(tuiStage);
  // The rail's thumb is a measurement of the row it sits against, and every
  // description in the rail expands and collapses on a transition — so it is
  // re-fitted from the rail itself rather than from the gesture that moved it.
  new ResizeObserver(syncTuiThumb).observe(tuiTablist);
  // `ch` is the loaded font's cell, so the grid's own width is only final once
  // Lilex is in: measure again then, and once more as the page settles.
  if (document.fonts?.ready) document.fonts.ready.then(resizeTuiShowcase);
  window.addEventListener("resize", resizeTuiShowcase);
  syncTuiThumb();
  if (document.fonts?.ready) document.fonts.ready.then(() => syncTuiThumb());

  setTuiView("session");
}

const languageSwitchers = [...document.querySelectorAll("[data-language-switcher]")];
const closeLanguageMenus = () => {
  languageSwitchers.forEach((switcher) => {
    switcher.classList.remove("is-open");
    switcher.querySelector("[data-language-trigger]")?.setAttribute("aria-expanded", "false");
  });
};

languageSwitchers.forEach((switcher) => {
  const trigger = switcher.querySelector("[data-language-trigger]");
  trigger?.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = !switcher.classList.contains("is-open");
    closeLanguageMenus();
    switcher.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  });

  switcher.querySelectorAll("[data-language]").forEach((option) => {
    option.addEventListener("click", () => {
      applyLanguage(option.dataset.language);
      closeLanguageMenus();
    });
  });
});

document.addEventListener("click", closeLanguageMenus);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLanguageMenus();
});

botShowcase = initBotShowcase({
  getLanguage: () => currentLanguage,
  renderIcons,
  prefersReducedMotion,
});

hydrateBotAvatars(document.querySelector("#product"), {
  reducedMotion: prefersReducedMotion,
});

applyLanguage(currentLanguage, { persist: false });
