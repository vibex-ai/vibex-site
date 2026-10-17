/**
 * Regenerate the TUI showcase frames from the real client.
 *
 * The character grids on the landing page are not a drawing of the terminal
 * client — they are the terminal client. `crates/vibex-tui` ships a preview
 * example that builds a representative session and paints one frame of every
 * page through the same `view::render` the run loop calls, so this script only
 * has to run it and carry the cells over.
 *
 * ```bash
 * node scripts/tui-frames.mjs            # uses ../vibex
 * VIBEX_REPO=/path/to/vibex node scripts/tui-frames.mjs
 * ```
 *
 * Output lands in `src/tui-frames.js` (one entry per scene, rows as inline
 * markup) and `src/tui-frames.css` (one class per distinct cell style). Both
 * are committed: the site builds without a Rust toolchain, and the frames stay
 * reviewable in a diff.
 *
 * The frame size is the contract between the renderer and the page. Every
 * scene is painted at the same 104x40 grid so the terminal window never
 * changes size as the reader moves between pages, and the browser lays the
 * rows out in the same monospace cell the client measured them in.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const siteRoot = resolve(here, "..");
const repo = process.env.VIBEX_REPO ?? resolve(siteRoot, "..", "vibex");

// The grid every scene is painted on. The width is the widest frame the right
// column can hold beside the scene rail; the height is the tallest fixture the
// client draws (the session view with one of every block kind).
const COLUMNS = 104;
const ROWS = 40;

// Background of the `vibex-dark` canvas: `theme.roles.canvas`, the page a cell
// is read against. A row's trailing canvas cells carry no ink, so they are
// dropped and the screen's own background stands in for them.
const CANVAS = "13;13;13";

/**
 * The pages the showcase steps through, in the order the rail lists them.
 *
 * Every argument here is a flag the preview example already documents, so a
 * scene cannot drift from a state the client can actually reach: `session` is
 * the fixture session standing on its transcript, `running` holds the clock on
 * a live turn, and the rest are the pages the client opens on their own keys.
 */
const SCENES = [
  { key: "session", args: [] },
  { key: "running", args: ["--thinking", "--phase", "4"] },
  { key: "sessions", args: ["--welcome"] },
  { key: "create", args: ["--new"] },
  { key: "settings", args: ["--settings"] },
];

