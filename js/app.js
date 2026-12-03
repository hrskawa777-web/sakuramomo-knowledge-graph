// SMKG メイン：データ読み込み → 一覧・グラフ・詳細パネル → ディープリンク
// 表示はすべて textContent / DOM API で組み立てる（データ中の HTML は解釈しない）。
import { loadAll, buildIndex, relatedGroups, seriesEpisodes, formatDuration } from "./data.js";
import { buildSearchEntry, search, matchesFilter, splitMath } from "./search.js";
import { parseQuery, resolveDeepLink, buildQuery } from "./router.js";
import { renderPlayer } from "./player.js";
import { createGraph } from "./graph.js";
import { loadTexts } from "./textdata.js";
import { renderReader, mountConceptStudy, playInDock, closeDock } from "./reader.js";

const $ = (sel) => document.querySelector(sel);
const MOBILE = window.matchMedia("(max-width: 899px)");
const STARTERS = ["hs1_quadratic_functions", "hs3_differentiation", "real_number_completeness", "taylor_theorem", "gaussian_integral", "fourier_analysis", "cauchy_integral_theorem", "galois_fundamental_theorem", "riemann_zeta", "special_relativity"];
const LEVEL_LABEL = { 1: "高校", 2: "大学初級", 3: "大学標準", 4: "大学発展", 5: "研究・未解決" };

const state = {
  index: null,
  entries: [],
  graph: null,
  conceptId: null,
  videoId: null,
  colorMode: "field",
  local: false,
  depth: 2,
  filter: { levels: null, categories: null, fields: null },
  query: "",
  texts: new Map(), // 学習テキスト（id → entry）
  reader: null, // 教材ページを開いているとき { textId, tab }
};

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
function swatch(color) {
  const s = el("span", { class: "sw" });
  s.style.background = color;
  return s;
}

/** "$...$" を KaTeX で描いたノード列にする（KaTeX が無ければ文字のまま） */
function richText(text, tag = "p", cls = null) {
  const box = el(tag, { class: cls });
  for (const seg of splitMath(text)) {
    if (seg.type === "text") box.append(document.createTextNode(seg.value));
    else box.append(mathSpan(seg.value, false));
  }
  return box;
}
function mathSpan(tex, display) {
  const span = el("span");
  if (window.katex) {
    try {
      window.katex.render(tex, span, { displayMode: display, throwOnError: false, trust: false, strict: "ignore", output: "html" });
      return span;
    } catch { /* 下の文字表示へ */ }
  }
  span.textContent = display ? tex : `$${tex}$`;
  return span;
}

/** 動画の表示名：講座名の接頭辞（例「微分積分 」）を省く */
function videoLabel(v) {
  const s = state.index.series.get(v.seriesId);
  const p = s?.shortTitle ? `${s.shortTitle} ` : "";
  return p && v.title.startsWith(p) ? v.title.slice(p.length) : v.title;
}

function colorOf(c) {
  const map = state.colorMode === "field" ? state.index.fields : state.index.categories;
  return map.get(state.colorMode === "field" ? c.field : c.category)?.color || "#888";
}

// ---------- 通知 ----------
function notify(msg) {
  if (!msg) return;
  $("#notice-text").textContent = msg;
  $("#notice").hidden = false;
}

// ---------- 一覧（左パネル） ----------
function conceptItem(c, sub) {
  const btn = el("button", { type: "button", class: "item", "data-concept": c.id, onclick: () => selectConcept(c.id, { from: "list" }) },
    swatch(colorOf(c)),
    el("span", { class: "main" }, el("span", { class: "t", text: c.title }), el("span", { class: "s", text: sub })),
  );
  if (c.id === state.conceptId) btn.setAttribute("aria-current", "true");
  return el("li", {}, btn);
}
function conceptSub(c) {
  const f = state.index.fields.get(c.field)?.label || "";
  const n = c.videoIds.length;
  return `${f}・難易度${c.level}・${n ? `動画${n}本` : "動画準備中"}`;
}
function visibleConcepts() {
  return [...state.index.concepts.values()].filter((c) => matchesFilter(c, state.filter));
}

