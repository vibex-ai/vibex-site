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
 * Output lands in `src/tui-frames.js` (one entry per scene per language, rows as
 * inline markup) and `src/tui-frames.css` (one class per distinct cell style).
 * Both are committed: the site builds without a Rust toolchain, and the frames
 * stay reviewable in a diff.
 *
 * The frame size is the contract between the renderer and the page. Every
 * scene is painted at the same 104x40 grid so the terminal window never
 * changes size as the reader moves between pages, and the browser lays the
 * rows out in the same monospace cell the client measured them in.
 *
 * A scene is painted once per language the page speaks, because the client's
 * interface copy is translated and Chinese is twice as wide per character —
 * the wrapping in a Chinese frame is the client's own answer to a label that
 * no longer fits, which is exactly what the showcase is there to show.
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
 * scene cannot drift from a state the client can actually reach: `session` is a
 * finished turn standing on its transcript, `running` holds the clock on a live
 * one, and the rest are the pages the client opens on their own keys. All of
 * them are drawn with `--showcase`, which is the state a reader's own client is
 * in — attached to a runtime, with the desktop's session list behind it and the
 * Agent, account, model and run options the composer's line names — rather than
 * the empty one a preview builds on its own.
 */
const SCENES = [
  { key: "session", args: ["--settled"] },
  { key: "running", args: ["--thinking", "--phase", "4"] },
  { key: "sessions", args: ["--welcome"] },
  { key: "create", args: ["--new"] },
  { key: "settings", args: ["--settings"] },
];

/**
 * The languages a frame is painted in, keyed the way the page names them.
 *
 * The tag is the client's own (`Locale::tag`), so the label a reader picks in
 * the page's switcher is the label the client would resolve from a system
 * locale. The fixture conversation is the reader's data and stays English in
 * every frame; what changes is the interface around it.
 */
const LOCALES = [
  { key: "en", tag: "en" },
  { key: "zh", tag: "zh-CN" },
];

/**
 * The columns a character asks the terminal for.
 *
 * The client wraps with `unicode-width`, which counts East Asian Wide and
 * Fullwidth characters as two cells. The page has to count them the same way or
 * a Chinese row would be measured in the wrong unit — so the ranges are the
 * ones UAX #11 calls wide, and everything else (including the Ambiguous marks
 * the client also treats as narrow) is one cell.
 */
const WIDE_RANGES = [
  [0x1100, 0x115f], // Hangul Jamo
  [0x2329, 0x232a], // angle brackets
  [0x2e80, 0x303e], // CJK radicals, Kangxi, CJK punctuation
  [0x3041, 0x33ff], // kana, Bopomofo, compatibility, CJK strokes
  [0x3400, 0x4dbf], // CJK extension A
  [0x4e00, 0x9fff], // CJK unified ideographs
  [0xa000, 0xa4cf], // Yi
  [0xa960, 0xa97f], // Hangul Jamo extended A
  [0xac00, 0xd7a3], // Hangul syllables
  [0xf900, 0xfaff], // CJK compatibility ideographs
  [0xfe10, 0xfe19], // vertical forms
  [0xfe30, 0xfe6f], // CJK compatibility forms
  [0xff00, 0xff60], // fullwidth forms
  [0xffe0, 0xffe6], // fullwidth signs
  [0x1f300, 0x1f64f], // pictographs
  [0x1f900, 0x1f9ff], // supplemental pictographs
  [0x20000, 0x2fffd], // CJK extension B and beyond
  [0x30000, 0x3fffd],
];

function cellWidth(glyph) {
  const code = glyph.codePointAt(0);
  for (const [start, end] of WIDE_RANGES) {
    if (code >= start && code <= end) return 2;
  }
  return 1;
}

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

/**
 * Runs of characters that are one cell each without being listed one by one.
 *
 * The Braille block is the client's own spinner: the running mark steps around
 * the ring of a Braille cell, one dot at a time, so every cell of the block is
 * a frame it can draw. Measured at one cell in Lilex's cell, like the box
 * drawing beside it.
 */