function previewBinary() {
  const explicit = process.env.VIBEX_TUI_PREVIEW;
  if (explicit) return explicit;
  for (const profile of ["debug", "release"]) {
    const candidate = resolve(repo, "target", profile, "examples", "preview");
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(
    `tui-frames: no preview binary under ${repo}/target — build it with\n` +
      `  cargo build -p vibex-tui --example preview`,
  );
}

/**
 * Split one ANSI line into runs of a single style.
 *
 * The preview's `--ansi` mode emits its own SGR per cell run and never nests,
 * so a run ends at the next escape rather than needing a terminal parser.
 */
function parseLine(line) {
  const runs = [];
  let current = { sgr: "39;49", text: "" };
  for (let index = 0; index < line.length; ) {
    if (line[index] === "\u001b") {
      const match = /^\u001b\[([0-9;]*)m/.exec(line.slice(index));
      if (match) {
        if (current.text) runs.push(current);
        current = { sgr: match[1] || "0", text: "" };
        index += match[0].length;
        continue;
      }
    }
    current.text += line[index];
    index += 1;
  }
  if (current.text) runs.push(current);
  return runs;
}

/** The style class for one SGR string, registering it on first use. */
function styleClass(sgr, styles) {
  if (!styles.has(sgr)) styles.set(sgr, styles.size);
  return `vt-${styles.get(sgr)}`;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/**
 * How each of the client's glyphs draws in the page's terminal font.
 *
 * A terminal hands every glyph the cell it was drawn in; a browser hands it the
 * advance its font says it has, and the two only agree when the font carries
 * the glyph at exactly one cell. Lilex — the client's own font, and the one the
 * page loads for the screen — carries the box drawing, the blocks, the arrows
 * and the spinner that way, and those are the glyphs that have to stay bare: a
 * rule is a run of `─` that only reads as a rule while the cells touch.
 *
 * The rest fall through to another font, which draws them `"box"`: an inline
 * box of exactly one cell around the glyph. A mark that is too wide would
 * otherwise shove the rest of its row sideways, and one that is too narrow —
 * the prompt arrow, measured at 0.85 of a cell — would pull it back, and the
 * columns after it would not be the client's anymore. The glyph is centred in
 * its cell and allowed to hang over the air beside it, the way a terminal lets
 * it.
 *
 * Anything the client draws that is not in this table stops the generator
 * instead of quietly shifting a frame: a new glyph is measured once, in the
 * browser, and added with the advance it was measured at.
 */
const GLYPH_WIDTHS = new Map([
  // Lilex's own cell: box drawing and blocks, the four arrows, the spinner,
  // the marks and dashes the transcript uses.
  ...[
    "─", "│", "┃", "═", "║", "╔", "╗", "╚", "╝", "╭", "╮", "╯", "╰",
    "█", "▁", "▔",
    "←", "↑", "→", "↓",
    "·", "•", "…", "›", "—", "–",
    "✓", "✗", "⠸",
  ].map((glyph) => [glyph, 1]),
  // Drawn from a fallback font at an advance that is not the cell's, so each is
  // pinned into one.
  ...[
    // Wider than the cell.
    "▪", "▫", "▸", "▹", "▾", "▿", "◇", "◆", "▶", "▤", "★", "●", "○", "↻",
    // Narrower than the cell: the composer's prompt arrow, which the client
    // reserves two columns for (`glyphs::PROMPT_ARROW_WIDTH`).
    "❯",
  ].map((glyph) => [glyph, "box"]),
]);

/** Draw the glyphs a font would size wrong inside a one-cell box. */
function escapeCells(text) {
  let markup = "";
  let plain = "";
  const flush = () => {
    if (!plain) return;
    markup += escapeHtml(plain);
    plain = "";
  };
  for (const glyph of text) {
    if (glyph.codePointAt(0) < 0x80) {
      plain += glyph;
      continue;
    }
    const width = GLYPH_WIDTHS.get(glyph);
    if (width === undefined) {
      throw new Error(
        `tui-frames: no measured width for ${JSON.stringify(glyph)} ` +
          `(U+${glyph.codePointAt(0).toString(16).toUpperCase()}) — measure it ` +
          `in the browser against 1ch and add it to GLYPH_WIDTHS`,
      );
    }
    if (width === 1) {
      plain += glyph;
      continue;
    }
    flush();
    markup += `<span class="vt-glyph">${escapeHtml(glyph)}</span>`;
  }
  flush();
  return markup;
}

/**
 * Render one scene to inline markup.
 *
 * Trailing cells painted in the canvas colour are dropped rather than written
 * out: a row of the transcript is mostly air, and the spaces the client pads it
 * with are the page's background, not content. Everything inside a row is kept
 * byte for byte — a raised band ends where the client ended it.
 */
function renderScene(name, lines, styles) {
  const rows = [];
  for (const line of lines) {
    const runs = parseLine(line);
    // Width of the row in cells, so the markup stops at the last inked cell
    // instead of at the last run the client happened to emit. A cell counts as
    // ink when it leaves the canvas — a raised band, a colour, a weight — or
    // when it carries a character the canvas would not have shown on its own.
    // Everything past the last of those is air the screen paints anyway.
    const canvas = `38;2;229;229;229;48;2;${CANVAS}`;
    let painted = 0;
    let width = 0;
    for (const run of runs) {
      painted += run.text.length;
      if (run.sgr !== canvas || /\S/.test(run.text)) width = painted;
    }
    let markup = "";
    let column = 0;
    for (const run of runs) {
      const remaining = width - column;
      if (remaining <= 0) break;
      const text = run.text.slice(0, remaining);
      column += text.length;
      if (!text) continue;
      if (run.sgr === canvas && /^\s*$/.test(text)) {
        // Air on the canvas: the screen already painted it.
        markup += " ".repeat(text.length);
        continue;
      }
      const style = `class="${styleClass(run.sgr, styles)}"`;
      markup += `<span ${style}>${escapeCells(text)}</span>`;
    }
    rows.push(markup.trimEnd());
  }
  // The client pads a short page to the bottom of the grid with blank rows;
  // the screen does the same, so they are not written out.
  while (rows.length && rows[rows.length - 1] === "") rows.pop();
  if (!rows.length) throw new Error(`tui-frames: scene ${name} rendered empty`);
  return rows;
}

/**
 * Where the terminal's own cursor sits: on the draft, at the end of the text
 * the reader has typed. The client draws it with the terminal's cursor rather
 * than with a glyph, so the page has to place it the same way — one cell of
 * reverse video after the draft, on the composer's first row.
 */
function caretFor(rows) {
  const marker = "┃ ❯ ";
  for (let index = rows.length - 1; index >= 0; index -= 1) {
    const text = rows[index].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    const start = text.indexOf(marker);
    if (start === -1) continue;
    const draft = text.trimEnd();
    if (draft.length <= start + marker.length) continue;
    return { row: index, column: draft.length };
  }
  return null;
}

function cssFor(styles) {
  const lines = [
    "/*",
    " * Generated by scripts/tui-frames.mjs — do not edit by hand.",
    " *",
    " * One class per cell style the terminal client emitted, taken from the",
    " * `vibex-dark` theme tokens the real renderer resolves (crates/vibex-ui",
    " * generated_tokens.rs) through crates/vibex-tui/src/theme.rs.",
    " */",
    "",
  ];
  for (const [sgr, index] of styles) {
    const parts = sgr.split(";");
    const declarations = [];
    for (let index = 0; index < parts.length; ) {
      const head = parts[index];
      if (head === "38" && parts[index + 1] === "2") {
        declarations.push(
          `color: rgb(${parts[index + 2]} ${parts[index + 3]} ${parts[index + 4]});`,
        );
        index += 5;
      } else if (head === "48" && parts[index + 1] === "2") {
        declarations.push(
          `background-color: rgb(${parts[index + 2]} ${parts[index + 3]} ${parts[index + 4]});`,
        );
        index += 5;
      } else if (head === "1") {
        declarations.push("font-weight: 700;");
        index += 1;
      } else if (head === "2") {
        declarations.push("opacity: 0.75;");
        index += 1;
      } else if (head === "3") {
        declarations.push("font-style: italic;");
        index += 1;
      } else if (head === "4") {
        declarations.push("text-decoration: underline;");
        index += 1;
      } else if (head === "9") {
        declarations.push("text-decoration: line-through;");
        index += 1;
      } else if (head === "7") {
        declarations.push("filter: invert(1);");
        index += 1;
      } else if (head === "39" || head === "49") {
        index += 1;
      } else {
        // A palette slot rather than a channel: the client only reaches this
        // tier on a terminal that asked for one, which is the frame's own
        // business and never the `vibex-dark` truecolor one drawn here.
        throw new Error(`tui-frames: unexpected SGR parameter ${sgr}`);
      }
    }
    lines.push(`.vt-${index} { ${declarations.join(" ")} }`);
  }
  lines.push("");
  return lines.join("\n");
}

const binary = previewBinary();
const styles = new Map();
const scenes = {};

for (const scene of SCENES) {
  const raw = execFileSync(
    binary,
    [String(COLUMNS), String(ROWS), "--ansi", ...scene.args],
    // The client's status band names the workspace the session runs in, and it
    // reads that from the directory it was started in — so the example is run
    // from the repository the frames are supposed to show, not from the site
    // that is asking for them.
    { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, cwd: repo },
  );
  const lines = raw.split("\n");
  const rows = renderScene(scene.key, lines, styles);
  scenes[scene.key] = { rows, caret: caretFor(rows) };
}

const module = `/**
 * Generated by scripts/tui-frames.mjs — do not edit by hand.
 *
 * One frame of the real Vibex terminal client per scene, painted by
 * crates/vibex-tui through the same \`view::render\` the client runs, with the
 * \`vibex-dark\` theme at ${COLUMNS}x${ROWS}. Regenerate with
 * \`pnpm frames\` from a checkout that has \`vibex-tui\`'s preview example built.
 * The style classes the rows reference live in \`tui-frames.css\`.
 */
export const TUI_FRAME_COLUMNS = ${COLUMNS};
export const TUI_FRAME_ROWS = ${ROWS};

export const TUI_SCENES = {
${Object.entries(scenes)
  .map(
    ([key, scene]) => `  ${key}: {
    caret: ${JSON.stringify(scene.caret)},
    rows: [
${scene.rows.map((row) => `      ${JSON.stringify(row)},`).join("\n")}
    ],
  },`,
  )
  .join("\n")}
};
`;

await mkdir(resolve(siteRoot, "src"), { recursive: true });
await writeFile(resolve(siteRoot, "src", "tui-frames.js"), module);
await writeFile(resolve(siteRoot, "src", "tui-frames.css"), cssFor(styles));
console.log(
  `tui-frames: ${SCENES.length} scenes, ${styles.size} styles, ` +
    `${COLUMNS}x${ROWS} grid`,
);