function renderConceptList() {
  const box = $("#concept-list");
  box.replaceChildren();
  const byField = new Map();
  for (const c of visibleConcepts()) {
    if (!byField.has(c.field)) byField.set(c.field, []);
    byField.get(c.field).push(c);
  }
  for (const [fid, f] of state.index.fields) {
    const list = byField.get(fid);
    if (!list?.length) continue;
    list.sort((a, b) => a.level - b.level);
    box.append(el("div", { class: "group-title", text: f.label }), el("ul", { class: "item-list" }, list.map((c) => conceptItem(c, `難易度${c.level}・${c.videoIds.length ? `動画${c.videoIds.length}本` : "動画準備中"}`))));
  }
  if (!box.childElementCount) box.append(el("p", { class: "empty", text: "絞り込みに合う知識ノードがありません。" }));
}

function renderSearch() {
  const sec = $("#search-results");
  const list = $("#search-list");
  list.replaceChildren();
  if (!state.query.trim()) {
    sec.hidden = true;
    return;
  }
  const hits = search(state.entries, state.query).map((h) => state.index.concepts.get(h.id)).filter((c) => c && matchesFilter(c, state.filter));
  $("#search-count").textContent = `${hits.length}件`;
  for (const c of hits) list.append(conceptItem(c, conceptSub(c)));
  if (!hits.length) list.append(el("li", { class: "empty", text: "見つかりませんでした。別のことば（例：積分、級数、行列）で試してください。" }));
  sec.hidden = false;
}

function renderSeriesList() {
  const box = $("#series-list");
  box.replaceChildren();
  for (const s of state.index.series.values()) {
    const eps = seriesEpisodes(state.index, s.id);
    const total = eps.reduce((n, e) => n + e.videos.length, 0);
    if (!total) continue;
    const det = el("details", { class: "series" }, el("summary", { text: `${s.title}（${total}本）` }));
    if (s.playlistId && /^PL[A-Za-z0-9_-]+$/.test(s.playlistId)) {
      det.append(el("p", { class: "s" }, el("a", { href: `https://www.youtube.com/playlist?list=${s.playlistId}`, target: "_blank", rel: "noopener noreferrer", text: "YouTube の再生リストで見る" })));
    }
    for (const ep of eps) {
      const epDet = el("details", { class: "episode" }, el("summary", { text: `${ep.label}（${ep.videos.length}本）` }));
      const ul = el("ul", { class: "item-list" });
      for (const v of ep.videos) {
        ul.append(el("li", {}, el("button", { type: "button", class: "item", "data-video": v.id, onclick: () => selectVideo(v.id) },
          el("span", { class: "main" }, el("span", { class: "t", text: videoLabel(v) })),
          el("span", { class: "dur", text: formatDuration(v.durationSeconds) }))));
      }
      epDet.append(ul);
      det.append(epDet);
    }
    box.append(det);
  }
}

function renderFilters() {
  const idx = state.index;
  const catBox = $("#filter-categories");
  catBox.replaceChildren();
  const usedCats = new Set([...idx.concepts.values()].map((c) => c.category));
  for (const [id, c] of idx.categories) {
    if (!usedCats.has(id)) continue;
    const on = !state.filter.categories || state.filter.categories.has(id);
    catBox.append(el("button", { type: "button", class: "chip", "aria-pressed": String(on), onclick: () => toggleSet("categories", id, [...usedCats]) }, swatch(c.color), c.label));
  }
  const fBox = $("#filter-fields");
  if (fBox) {
    fBox.replaceChildren();
    fBox.classList.add("compact");
    const usedFields = [...idx.fields.keys()].filter((id) => [...idx.concepts.values()].some((c) => c.field === id));
    for (const id of usedFields) {
      const f = idx.fields.get(id);
      const on = !state.filter.fields || state.filter.fields.has(id);
      fBox.append(el("button", { type: "button", class: "chip", "aria-pressed": String(on), onclick: () => toggleSet("fields", id, usedFields) }, swatch(f.color), f.label));
    }
    if (state.filter.fields) fBox.append(el("button", { type: "button", class: "chip", onclick: () => { state.filter.fields = null; applyFilter(); } }, "すべての分野"));
  }
  const lvBox = $("#filter-levels");
  lvBox.replaceChildren();
  for (let lv = 1; lv <= 5; lv++) {
    const on = !state.filter.levels || state.filter.levels.has(lv);
    lvBox.append(el("button", { type: "button", class: "chip", "aria-pressed": String(on), title: LEVEL_LABEL[lv], onclick: () => toggleSet("levels", lv, [1, 2, 3, 4, 5]) }, `${lv} ${LEVEL_LABEL[lv]}`));
  }
  const legend = $("#legend");
  legend.replaceChildren();
  const map = state.colorMode === "field" ? idx.fields : idx.categories;
  const used = new Set([...idx.concepts.values()].map((c) => (state.colorMode === "field" ? c.field : c.category)));
  for (const [id, item] of map) if (used.has(id)) legend.append(el("li", {}, swatch(item.color), item.label));
}

