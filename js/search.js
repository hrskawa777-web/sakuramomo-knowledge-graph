// 検索と絞り込み（DOM に依存しない純粋なロジック。tests/js/search.test.mjs で検査）

const KATA_START = 0x30a1;
const KATA_END = 0x30f6;

/** 検索用の正規化：NFKC（全角英数→半角など）・小文字・カタカナ→ひらがな・空白と記号の一部を除去 */
export function normalize(text) {
  if (text == null) return "";
  let s = String(text).normalize("NFKC").toLowerCase();
  let out = "";
  for (const ch of s) {
    const code = ch.codePointAt(0);
    out += code >= KATA_START && code <= KATA_END ? String.fromCodePoint(code - 0x60) : ch;
  }
  return out.replace(/[\s・＝=、。,.:：;；「」『』（）()\-‐–—]/g, "");
}

/** 検索語を空白で分ける（AND 検索）。空なら [] */
export function tokenize(query) {
  if (query == null) return [];
  return String(query)
    .normalize("NFKC")
    .split(/\s+/)
    .map(normalize)
    .filter((t) => t.length > 0)
    .slice(0, 8);
}

/** 1つの知識ノードに対する検索用テキストを作る（動画の題も含める） */
export function buildSearchEntry(concept, videosById) {
  const videoTitles = (concept.videoIds || [])
    .map((id) => videosById.get(id))
    .filter(Boolean)
    .map((v) => v.title);
  return {
    id: concept.id,
    title: normalize(concept.title),
    titleEn: normalize(concept.titleEn || ""),
    tags: (concept.tags || []).map(normalize),
    description: normalize(concept.description),
    videos: videoTitles.map(normalize),
  };
}

/** 1語に対する得点。0 は不一致 */
function scoreToken(entry, tok) {
  if (entry.title.startsWith(tok)) return 100;
  if (entry.title.includes(tok)) return 80;
  if (entry.tags.some((t) => t === tok)) return 70;
  if (entry.titleEn.includes(tok)) return 60;
  if (entry.tags.some((t) => t.includes(tok))) return 50;
  if (entry.videos.some((t) => t.includes(tok))) return 30;
  if (entry.description.includes(tok)) return 20;
  return 0;
}

/**
 * 検索。entries は buildSearchEntry の配列。
 * すべての語に一致したものだけを、得点の高い順（同点は元の順）に返す：[{id, score}]
 */
export function search(entries, query, limit = 50) {
  const toks = tokenize(query);
  if (toks.length === 0) return [];
  const hits = [];
  entries.forEach((e, i) => {
    let total = 0;
    for (const t of toks) {
      const s = scoreToken(e, t);
      if (s === 0) return;
      total += s;
    }
    hits.push({ id: e.id, score: total, i });
  });
  hits.sort((a, b) => b.score - a.score || a.i - b.i);
  return hits.slice(0, limit).map(({ id, score }) => ({ id, score }));
}

/**
 * 絞り込み条件に合うか。filter = { levels: Set<number>|null, categories: Set<string>|null, fields: Set<string>|null }
 * null は「条件なし」。
 */
export function matchesFilter(concept, filter) {
  if (!filter) return true;
  if (filter.levels && !filter.levels.has(concept.level)) return false;
  if (filter.categories && !filter.categories.has(concept.category)) return false;
  if (filter.fields && !filter.fields.has(concept.field)) return false;
  return true;
}

/** "$...$" を数式として分割する：[{type:"text"|"math", value}]。閉じていない $ は文字として残す */
export function splitMath(text) {
  const s = String(text ?? "");
  const out = [];
  let i = 0;
  while (i < s.length) {
    const open = s.indexOf("$", i);
    if (open === -1) break;
    const close = s.indexOf("$", open + 1);
    if (close === -1) break;
    if (open > i) out.push({ type: "text", value: s.slice(i, open) });
    const body = s.slice(open + 1, close);
    if (body.length > 0) out.push({ type: "math", value: body });
    i = close + 1;
  }
  if (i < s.length) out.push({ type: "text", value: s.slice(i) });
  return out;
}
