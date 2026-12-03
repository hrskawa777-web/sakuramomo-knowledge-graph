// 学習テキストの記法（Markdown の小さな部分集合＋教材用ブロック）を構文木にする。
// DOM に依存しない（tests/js/studytext.test.mjs で検査）。描画は reader.js が DOM API で行い、HTML は一切解釈しない。
//
// ブロック
//   # / ## / ### 見出し、段落、- と 1. の箇条書き、> 引用、--- 区切り、| 表 |
//   $$ ... $$（ディスプレイ数式。1行でも複数行でも可）
//   ```lang ... ```（コード。lang=lean は形式証明として扱う）
//   :::name{key="value" ...} タイトル  ...  :::   （入れ子可。閉じるのは「:::」だけの行）
//     definition / theorem / proof / example / note / warning / exercise / solution /
//     figure{src alt} / interactive{widget ...} / experiment{id} / code{lang title} / lean{proof} / video{id t}
//     未知の name も壊さずに「汎用ブロック」として返す（将来の拡張用）
// インライン
//   $数式$、**太字**、`コード`、[文字](リンク先)、\$ で $ そのもの
// リンク先
//   node:<知識ノードID>  video:<動画ID>@m:ss（または @秒）  text:<教材ID>[#節]  #<節ID>  https://...

export const TEXT_ID = /^[a-z][a-z0-9_]{1,63}$/;
export const KNOWN_BLOCKS = new Set([
  "definition", "theorem", "proof", "example", "note", "warning", "exercise", "solution",
  "figure", "interactive", "experiment", "code", "lean", "video",
]);

/** "4:26" / "1:02:03" / "266" → 秒。不正なら null */
export function parseTime(s) {
  const str = String(s ?? "").trim();
  if (/^\d{1,5}$/.test(str)) return Number(str);
  const m = str.match(/^(?:(\d{1,2}):)?(\d{1,3}):(\d{2})$/);
  if (!m) return null;
  const sec = Number(m[3]);
  if (sec >= 60) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + sec;
}

/** 秒 → "4:26" */
export function formatTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