function toggleSet(key, value, all) {
  const cur = state.filter[key] ? new Set(state.filter[key]) : new Set(all);
  if (cur.has(value)) cur.delete(value);
  else cur.add(value);
  state.filter[key] = cur.size === all.length ? null : cur;
  applyFilter();
}

function applyFilter() {
  renderFilters();
  renderConceptList();
  renderSearch();
  const f = state.filter;
  state.graph?.setFilter(f.levels || f.categories || f.fields ? new Set(visibleConcepts().map((c) => c.id)) : null);
}

// ---------- 詳細（右パネル） ----------
function renderWelcome() {
  const idx = state.index;
  const box = $("#detail");
  box.replaceChildren(
    el("div", { class: "welcome" },
      el("h2", { text: "知識のつながりから講義を探す" }),
      el("div", { class: "welcome-hero" },
        el("img", { class: "chara", src: "assets/characters/sakura.webp", alt: "サクラ", width: 255, height: 409, loading: "lazy" }),
        el("p", { class: "bubble" }, el("b", { text: "サクラ" }), "数学・物理の知識をノード、前提・応用・発展の関係を線で結んだ地図だよ。気になるノードを選ぶと、説明と講義動画が出てくるよ。")),
      el("div", { class: "welcome-hero right" },
        el("img", { class: "chara", src: "assets/characters/momo.webp", alt: "モモ", width: 228, height: 409, loading: "lazy" }),
        el("p", { class: "bubble" }, el("b", { text: "モモ" }), "左の「分野」で絞り込んだり、ノードを選んで「局所グラフ」にすると、つながりだけを見られるよ。")),
      el("p", { class: "motto", text: "数学を勉強してから面白いことをするのではなく、面白いことを理解したくて数学を勉強する。" }),
      el("div", { class: "stats" },
        el("div", { class: "stat" }, el("b", { text: idx.concepts.size }), el("span", { text: "知識ノード" })),
        el("div", { class: "stat" }, el("b", { text: idx.videos.size }), el("span", { text: "公開講義" })),
        el("div", { class: "stat" }, el("b", { text: idx.relations.length }), el("span", { text: "つながり" }))),
      el("div", { class: "section" }, el("h3", { text: "ここから始める" }),
        el("div", { class: "starters" }, STARTERS.filter((id) => idx.concepts.has(id)).map((id) =>
          el("button", { type: "button", class: "btn", onclick: () => selectConcept(id, { from: "detail" }) }, idx.concepts.get(id).title)))),
      el("p", { class: "s", text: `※ 一般公開を確認した講義動画だけを載せています（${[...idx.series.values()].filter((s) => [...idx.videos.values()].some((v) => v.seriesId === s.id)).length} 講座）。点線のノードは講義動画を準備中です。` }),
    ),
  );
}

