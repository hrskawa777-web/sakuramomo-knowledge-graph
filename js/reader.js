// 学習テキストの表示：本文の描画（DOM API だけ。innerHTML は使わない）、教材ページ（?text=）、
// 知識ノードの右パネルの「概要・動画／テキスト／演習／実験」タブ、再生時刻へのジャンプ用の小さなプレーヤー。
import { parseStudyText, collectBlocks, isSafeAssetPath, formatTime, inlineText } from "./studytext.js";
import { textsForConcept, timeRefsByVideo, shortVideoLabel, STUDY_TABS } from "./textdata.js";
import { renderPlayer, watchUrl } from "./player.js";
import { createTaylorWidget } from "./widgets/taylor.js";

const TAB_LABEL = { text: "テキスト", video: "動画", exercise: "演習", experiment: "実験" };
const BLOCK_LABEL = {
  definition: "定義", theorem: "定理", proof: "証明", example: "例", note: "メモ", warning: "注意",
  exercise: "演習", experiment: "実験", interactive: "実験", code: "コード", lean: "形式証明（Lean）", video: "動画",
};
const WIDGETS = { taylor: createTaylorWidget };
const bodyCache = new Map();

// ---------- 小さな DOM ヘルパー ----------
function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of children.flat()) if (c != null) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}

function katexInto(target, tex, display) {
  if (window.katex) {
    try {
      window.katex.render(tex, target, { displayMode: display, throwOnError: false, trust: false, strict: "ignore", output: "html" });
      return target;
    } catch { /* 下の文字表示へ */ }
  }
  target.textContent = display ? tex : `$${tex}$`;
  return target;
}

// ---------- 本文の読み込み ----------
/** 教材の本文を読み、構文木にする（同じ教材は1回だけ読む） */
export async function loadBody(entry) {
  if (bodyCache.has(entry.id)) return bodyCache.get(entry.id);
  const p = (async () => {
    const res = await fetch(entry.body, { cache: "no-cache" });
    if (!res.ok) throw new Error(`本文を読み込めませんでした (${res.status})`);
    return parseStudyText(await res.text());
  })();
  bodyCache.set(entry.id, p);
  p.catch(() => bodyCache.delete(entry.id));
  return p;
}

// ---------- 描画 ----------
/**
 * ctx = { index, entry, onNode(id), onVideo(videoId, sec), onText(id, tab), compact }
 */
function renderInline(inl, ctx) {
  const frag = document.createDocumentFragment();
  for (const n of inl || []) {
    if (n.t === "text") frag.append(document.createTextNode(n.v));
    else if (n.t === "math") frag.append(katexInto(el("span", { class: "m" }), n.v, false));
    else if (n.t === "strong") frag.append(el("strong", {}, renderInline(n.children, ctx)));
    else if (n.t === "code") frag.append(el("code", { text: n.v }));
    else if (n.t === "link") frag.append(renderLink(n, ctx));
  }
  return frag;
}

function renderLink(n, ctx) {
  const tg = n.target;
  const inner = renderInline(n.children, ctx);
  if (tg.kind === "node") {
    const c = ctx.index.concepts.get(tg.id);
    if (!c) return el("span", { class: "broken-link", title: "この知識ノードはまだありません" }, inner);
    return el("a", { class: "node-link", href: `?node=${tg.id}`, title: `知識ノード：${c.title}`, onclick: (ev) => { ev.preventDefault(); ctx.onNode(tg.id); } }, inner);
  }
  if (tg.kind === "video") {
    const v = ctx.index.videos.get(tg.id);
    if (!v) return el("span", { class: "broken-link", title: "この動画は公開データにありません" }, inner);
    return el("a", {
      class: "time-link", href: watchUrl(v.youtubeId, tg.sec), target: "_blank", rel: "noopener noreferrer",
      title: `${v.title}（${formatTime(tg.sec)} から再生）`,
      onclick: (ev) => { if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button === 1) return; ev.preventDefault(); ctx.onVideo(tg.id, tg.sec); },
    }, inner);
  }
  if (tg.kind === "text") {
    return el("a", { class: "text-link", href: `?text=${tg.id}`, onclick: (ev) => { ev.preventDefault(); ctx.onText(tg.id); } }, inner);
  }
  if (tg.kind === "anchor") {
    return el("a", { href: `#${tg.id}`, onclick: (ev) => { ev.preventDefault(); scrollToId(ctx.root, tg.id); } }, inner);
  }
  if (tg.kind === "external") return el("a", { href: tg.url, target: "_blank", rel: "noopener noreferrer" }, inner);
  return el("span", {}, inner);
}

