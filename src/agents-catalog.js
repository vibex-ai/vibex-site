// Full 59 user-visible built-in & catalog Agents shipped in Vibex v0.2.0
// (mirrors USER_VISIBLE_AGENT_IDS in crates/core/src/agent_config.rs and
// monochrome flags in crates/vibex-brands/src/mark_table.rs).

import aider from "./assets/agents/aider.svg";
import ampAcp from "./assets/agents/amp-acp.svg";
import antigravity from "./assets/agents/antigravity.svg";
import auggie from "./assets/agents/auggie.svg";
import autodev from "./assets/agents/autodev.svg";
import autohand from "./assets/agents/autohand.svg";
import blackbox from "./assets/agents/blackbox.svg";
import bob from "./assets/agents/bob.svg";
import cagent from "./assets/agents/cagent.svg";
import claude from "./assets/agents/claude.svg";
import clineLight from "./assets/agents/cline-light.svg";
import codebuddyCode from "./assets/agents/codebuddy-code.svg";
import codewhale from "./assets/agents/codewhale.svg";
import commandCode from "./assets/agents/command-code.svg";
import copilotLight from "./assets/agents/copilot-light.svg";
import cortexCode from "./assets/agents/cortex-code.svg";
import corustAgent from "./assets/agents/corust-agent.svg";
import crowCli from "./assets/agents/crow-cli.svg";
import crush from "./assets/agents/crush.svg";
import cursorLight from "./assets/agents/cursor-light.svg";
import deepagents from "./assets/agents/deepagents.svg";
import deepseekHarness from "./assets/agents/deepseek-harness.svg";
import devinLight from "./assets/agents/devin-light.svg";
import dimcode from "./assets/agents/dimcode.svg";
import dirac from "./assets/agents/dirac.svg";
import factoryDroid from "./assets/agents/factory-droid.svg";
import fastAgent from "./assets/agents/fast-agent.svg";
import gemini from "./assets/agents/gemini.svg";
import gitlabDuo from "./assets/agents/gitlab-duo.svg";
import glmAcpAgentLight from "./assets/agents/glm-acp-agent-light.svg";
import goose from "./assets/agents/goose.svg";
import grokLight from "./assets/agents/grok-light.svg";
import harn from "./assets/agents/harn.svg";
import hermesLight from "./assets/agents/hermes-light.svg";
import junie from "./assets/agents/junie.svg";
import kilo from "./assets/agents/kilo.svg";
import kimchi from "./assets/agents/kimchi.svg";
import kimi from "./assets/agents/kimi.svg";
import kiro from "./assets/agents/kiro.svg";
import minimaxCode from "./assets/agents/minimax-code.svg";
import minionCode from "./assets/agents/minion-code.svg";
import mistralVibe from "./assets/agents/mistral-vibe.svg";
import museCode from "./assets/agents/muse-code.svg";
import nova from "./assets/agents/nova.svg";
import omp from "./assets/agents/omp.svg";
import openaiLight from "./assets/agents/openai-light.svg";
import openclaw from "./assets/agents/openclaw.svg";
import opencode from "./assets/agents/opencode.svg";
import openhands from "./assets/agents/openhands.svg";
import piLight from "./assets/agents/pi-light.svg";
import poolside from "./assets/agents/poolside.svg";
import qoder from "./assets/agents/qoder.svg";
import qwen from "./assets/agents/qwen.svg";
import sigit from "./assets/agents/sigit.svg";
import stakpak from "./assets/agents/stakpak.svg";
import trae from "./assets/agents/trae.svg";
import vtcode from "./assets/agents/vtcode.svg";
import zcodeLight from "./assets/agents/zcode-light.svg";

// Ordered with flagship & high-frequency Agents first, followed by the full
// 59-agent ACP catalog. `mono: true` marks SVGs that use `currentColor` so CSS
// lifts them to crisp off-white on the dark page.
export const BUILT_IN_AGENTS = [
  { name: "Claude Code", logo: claude },
  { name: "Codex", logo: openaiLight },
  { name: "Google Antigravity", logo: antigravity },
  { name: "OpenCode", logo: opencode },
  { name: "ZCode", logo: zcodeLight },
  { name: "Gemini CLI", logo: gemini },
  { name: "GitHub Copilot", logo: copilotLight },
  { name: "Cursor", logo: cursorLight },
  { name: "Cline", logo: clineLight },
  { name: "Grok Build", logo: grokLight },
  { name: "Devin CLI", logo: devinLight },
  { name: "Pi", logo: piLight },
  { name: "Kimi Code CLI", logo: kimi },
  { name: "Qwen Code", logo: qwen },
  { name: "DeepSeek Harness", logo: deepseekHarness },
  { name: "Codebuddy", logo: codebuddyCode },
  { name: "Hermes", logo: hermesLight },
  { name: "TRAE CLI", logo: trae },
  { name: "OMP", logo: omp },
  { name: "Docker Agent", logo: cagent, mono: true },
  { name: "Kilo", logo: kilo, mono: true },
  { name: "Kiro", logo: kiro },
  { name: "goose", logo: goose, mono: true },
  { name: "Qoder", logo: qoder },
  { name: "Qoder CN", logo: qoder },
  { name: "Factory Droid", logo: factoryDroid, mono: true },
  { name: "GitLab Duo", logo: gitlabDuo, mono: true },
  { name: "Junie", logo: junie },
  { name: "Mistral Vibe", logo: mistralVibe },
  { name: "OpenHands", logo: openhands },
  { name: "MiniMax Code", logo: minimaxCode },
  { name: "Muse Code", logo: museCode, mono: true },
  { name: "IBM Bob", logo: bob, mono: true },
  { name: "Cortex Code", logo: cortexCode, mono: true },
  { name: "Amp", logo: ampAcp },
  { name: "Augment CLI", logo: auggie, mono: true },
  { name: "OpenClaw", logo: openclaw },
  { name: "Kimchi", logo: kimchi },
  { name: "Blackbox AI", logo: blackbox, mono: true },
  { name: "Command Code", logo: commandCode, mono: true },
  { name: "AutoDev", logo: autodev },
  { name: "Autohand Code", logo: autohand, mono: true },
  { name: "VT Code", logo: vtcode, mono: true },
  { name: "fast-agent", logo: fastAgent },
  { name: "DeepAgents", logo: deepagents, mono: true },
  { name: "Poolside", logo: poolside, mono: true },
  { name: "Stakpak", logo: stakpak, mono: true },
  { name: "GLM Agent", logo: glmAcpAgentLight },
  { name: "CodeWhale", logo: codewhale, mono: true },
  { name: "Nova", logo: nova, mono: true },
  { name: "siGit Code", logo: sigit },
  { name: "Aider", logo: aider },
  { name: "Crush", logo: crush },
  { name: "Corust Agent", logo: corustAgent, mono: true },
  { name: "crow-cli", logo: crowCli },
  { name: "DimCode", logo: dimcode },
  { name: "Dirac", logo: dirac, mono: true },
  { name: "Harn", logo: harn },
  { name: "Minion Code", logo: minionCode, mono: true },
];