function relList(items) {
  const ul = el("ul", { class: "item-list" });
  for (const it of items) {
    const c = state.index.concepts.get(it.id);
    ul.append(el("li", {}, el("button", { type: "button", class: "item", title: it.relation.description, onclick: () => selectConcept(c.id, { from: "detail" }) },
      swatch(colorOf(c)),
      el("span", { class: "main" },
        el("span", { class: "t" }, el("span", { class: "rel-label", text: it.label }), c.title),
        el("span", { class: "s", text: it.relation.description })))));
  }
  return ul;
}

function renderDetail() {
  const idx = state.index;
  const c = idx.concepts.get(state.conceptId);
  if (!c) return renderWelcome();
  const box = $("#detail");
  const cat = idx.categories.get(c.category);
  const fld = idx.fields.get(c.field);
  const parts = [
    el("div", { class: "d-meta" },
      cat ? el("span", { class: "tag" }, swatch(cat.color), cat.label) : null,
      fld ? el("span", { class: "tag" }, swatch(fld.color), fld.label) : null,
      el("span", { class: "tag", title: LEVEL_LABEL[c.level] }, el("span", { class: "level", text: "★".repeat(c.level) + "☆".repeat(5 - c.level) }), ` ${LEVEL_LABEL[c.level]}`)),
    el("h2", { class: "d-title", text: c.title }),
    c.titleEn ? el("div", { class: "d-title-en", text: c.titleEn }) : null,
    richText(c.description, "p", "d-desc"),
    c.formula ? el("div", { class: "d-formula" }, mathSpan(c.formula, true)) : null,
  ];

  // 動画
  const vids = c.videoIds.map((id) => idx.videos.get(id)).filter(Boolean);
  const vSec = el("div", { class: "section" }, el("h3", { text: `講義動画${vids.length ? `（${vids.length}本）` : ""}` }));
  if (vids.length) {
    const current = vids.find((v) => v.id === state.videoId) || vids[0];
    const player = el("div", { class: "player" });
    renderPlayer(player, current);
    const ul = el("ul", { class: "item-list" });
    for (const v of vids) {
      const b = el("button", { type: "button", class: "item", onclick: () => selectVideo(v.id, { conceptId: c.id }) },
        el("span", { class: "main" }, el("span", { class: "t", text: v.seriesId === vids[0].seriesId ? videoLabel(v) : v.title })),
        el("span", { class: "dur", text: formatDuration(v.durationSeconds) }));
      if (v.id === current.id) b.setAttribute("aria-current", "true");
      ul.append(el("li", {}, b));
    }
    vSec.append(player, ul);
  } else {
    vSec.append(el("p", { class: "empty", text: c.videoStatusNote || "このテーマの講義動画は準備中です。" }));
  }
  parts.push(vSec);

  // 関係
  const g = relatedGroups(idx, c.id);
  const sections = [
    ["before", "前提知識（先に学ぶとよい）"],
    ["after", "この先へ（応用・発展・次の講義）"],
    ["related", "関連する知識"],
  ];
  for (const [key, title] of sections) {
    const s = el("div", { class: "section" }, el("h3", { text: title }));
    s.append(g[key].length ? relList(g[key]) : el("p", { class: "empty", text: key === "before" ? "このデータでは前提知識は登録されていません。" : "まだ登録されていません。" }));
    parts.push(s);
  }

  // 実験・リソース
  const exps = c.experimentIds.map((id) => idx.experiments.get(id)).filter(Boolean);
  if (exps.length) {
    const s = el("div", { class: "section" }, el("h3", { text: "数学実験室" }));
    const ul = el("ul", { class: "item-list" });
    for (const e of exps) {
      const body = el("span", { class: "main" }, el("span", { class: "t", text: e.title + (e.status === "published" ? "" : "（準備中）") }), el("span", { class: "s", text: e.description }));
      ul.append(el("li", {}, e.status === "published" && e.path ? el("a", { class: "item", href: e.path }, body) : el("div", { class: "item" }, body)));
    }
    s.append(ul);
    parts.push(s);
  }
  if (c.resources?.length) {
    const s = el("div", { class: "section" }, el("h3", { text: "資料・リソース" }));
    const ul = el("ul", { class: "item-list" });
    for (const r of c.resources) {
      if (!/^(https:\/\/|[A-Za-z0-9_\-./]+$)/.test(r.url)) continue;
      ul.append(el("li", {}, el("a", { class: "item", href: r.url, target: "_blank", rel: "noopener noreferrer" },
        el("span", { class: "main" }, el("span", { class: "t", text: r.title }), el("span", { class: "s", text: r.description || r.type })))));
    }
    s.append(ul);
    parts.push(s);
  }

  parts.push(el("div", { class: "actions" },
    el("button", { type: "button", class: "btn", onclick: () => { setLocal(true); showTab("graph"); } }, "局所グラフで見る"),
    el("button", { type: "button", class: "btn", onclick: (ev) => copyLink(ev.currentTarget) }, "このページのリンクをコピー")));

  mountConceptStudy(box, parts.filter(Boolean), c, studyCtx());
  box.parentElement.scrollTop = 0;
}