function scrollToId(root, id) {
  const t = (root || document).querySelector(`[data-sec="${CSS.escape(id)}"]`);
  t?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderBlocks(blocks, ctx, out = document.createDocumentFragment()) {
  for (const b of blocks) {
    const node = renderBlock(b, ctx);
    if (node) out.append(node);
  }
  return out;
}

function renderBlock(b, ctx) {
  switch (b.type) {
    case "heading": {
      const lv = Math.min(6, b.level + (ctx.compact ? 2 : 0));
      return el(`h${lv}`, { class: `st-h st-h${b.level}`, "data-sec": b.id, id: ctx.compact ? null : b.id }, renderInline(b.inline, ctx));
    }
    case "paragraph":
      return el("p", {}, renderInline(b.inline, ctx));
    case "list": {
      const l = el(b.ordered ? "ol" : "ul", { start: b.ordered && b.start !== 1 ? b.start : null });
      for (const it of b.items) l.append(el("li", {}, renderInline(it, ctx)));
      return l;
    }
    case "quote":
      return el("blockquote", {}, renderInline(b.inline, ctx));
    case "math":
      return katexInto(el("div", { class: "math-display", tabindex: "0", role: "math", "aria-label": b.tex }), b.tex, true);
    case "code":
      return el("figure", { class: `code-block${b.lang === "lean" ? " lean" : ""}` },
        el("figcaption", { text: b.lang === "lean" ? "Lean 4（形式証明）" : (b.lang || "code") }),
        el("pre", { tabindex: "0" }, el("code", { text: b.code })));
    case "table": {
      const t = el("table", { class: "st-table" });
      if (b.head.length) t.append(el("thead", {}, el("tr", {}, b.head.map((c) => el("th", {}, renderInline(c, ctx))))));
      t.append(el("tbody", {}, b.rows.map((r) => el("tr", {}, r.map((c) => el("td", {}, renderInline(c, ctx)))))));
      return el("div", { class: "table-wrap" }, t);
    }
    case "hr":
      return el("hr");
    case "block":
      return renderDirective(b, ctx);
    default:
      return null;
  }
}

function blockHeader(b, ctx, label) {
  return el("div", { class: "sb-head" }, el("span", { class: "sb-label", text: label }), b.title.length ? el("span", { class: "sb-title" }, renderInline(b.title, ctx)) : null);
}

function solutionDetails(b, ctx) {
  const summary = el("summary", {}, "解答を見る");
  const d = el("details", { class: "solution" }, summary, el("div", { class: "solution-body" }, renderBlocks(b.children, ctx)));
  d.addEventListener("toggle", () => { summary.textContent = d.open ? "解答を閉じる" : "解答を見る"; });
  return d;
}

function renderDirective(b, ctx) {
  const name = b.name;
  if (name === "solution") return solutionDetails(b, ctx);
  if (name === "figure") {
    const src = b.attrs.src;
    const fig = el("figure", { class: "st-figure" });
    if (src && isSafeAssetPath(src)) fig.append(el("img", { src: ctx.entry.base + src, alt: b.attrs.alt || "", loading: "lazy", decoding: "async" }));
    else fig.append(el("p", { class: "empty", text: "（図のファイル指定が不正です）" }));
    fig.append(el("figcaption", {}, renderBlocks(b.children, ctx)));
    return fig;
  }
  if (name === "interactive") {
    const box = el("section", { class: "sb sb-interactive" }, blockHeader(b, ctx, BLOCK_LABEL.interactive), renderBlocks(b.children, ctx));
    const make = WIDGETS[b.attrs.widget];
    if (make) {
      try { box.append(make(b.attrs)); } catch (e) { box.append(el("p", { class: "empty", text: `実験を表示できませんでした（${e.message}）` })); }
    } else box.append(el("p", { class: "empty", text: "この実験は準備中です。" }));
    return box;
  }
  if (name === "experiment") {
    const exp = ctx.index.experiments.get(b.attrs.id);
    const box = el("section", { class: "sb sb-experiment" }, blockHeader(b, ctx, BLOCK_LABEL.experiment), renderBlocks(b.children, ctx));
    if (exp?.status === "published" && exp.path && isSafeAssetPath(exp.path)) box.append(el("a", { class: "btn", href: exp.path }, `${exp.title} を開く`));
    else box.append(el("p", { class: "empty", text: exp ? `${exp.title}（準備中）` : "この実験は準備中です。" }));
    return box;
  }
  if (name === "video") {
    const v = ctx.index.videos.get(b.attrs.id);
    const sec = Number(b.attrs.t) || 0;
    const box = el("section", { class: "sb sb-video" }, blockHeader(b, ctx, BLOCK_LABEL.video), renderBlocks(b.children, ctx));
    if (v) box.append(el("button", { type: "button", class: "btn", onclick: () => ctx.onVideo(v.id, sec) }, `▶ ${shortVideoLabel(v)} ${formatTime(sec)} から見る`));
    return box;
  }
  const label = BLOCK_LABEL[name] || name;
  const sec = el("section", { class: `sb sb-${b.unknown ? "generic" : name}`, "data-block": name, id: b.attrs.id && !ctx.compact ? `ex-${b.attrs.id}` : null });
  sec.append(blockHeader(b, ctx, name === "lean" && b.attrs.proof ? `${label}：${b.attrs.proof}` : label));
  sec.append(renderBlocks(b.children, ctx));
  if (name === "proof" && !ctx.compact) sec.classList.add("sb-proof");
  return sec;
}

// ---------- タブの中身 ----------
function renderTextTab(parsed, ctx) {
  const art = el("article", { class: "st-body" });
  if (parsed.errors.length) art.append(el("p", { class: "empty", text: `記法の誤り：${parsed.errors.join("／")}` }));
  art.append(renderBlocks(parsed.blocks, ctx));
  return art;
}

function renderExerciseTab(parsed, ctx) {
  const ex = collectBlocks(parsed.blocks, "exercise");
  const box = el("div", { class: "st-body" });
  box.append(el("p", { class: "st-lead", text: ex.length ? `演習 ${ex.length} 問。自分で解いてから「解答を見る」を開いてください。` : "この教材には演習問題がまだありません。" }));
  box.append(renderBlocks(ex, ctx));
  return box;
}

function renderExperimentTab(parsed, ctx, concepts) {
  const blocks = collectBlocks(parsed.blocks, ["interactive", "experiment"]);
  const box = el("div", { class: "st-body" });
  box.append(renderBlocks(blocks, ctx));
  const expIds = new Set(concepts.flatMap((c) => c.experimentIds || []));
  for (const id of expIds) {
    const e = ctx.index.experiments.get(id);
    if (!e) continue;
    box.append(el("section", { class: "sb sb-experiment" }, el("div", { class: "sb-head" }, el("span", { class: "sb-label", text: "実験" }), el("span", { class: "sb-title", text: e.title })),
      el("p", { text: e.description }),
      e.status === "published" && e.path && isSafeAssetPath(e.path) ? el("a", { class: "btn", href: e.path }, "開く") : el("p", { class: "empty", text: "準備中" })));
  }
  if (!box.childElementCount) box.append(el("p", { class: "empty", text: "この教材に対応する実験はまだありません。" }));
  return box;
}

function renderVideoTab(entry, ctx) {
  const box = el("div", { class: "st-body st-videos" });
  const groups = timeRefsByVideo(entry);
  if (!groups.length) box.append(el("p", { class: "empty", text: "対応する講義動画はまだありません。" }));
  for (const g of groups) {
    const v = ctx.index.videos.get(g.videoId);
    if (!v) continue;
    const player = el("div", { class: "player" });
    renderPlayer(player, v);
    const ul = el("ul", { class: "chapter-list" });
    for (const r of g.refs) {
      ul.append(el("li", {}, el("button", { type: "button", class: "chapter", onclick: () => { renderPlayer(player, v, { autoplay: true, start: r.sec }); player.scrollIntoView({ behavior: "smooth", block: "nearest" }); } },
        el("span", { class: "chapter-time", text: formatTime(r.sec) }), el("span", { text: r.label }))));
    }
    box.append(el("section", { class: "video-group" }, el("h3", { text: shortVideoLabel(v) }),
      el("div", { class: "vg-row" }, player,
        el("div", { class: "vg-chapters" }, g.refs.length ? el("p", { class: "s", text: "教材の各節に対応する場面（押すとその時刻から再生）" }) : null, ul))));
  }
  return box;
}

function draftBanner(entry) {
  if (entry.status === "approved") return null;
  return el("div", { class: "draft-banner", role: "note" },
    el("strong", { text: "下書き" }),
    el("span", { text: "この教材は未承認の原案です。式と数値は sympy で検算済みですが、内容の確認（実際に学習しての承認）はまだです。" }));
}

function badges(entry) {
  const v = entry.verification || {};
  return el("div", { class: "st-badges" },
    entry.status === "approved" ? el("span", { class: "badge ok", text: "承認済み" }) : el("span", { class: "badge draft", text: "下書き" }),
    v.status === "passed" ? el("span", { class: "badge", title: `検算日 ${v.checkedAt || ""}`, text: `検算済み ${v.checks ? `${v.checks} 項目` : ""}` }) : el("span", { class: "badge warn", text: "未検算" }),
    entry.estimatedMinutes ? el("span", { class: "badge", text: `目安 ${entry.estimatedMinutes} 分` }) : null);
}

function tabBar(current, onPick, label) {
  const nav = el("div", { class: "study-tabs", role: "tablist", "aria-label": label });
  for (const t of STUDY_TABS) {
    nav.append(el("button", { type: "button", role: "tab", class: "study-tab", "data-tab": t, "aria-selected": String(t === current), onclick: () => onPick(t) }, TAB_LABEL[t]));
  }
  return nav;
}

// ---------- 教材ページ（?text=） ----------
/**
 * 教材ページを container に描く。
 * opts = { index, entry, tab, onNode, onVideo, onText, onTab(tab), onBack }
 */
export async function renderReader(container, opts) {
  const { entry, index } = opts;
  const concepts = (entry.conceptIds || []).map((id) => index.concepts.get(id)).filter(Boolean);
  const head = el("header", { class: "reader-head" },
    el("nav", { class: "crumbs" },
      el("button", { type: "button", class: "btn btn-quiet", onclick: opts.onBack }, "← 知識グラフに戻る"),
      concepts.map((c) => el("a", { class: "crumb-node", href: `?node=${c.id}`, onclick: (ev) => { ev.preventDefault(); opts.onNode(c.id); } }, c.title))),
    el("div", { class: "reader-sub", text: entry.subtitle || "" }),
    el("h1", { class: "reader-title", text: entry.title }),
    badges(entry));
  const tabs = tabBar(opts.tab, opts.onTab, "教材の表示切り替え");
  const main = el("div", { class: "reader-main" }, el("p", { class: "empty", text: "読み込み中…" }));
  container.replaceChildren(el("div", { class: "reader-inner" }, head, draftBanner(entry), tabs, main));

  let parsed;
  try {
    parsed = await loadBody(entry);
  } catch (e) {
    main.replaceChildren(el("p", { class: "empty", text: e.message }));
    return;
  }
  const ctx = { index, entry, onNode: opts.onNode, onVideo: opts.onVideo, onText: opts.onText, compact: false, root: container };
  if (opts.tab === "text") {
    const toc = el("nav", { class: "toc", "aria-label": "目次" });
    const det = el("details", { class: "toc-box" }, el("summary", { text: "目次" }), toc);
    if (window.matchMedia("(min-width: 1100px)").matches) det.open = true;
    const ol = el("ol");
    for (const h of parsed.headings.filter((x) => x.level === 2)) {
      ol.append(el("li", {}, el("a", { href: `#${h.id}`, onclick: (ev) => { ev.preventDefault(); scrollToId(container, h.id); } }, h.text.replace(/\$([^$]+)\$/g, "$1"))));
    }
    toc.append(ol);
    main.replaceChildren(el("div", { class: "reader-grid" }, el("aside", { class: "reader-toc" }, det), renderTextTab(parsed, ctx)));
  } else if (opts.tab === "exercise") main.replaceChildren(renderExerciseTab(parsed, ctx));
  else if (opts.tab === "experiment") main.replaceChildren(renderExperimentTab(parsed, ctx, concepts));
  else main.replaceChildren(renderVideoTab(entry, ctx));
}

// ---------- 知識ノードの右パネル ----------
/**
 * 右パネルの中身（parts）を、教材があれば「概要・動画／テキスト／演習／実験」のタブで包む。
 * study = { index, texts, onNode, onVideo, onText(id, tab) }
 */
export function mountConceptStudy(box, parts, concept, study) {
  const list = study?.texts ? textsForConcept(study.texts, concept.id) : [];
  if (!list.length) {
    box.replaceChildren(...parts);
    return;
  }
  const entry = list[0];
  const overview = el("div", { class: "study-pane", "data-pane": "overview" });
  // 概要タブの先頭近く（説明のあと）に教材カードを入れる
  const card = el("div", { class: "section text-card" },
    el("h3", { text: "学習テキスト" }),
    list.map((t) => el("a", { class: "item", href: `?text=${t.id}`, onclick: (ev) => { ev.preventDefault(); study.onText(t.id); } },
      el("span", { class: "main" },
        el("span", { class: "t" }, t.title, t.status === "approved" ? null : el("span", { class: "badge draft", text: "下書き" })),
        el("span", { class: "s", text: `${t.subtitle || ""}・10 の節と演習・動画の各場面へのリンクつき` })))));
  const insertAt = Math.min(parts.length, Math.max(0, parts.findIndex((p) => p.classList?.contains("section"))));
  const withCard = [...parts.slice(0, insertAt), card, ...parts.slice(insertAt)];
  overview.append(...withCard);

  const panel = el("div", { class: "study-pane", "data-pane": "study" });
  let current = "overview";
  const nav = el("div", { class: "study-tabs panel-tabs", role: "tablist", "aria-label": "表示の切り替え" });
  const names = { overview: "概要・動画", text: "テキスト", exercise: "演習", experiment: "実験" };
  const pick = async (t) => {
    current = t;
    nav.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === t)));
    if (t === "overview") {
      box.replaceChildren(nav, overview);
      return;
    }
    panel.replaceChildren(el("p", { class: "empty", text: "読み込み中…" }));
    box.replaceChildren(nav, panel);
    let parsed;
    try {
      parsed = await loadBody(entry);
    } catch (e) {
      panel.replaceChildren(el("p", { class: "empty", text: e.message }));
      return;
    }
    if (current !== t) return;
    const ctx = { index: study.index, entry, onNode: study.onNode, onVideo: study.onVideo, onText: study.onText, compact: true, root: panel };
    const body = t === "text" ? renderTextTab(parsed, ctx) : t === "exercise" ? renderExerciseTab(parsed, ctx) : renderExperimentTab(parsed, ctx, [concept]);
    panel.replaceChildren(
      el("div", { class: "panel-text-head" },
        el("div", {}, el("b", { text: entry.title }), entry.status === "approved" ? null : el("span", { class: "badge draft", text: "下書き" })),
        el("button", { type: "button", class: "btn", onclick: () => study.onText(entry.id, t) }, "全画面で読む")),
      body);
    box.parentElement.scrollTop = 0;
  };
  for (const t of Object.keys(names)) {
    nav.append(el("button", { type: "button", role: "tab", class: "study-tab", "data-tab": t, "aria-selected": String(t === "overview"), onclick: () => pick(t) }, names[t]));
  }
  box.replaceChildren(nav, overview);
}

// ---------- 再生時刻へのジャンプ用プレーヤー（画面の隅に出す） ----------
let dock = null;
/** 動画を指定の秒から再生する小さなプレーヤーを出す（本文の位置はそのまま） */
export function playInDock(video, sec) {
  if (!video) return;
  if (!dock) {
    dock = el("aside", { class: "dock", "aria-label": "講義動画（指定の時刻から再生）" });
    document.body.append(dock);
  }
  const player = el("div", { class: "player" });
  dock.replaceChildren(
    el("div", { class: "dock-head" },
      el("span", { class: "dock-title", text: `${shortVideoLabel(video)}　${formatTime(sec)} から` }),
      el("button", { type: "button", class: "icon-btn", "aria-label": "閉じる", onclick: closeDock }, "×")),
    player);
  renderPlayer(player, video, { autoplay: true, start: sec });
  dock.hidden = false;
  document.body.classList.add("has-dock");
}

export function closeDock() {
  if (!dock) return;
  dock.replaceChildren();
  dock.hidden = true;
  document.body.classList.remove("has-dock");
}

export { inlineText };