const CELL_RANGES = [[0x2800, 0x28ff]];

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
    const code = glyph.codePointAt(0);
    if (CELL_RANGES.some(([start, end]) => code >= start && code <= end)) {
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
 * Lay one line out as cells, the way the terminal held it.
 *
 * The client draws into a 104-column buffer and the preview prints every
 * column, so a line arrives as exactly 104 symbols. A wide character — Chinese
 * copy, which the client wraps with `unicode-width` — occupies two of those
 * columns and is followed by a *spacer* symbol: the second column the client
 * skipped over, which the buffer still holds as a blank. The page has to put
 * the character back into one two-column box and drop the spacer, or a Chinese
 * row would come out one column long per wide character, and the row after it
 * would not start where the client started it.
 *
 * The line is walked once here, so every later step — where a row's ink ends,
 * where the caret sits — measures the same cells the client did.
 */
function layoutLine(runs) {
  // The line is one run of cells first, whatever style each cell carries: a
  // wide character's spacer column can land in a run of its own, and the walk
  // below has to see through that.
  const cells = [];
  for (const run of runs) {
    for (const glyph of run.text) cells.push({ glyph, sgr: run.sgr });
  }
  const pieces = [];
  let columns = 0;
  let text = null;
  const flush = () => {
    if (!text) return;
    pieces.push(text);
    text = null;
  };
  for (let index = 0; index < cells.length; index += 1) {
    const { glyph, sgr } = cells[index];
    const width = cellWidth(glyph);
    if (width === 2) {
      flush();
      pieces.push({ sgr, kind: "wide", text: glyph });
      columns += 2;
      // The column the client left under the character. It is always there — a
      // wide glyph never ends a line — and it is always blank, so anything else
      // means this table and the client disagree about the width, which is
      // worth stopping for rather than shifting a row by a cell.
      const spacer = cells[index + 1];
      if (!spacer || spacer.glyph !== " ") {
        throw new Error(
          `tui-frames: expected a blank column after ${JSON.stringify(glyph)}, ` +
            `found ${spacer ? JSON.stringify(spacer.glyph) : "nothing"} — ` +
            `cell widths disagree with the client`,
        );
      }
      index += 1;
      continue;
    }
    columns += width;
    if (!text || text.sgr !== sgr) {
      flush();
      text = { sgr, kind: "text", text: glyph };
      continue;
    }
    text.text += glyph;
  }
  flush();
  return { pieces, columns };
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
    const { pieces, columns } = layoutLine(parseLine(line));
    if (columns !== COLUMNS) {
      throw new Error(
        `tui-frames: ${name} painted a row of ${columns} columns, not ${COLUMNS}`,
      );
    }
    // Width of the row in cells, so the markup stops at the last inked cell
    // instead of at the last run the client happened to emit. A cell counts as
    // ink when it leaves the canvas — a raised band, a colour, a weight — or
    // when it carries a character the canvas would not have shown on its own.
    // Everything past the last of those is air the screen paints anyway.
    const canvas = `38;2;229;229;229;48;2;${CANVAS}`;
    const cellOf = (piece) => (piece.kind === "wide" ? 2 : piece.text.length);
    let painted = 0;
    let width = 0;
    for (const piece of pieces) {
      painted += cellOf(piece);
      if (piece.sgr !== canvas || /[^\s]/.test(piece.text)) width = painted;
    }
    let markup = "";
    let column = 0;
    for (const piece of pieces) {
      const remaining = width - column;
      if (remaining <= 0) break;
      const cells = cellOf(piece);
      column += cells;
      if (piece.sgr === canvas && piece.kind === "text" && !/[^\s]/.test(piece.text)) {
        // Air on the canvas: the screen already painted it.
        markup += " ".repeat(Math.min(cells, remaining));
        continue;
      }
      const style = `class="${styleClass(piece.sgr, styles)}"`;
      if (piece.kind === "wide") {
        markup += `<span ${style}><span class="vt-wide">${escapeHtml(piece.text)}</span></span>`;
        continue;
      }
      const text =
        cells > remaining ? piece.text.slice(0, remaining) : piece.text;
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
 * Where the terminal's own cursor sits, as the client reported it.
 *
 * The client draws the caret with the terminal's cursor rather than with a
 * glyph, so it is the one thing in a frame that is not a cell — the preview
 * prints the cell it asked for (`--cursor`), and the page places one cell of
 * reverse video there. Reading it back beats deriving it: an empty composer
 * puts the caret after the prompt arrow while the vocabulary hint is on the
 * line, and only the client knows that.
 */
function caretFrom(line) {
  const answer = /^#cursor (\d+) (\d+)$/.exec(line ?? "");
  if (!answer) return null;
  return { column: Number(answer[1]), row: Number(answer[2]) };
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
const frames = {};

for (const locale of LOCALES) {
  frames[locale.key] = {};
  for (const scene of SCENES) {
    const raw = execFileSync(
      binary,
      [
        String(COLUMNS),
        String(ROWS),
        "--ansi",
        "--cursor",
        "--showcase",
        "--locale",
        locale.tag,
        ...scene.args,
      ],
      // The client's status band names the workspace the session runs in, and
      // it reads that from the directory it was started in — so the example is
      // run from the repository the frames are supposed to show, not from the
      // site that is asking for them.
      { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, cwd: repo },
    );
    // The example prints one line per row of the grid, each closed by a
    // newline, and then the cursor it asked the terminal for: the split leaves
    // one empty string past the last row.
    const lines = raw.split("\n").slice(0, ROWS);
    const cursor = raw.split("\n").find((line) => line.startsWith("#cursor"));
    // Every row of the grid is printed whole, so a row carries exactly as many
    // symbols as the buffer has columns — a wide character and the blank column
    // beside it counted as the two cells they are. This is the client's own
    // statement of the row's width, and the walk below has to arrive at the
    // same number from the other side.
    for (const [index, line] of lines.entries()) {
      const symbols = line.replace(/\u001b\[[0-9;]*m/g, "").length;
      if (symbols !== COLUMNS) {
        throw new Error(
          `tui-frames: ${locale.key}/${scene.key} row ${index} printed ` +
            `${symbols} symbols for ${COLUMNS} columns`,
        );
      }
    }
    const rows = renderScene(`${locale.key}/${scene.key}`, lines, styles);
    frames[locale.key][scene.key] = { rows, caret: caretFrom(cursor) };
  }
}

// A frame that did not change with the language means the client was asked for
// one it does not have — an unbuilt or pre-`--locale` preview binary would
// otherwise ship the English grid under the Chinese entry and never say so.
for (const scene of SCENES) {
  const en = frames.en[scene.key].rows.join("\n");
  const zh = frames.zh[scene.key].rows.join("\n");
  if (en === zh) {
    throw new Error(
      `tui-frames: ${scene.key} painted the same frame in both languages — ` +
        `rebuild the preview example (cargo build -p vibex-tui --example preview) ` +
        `and check that it takes --locale`,
    );
  }
}

const entry = (key, scene) =>
  `    ${key}: {
      caret: ${JSON.stringify(scene.caret)},
      rows: [
${scene.rows.map((row) => `        ${JSON.stringify(row)},`).join("\n")}
      ],
    },`;

const module = `/**
 * Generated by scripts/tui-frames.mjs — do not edit by hand.
 *
 * One frame of the real Vibex terminal client per scene and per language,
 * painted by crates/vibex-tui through the same \`view::render\` the client runs,
 * with the \`vibex-dark\` theme at ${COLUMNS}x${ROWS}. The keys are the page's
 * own languages; the tags handed to the client are its \`Locale\` tags
 * (\`zh\` → \`zh-CN\`). Regenerate with \`pnpm frames\` from a checkout that has
 * \`vibex-tui\`'s preview example built. The style classes the rows reference
 * live in \`tui-frames.css\`.
 */
export const TUI_FRAME_COLUMNS = ${COLUMNS};
export const TUI_FRAME_ROWS = ${ROWS};

export const TUI_FRAMES = {
${LOCALES.map(
  (locale) => `  ${locale.key}: {
${SCENES.map((scene) => entry(scene.key, frames[locale.key][scene.key])).join("\n")}
  },`,
).join("\n")}
};
`;

await mkdir(resolve(siteRoot, "src"), { recursive: true });
await writeFile(resolve(siteRoot, "src", "tui-frames.js"), module);
await writeFile(resolve(siteRoot, "src", "tui-frames.css"), cssFor(styles));
console.log(
  `tui-frames: ${SCENES.length} scenes x ${LOCALES.length} languages, ` +
    `${styles.size} styles, ${COLUMNS}x${ROWS} grid`,
);