// ---------- 学習テキスト ----------
function studyCtx() {
  return {
    index: state.index,
    texts: state.texts,
    onNode: (id) => { closeReader(); selectConcept(id, { from: "detail" }); },
    onVideo: (videoId, sec) => playInDock(state.index.videos.get(videoId), sec),
    onText: (id, tab = "text") => openReader(id, tab),
  };
}

function openReader(textId, tab = "text", { push = true } = {}) {
  const entry = state.texts.get(textId);
  if (!entry) {
    notify(`学習テキスト「${textId}」は見つかりませんでした。トップを表示しています。`);
    closeReader();
    return false;
  }
  state.reader = { textId, tab };
  document.body.dataset.view = "reader";
  const box = $("#reader");
  box.hidden = false;
  document.title = `${entry.title}｜学習テキスト｜サクラとモモの知識グラフ`;
  const ctx = studyCtx();
  renderReader(box, {
    ...ctx,
    entry,
    tab,
    onTab: (t) => openReader(textId, t),
    onBack: () => { closeReader(); selectConcept(entry.conceptIds?.[0] || null, { from: "detail" }); },
  });
  updateUrl(push);
  window.scrollTo(0, 0);
  return true;
}

function closeReader() {
  if (!state.reader) return;
  state.reader = null;
  delete document.body.dataset.view;
  $("#reader").hidden = true;
  $("#reader").replaceChildren();
  document.title = "サクラとモモの知識グラフ";
  closeDock();
}

async function copyLink(btn) {
  try {
    await navigator.clipboard.writeText(location.href);
    btn.textContent = "コピーしました";
  } catch {
    btn.textContent = "コピーできませんでした（アドレス欄から共有してください）";
  }
}

// ---------- 選択・URL ----------
function updateUrl(push) {
  const q = state.reader
    ? buildQuery({ textId: state.reader.textId, tab: state.reader.tab })
    : buildQuery({ conceptId: state.conceptId, videoId: state.videoId });
  const url = `${location.pathname}${q}`;
  if (url === `${location.pathname}${location.search}`) return;
  history[push ? "pushState" : "replaceState"]({ conceptId: state.conceptId, videoId: state.videoId, reader: state.reader }, "", url);
}

function markCurrentInLists() {
  document.querySelectorAll(".pane-left .item[data-concept]").forEach((b) => b.toggleAttribute("aria-current", b.dataset.concept === state.conceptId));
  document.querySelectorAll(".pane-left .item[data-video]").forEach((b) => b.toggleAttribute("aria-current", b.dataset.video === state.videoId));
  document.querySelectorAll(".pane-left .item[aria-current]").forEach((b) => b.setAttribute("aria-current", "true"));
}

function selectConcept(id, { from = "app", push = true, videoId = null } = {}) {
  state.conceptId = id && state.index.concepts.has(id) ? id : null;
  state.videoId = state.conceptId ? videoId : null;
  renderDetail();
  state.graph?.select(state.conceptId, { center: from !== "graph" });
  markCurrentInLists();
  updateUrl(push);
  if (state.conceptId && MOBILE.matches && from !== "graph-keep") showTab("detail");
}