/** リンク先を分類する。javascript: などは invalid */
export function classifyLink(href) {
  const h = String(href ?? "").trim();
  let m;
  if ((m = h.match(/^node:([a-z][a-z0-9_]{1,63})$/))) return { kind: "node", id: m[1] };
  if ((m = h.match(/^video:([a-z][a-z0-9_]{1,63})(?:@([0-9:]+))?$/))) {
    const sec = m[2] == null ? 0 : parseTime(m[2]);
    return sec == null ? { kind: "invalid", href: h } : { kind: "video", id: m[1], sec };
  }
  if ((m = h.match(/^text:([a-z][a-z0-9_]{1,63})(?:#([a-z0-9_-]{1,64}))?$/))) return { kind: "text", id: m[1], anchor: m[2] || null };
  if ((m = h.match(/^#([a-z0-9_-]{1,64})$/))) return { kind: "anchor", id: m[1] };
  if (/^https:\/\/[^\s"'<>]+$/.test(h)) return { kind: "external", url: h };
  return { kind: "invalid", href: h };
}

/** 相対パスとして安全か（教材フォルダーの中だけ。.. や絶対パス・スキームは不可） */
export function isSafeAssetPath(p) {
  const s = String(p ?? "");
  return /^[A-Za-z0-9_\-./]+$/.test(s) && !s.includes("..") && !s.startsWith("/") && !s.includes("//");
}

// ---------------- インライン ----------------

/** インライン記法を [{t:"text"|"math"|"strong"|"code"|"link", ...}] にする */
export function parseInline(src) {
  const s = String(src ?? "");
  const out = [];
  let buf = "";
  const flush = () => {
    if (buf) out.push({ t: "text", v: buf });
    buf = "";
  };
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\" && (s[i + 1] === "$" || s[i + 1] === "*" || s[i + 1] === "`" || s[i + 1] === "[" || s[i + 1] === "\\")) {
      buf += s[i + 1];
      i += 2;
      continue;
    }
    if (ch === "$") {
      const close = findClose(s, "$", i + 1);
      if (close > i + 1) {
        flush();
        out.push({ t: "math", v: s.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }
    if (ch === "`") {
      const close = s.indexOf("`", i + 1);
      if (close > i + 1) {
        flush();
        out.push({ t: "code", v: s.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }
    if (ch === "*" && s[i + 1] === "*") {
      const close = s.indexOf("**", i + 2);
      if (close > i + 2) {
        flush();
        out.push({ t: "strong", children: parseInline(s.slice(i + 2, close)) });
        i = close + 2;
        continue;
      }
    }
    if (ch === "[") {
      const m = matchLink(s, i);
      if (m) {
        flush();
        out.push({ t: "link", children: parseInline(m.text), href: m.href, target: classifyLink(m.href) });
        i = m.end;
        continue;
      }
    }
    buf += ch;
    i++;
  }
  flush();
  return out;
}

/** $ の閉じを探す（\$ は飛ばす） */
function findClose(s, mark, from) {
  for (let j = from; j < s.length; j++) {
    if (s[j] === "\\") { j++; continue; }
    if (s[j] === mark) return j;
  }
  return -1;
}

/** [text](href) を読む。text の中の $...$ は数式として扱う（] を含んでもよい） */
function matchLink(s, i) {
  let j = i + 1;
  let depth = 0;
  while (j < s.length) {
    if (s[j] === "$") {
      const c = findClose(s, "$", j + 1);
      if (c < 0) return null;
      j = c + 1;
      continue;
    }
    if (s[j] === "[") depth++;
    else if (s[j] === "]") {
      if (depth === 0) break;
      depth--;
    }
    j++;
  }
  if (j >= s.length || s[j + 1] !== "(") return null;
  const close = s.indexOf(")", j + 2);
  if (close < 0) return null;
  const href = s.slice(j + 2, close);
  if (/\s/.test(href.trim()) || !href.trim()) return null;
  return { text: s.slice(i + 1, j), href: href.trim(), end: close + 1 };
}

// ---------------- ブロック ----------------

const DIRECTIVE_OPEN = /^:::([a-z][a-z0-9_-]{0,31})(\{[^}]*\})?\s*(.*)$/;
const ATTR_RE = /([a-z][a-z0-9_-]{0,31})\s*=\s*"([^"]*)"/g;

/** {key="v" k2="v2"} → {key: "v", k2: "v2"} */
export function parseAttrs(raw) {
  const attrs = {};
  if (!raw) return attrs;
  for (const m of raw.matchAll(ATTR_RE)) attrs[m[1]] = m[2];
  return attrs;
}

/** 見出しの文字列から節 ID を作る（"6.2 テイラーの定理の証明" → "s6-2"。番号が無ければ連番） */
function headingId(text, counter) {
  const m = String(text).match(/^(\d+(?:\.\d+)*)[.\s]/);
  if (m) return "s" + m[1].replace(/\./g, "-");
  counter.n += 1;
  return `h${counter.n}`;
}

/**
 * 本文を構文木にする。
 * @returns {{blocks: Block[], headings: {level, id, text}[], errors: string[]}}
 */
export function parseStudyText(md) {
  const lines = String(md ?? "").replace(/\r\n?/g, "\n").split("\n");
  const root = { type: "root", children: [] };
  const stack = [root];
  const headings = [];
  const errors = [];
  const counter = { n: 0 };
  let para = [];
  let list = null;
  let quote = null;
  let i = 0;

  const top = () => stack[stack.length - 1];
  const push = (b) => top().children.push(b);
  const flushPara = () => {
    if (para.length) push({ type: "paragraph", inline: parseInline(para.join(" ")) });
    para = [];
  };
  const flushList = () => {
    if (list) push(list);
    list = null;
  };
  const flushQuote = () => {
    if (quote) push({ type: "quote", inline: parseInline(quote.join(" ")) });
    quote = null;
  };
  const flushAll = () => { flushPara(); flushList(); flushQuote(); };

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trimEnd();
    const trimmed = line.trim();

    // ブロックの閉じ
    if (trimmed === ":::") {
      flushAll();
      if (stack.length > 1) stack.pop();
      else errors.push(`${i + 1} 行目：対応する ::: の開始がありません`);
      i++;
      continue;
    }
    // ブロックの開始
    const dm = trimmed.match(DIRECTIVE_OPEN);
    if (dm) {
      flushAll();
      const block = { type: "block", name: dm[1], attrs: parseAttrs(dm[2]), title: dm[3] ? parseInline(dm[3]) : [], titleText: dm[3] || "", children: [], line: i + 1 };
      if (!KNOWN_BLOCKS.has(dm[1])) block.unknown = true;
      push(block);
      stack.push(block);
      i++;
      continue;
    }
    // コード
    const fence = trimmed.match(/^```([A-Za-z0-9_+-]*)\s*$/);
    if (fence) {
      flushAll();
      const body = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "```") body.push(lines[i++]);
      if (i >= lines.length) errors.push("``` が閉じていません");
      i++;
      push({ type: "code", lang: fence[1].toLowerCase(), code: body.join("\n") });
      continue;
    }
    // ディスプレイ数式
    if (trimmed.startsWith("$$")) {
      flushAll();
      let rest = trimmed.slice(2);
      if (rest.endsWith("$$") && rest.length >= 2) {
        push({ type: "math", tex: rest.slice(0, -2).trim() });
        i++;
        continue;
      }
      const body = [rest];
      i++;
      while (i < lines.length && !lines[i].trim().endsWith("$$")) body.push(lines[i++]);
      if (i < lines.length) body.push(lines[i].trim().slice(0, -2));
      else errors.push("$$ が閉じていません");
      i++;
      push({ type: "math", tex: body.join("\n").trim() });
      continue;
    }
    // 空行
    if (!trimmed) {
      flushAll();
      i++;
      continue;
    }
    // 見出し
    const hm = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      flushAll();
      const level = hm[1].length;
      const id = headingId(hm[2], counter);
      const h = { type: "heading", level, id, text: hm[2], inline: parseInline(hm[2]) };
      headings.push({ level, id, text: hm[2] });
      push(h);
      i++;
      continue;
    }
    if (/^---+$/.test(trimmed)) {
      flushAll();
      push({ type: "hr" });
      i++;
      continue;
    }
    // 表
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushAll();
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().slice(1, -1).split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells.map(parseInline));
        i++;
      }
      push({ type: "table", head: rows[0] || [], rows: rows.slice(1) });
      continue;
    }
    // 引用
    if (trimmed.startsWith(">")) {
      flushPara();
      flushList();
      (quote ||= []).push(trimmed.replace(/^>\s?/, ""));
      i++;
      continue;
    }
    // 箇条書き
    const lm = trimmed.match(/^(?:([-*])|(\d+)\.)\s+(.*)$/);
    if (lm) {
      flushPara();
      flushQuote();
      const ordered = !!lm[2];
      if (!list || list.ordered !== ordered) {
        flushList();
        list = { type: "list", ordered, start: ordered ? Number(lm[2]) : 1, items: [] };
      }
      list.items.push(lm[3]);
      i++;
      continue;
    }
    // 箇条書きの続き（字下げされた行）
    if (list && /^\s{2,}/.test(raw)) {
      list.items[list.items.length - 1] += " " + trimmed;
      i++;
      continue;
    }
    flushList();
    flushQuote();
    para.push(trimmed);
    i++;
  }
  flushAll();
  if (stack.length > 1) errors.push(`::: が ${stack.length - 1} 個閉じていません（${stack.slice(1).map((b) => `${b.line} 行目の ${b.name}`).join("、")}）`);
  // 箇条書きの項目をインライン化
  walk(root.children, (b) => {
    if (b.type === "list") b.items = b.items.map((it) => parseInline(it));
  });
  return { blocks: root.children, headings, errors };
}

/** ブロックを深さ優先でたどる */
export function walk(blocks, fn) {
  for (const b of blocks) {
    fn(b);
    if (b.children) walk(b.children, fn);
  }
}

/** インライン列をたどる */
function walkInline(inl, fn) {
  for (const n of inl || []) {
    fn(n);
    if (n.children) walkInline(n.children, fn);
  }
}

/** 本文中のすべてのリンクを集める：[{href, target}] */
export function collectLinks(blocks) {
  const out = [];
  const visit = (inl) => walkInline(inl, (n) => { if (n.t === "link") out.push({ href: n.href, target: n.target }); });
  walk(blocks, (b) => {
    if (b.inline) visit(b.inline);
    if (b.title) visit(b.title);
    if (b.type === "list") b.items.forEach(visit);
    if (b.type === "table") [b.head, ...b.rows].forEach((r) => r.forEach(visit));
  });
  return out;
}

/** 名前の一致するブロックを集める（演習・実験タブ用） */
export function collectBlocks(blocks, names) {
  const set = new Set(Array.isArray(names) ? names : [names]);
  const out = [];
  walk(blocks, (b) => { if (b.type === "block" && set.has(b.name)) out.push(b); });
  return out;
}

/** インライン列から文字だけを取り出す（目次・aria-label 用） */
export function inlineText(inl) {
  let s = "";
  walkInline(inl, (n) => {
    if (n.t === "text" || n.t === "code") s += n.v;
    else if (n.t === "math") s += n.v;
  });
  return s;
}
