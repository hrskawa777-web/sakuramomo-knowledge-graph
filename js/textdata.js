// 学習テキストの一覧（data/texts.json と、ローカル確認用の data/texts_preview.json）の読み込みと索引。
// DOM に依存しない（tests/js/studytext.test.mjs で検査）。
//
// data/texts.json         … 公開用。approved の教材だけ（tools/export_study_texts.py が作る）
// data/texts_preview.json … ローカル確認用。draft を含む（--preview で作る。Git 対象外・公開しない）

export const STUDY_TABS = ["text", "video", "exercise", "experiment"];
const ID = /^[a-z][a-z0-9_]{1,63}$/;
const SAFE_BASE = /^[A-Za-z0-9_\-/]+\/$/;

async function fetchJson(url) {
  try {
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/** 教材一覧を読む。ファイルが無くても例外にしない（教材 0 件として扱う） */
export async function loadTexts(base = "data/") {
  const [pub, preview] = await Promise.all([fetchJson(`${base}texts.json`), fetchJson(`${base}texts_preview.json`)]);
  return mergeTexts(pub, preview);
}

/** 1件の教材エントリーが表示に使える形か */
export function isValidEntry(t) {
  return !!t && ID.test(t.id || "") && typeof t.title === "string" && typeof t.body === "string"
    && SAFE_BASE.test(t.base || "") && !String(t.base).includes("..") && !String(t.body).includes("..")
    && (t.status === "approved" || t.status === "draft");
}

/**
 * 公開用と確認用を合わせる。同じ ID は公開用（approved）を優先。
 * 公開用ファイルに draft が紛れていても表示はするが draft として扱う（公開前検査で止める）。
 * @returns {Map<string, object>} id → entry（entry.preview = 確認用ファイルから来たか）
 */
export function mergeTexts(pub, preview) {
  const out = new Map();
  for (const t of preview?.texts || []) if (isValidEntry(t)) out.set(t.id, { ...t, preview: true });
  for (const t of pub?.texts || []) if (isValidEntry(t)) out.set(t.id, { ...t, preview: false });
  return out;
}

/** 知識ノードに結びついた教材（approved を先に） */
export function textsForConcept(texts, conceptId) {
  return [...texts.values()].filter((t) => (t.conceptIds || []).includes(conceptId)).sort(byStatus);
}

/** 動画に結びついた教材 */
export function textsForVideo(texts, videoId) {
  return [...texts.values()].filter((t) => (t.videoIds || []).includes(videoId)).sort(byStatus);
}

function byStatus(a, b) {
  return (a.status === "approved" ? 0 : 1) - (b.status === "approved" ? 0 : 1) || a.id.localeCompare(b.id);
}

/** 教材の時刻参照を動画ごとにまとめる：[{videoId, refs:[{sec,label}]}]（動画の並びは entry.videoIds 順） */
export function timeRefsByVideo(entry) {
  const groups = new Map((entry.videoIds || []).map((v) => [v, []]));
  for (const r of entry.timeRefs || []) {
    if (!groups.has(r.videoId)) groups.set(r.videoId, []);
    groups.get(r.videoId).push(r);
  }
  for (const list of groups.values()) list.sort((a, b) => a.sec - b.sec);
  return [...groups.entries()].map(([videoId, refs]) => ({ videoId, refs }));
}

/** 動画の短い呼び名（"微分積分 第03回 前編 高次導関数と…" → "第03回 前編"） */
export function shortVideoLabel(video) {
  const m = String(video?.title || "").match(/第\d+[a-z]?回\s*(前編|中編|後編)?/);
  return m ? m[0].replace(/\s+/, " ") : String(video?.title || "");
}