function selectVideo(videoId, { conceptId = null } = {}) {
  const v = state.index.videos.get(videoId);
  if (!v) return;
  const cid = conceptId && v.conceptIds.includes(conceptId) ? conceptId : v.conceptIds[0];
  selectConcept(cid, { from: "list", videoId });
}

function setLocal(on) {
  state.local = on && !!state.conceptId;
  $("#mode-full").setAttribute("aria-pressed", String(!state.local));
  $("#mode-local").setAttribute("aria-pressed", String(state.local));
  state.graph?.setLocal(state.local ? state.conceptId : null, state.depth);
  if (!state.local && state.conceptId) state.graph?.select(state.conceptId);
}

function showTab(tab) {
  document.body.dataset.tab = tab;
  document.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.tab === tab)));
  if (tab === "graph") requestAnimationFrame(() => {
    state.graph?.resize();
    if (state.conceptId && !state.local) state.graph?.focus(state.conceptId);
    else state.graph?.fit();
  });
}

function applyLocation(push = false) {
  const parsed = parseQuery(location.search);
  if (parsed.text) {
    if (parsed.invalid.length) notify(`不正な指定（${parsed.invalid.join("、")}）は無視しました。`);
    if (openReader(parsed.text, parsed.tab || "text", { push: false })) return;
    parsed.text = null;
  } else closeReader();
  const res = resolveDeepLink(parsed, state.index);
  if (res.errors.length) notify(`${res.errors.join("／")}。トップを表示しています。`);
  selectConcept(res.conceptId, { push, videoId: res.videoId, from: "deeplink" });
}

// ---------- 起動 ----------
async function main() {
  let raw;
  try {
    raw = await loadAll();
  } catch (e) {
    $("#detail").replaceChildren(el("p", { class: "empty", text: `データを読み込めませんでした（${e.message}）。ローカルでは public/ で「python -m http.server --bind 127.0.0.1」を実行して http://localhost:8000/ を開いてください。` }));
    return;
  }
  state.index = buildIndex(raw);
  state.texts = await loadTexts(); // 無くても例外にならない（教材 0 件）
  state.entries = [...state.index.concepts.values()].map((c) => buildSearchEntry(c, state.index.videos));

  renderFilters();
  renderSeriesList();
  renderConceptList();
  renderWelcome();

  try {
    if (!window.cytoscape) throw new Error("グラフ描画ライブラリを読み込めませんでした");
    state.graph = createGraph($("#cy"), state.index, { onSelect: (id) => selectConcept(id, { from: "graph" }), colorMode: state.colorMode });
  } catch (e) {
    $("#cy").replaceChildren(el("p", { class: "empty", text: `${e.message}。一覧・検索から講義を探せます。` }));
  }

  $("#search").addEventListener("input", (ev) => { state.query = ev.target.value; renderSearch(); });
  $("#search").addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      const first = $("#search-list .item");
      if (first) first.click();
    }
  });
  $("#color-mode").addEventListener("change", (ev) => {
    state.colorMode = ev.target.value === "field" ? "field" : "category";
    state.graph?.setColorMode(state.colorMode);
    renderFilters();
    renderConceptList();
    renderSearch();
    renderDetail();
  });
  $("#mode-full").addEventListener("click", () => setLocal(false));
  $("#mode-local").addEventListener("click", () => {
    if (!state.conceptId) return notify("局所グラフは、先に知識ノードを1つ選ぶと使えます。");
    setLocal(true);
  });
  $("#local-depth").addEventListener("change", (ev) => {
    state.depth = Number(ev.target.value) === 1 ? 1 : 2;
    if (state.local) setLocal(true);
  });
  $("#fit").addEventListener("click", () => state.graph?.fit());
  $("#notice-close").addEventListener("click", () => { $("#notice").hidden = true; });
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
    if (state.reader) { closeReader(); updateUrl(true); }
    showTab(t.dataset.tab);
  }));
  window.addEventListener("popstate", () => applyLocation(false));

  if (MOBILE.matches) document.querySelector(".pane-left details.block")?.removeAttribute("open");
  applyLocation(false);
  if (MOBILE.matches && !state.conceptId) showTab("list");
}

main();
