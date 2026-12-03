// データの読み込みと索引づくり。buildIndex / relatedGroups / neighborhood は DOM 非依存（テスト対象）

export const DATA_FILES = ["concepts", "videos", "relations", "series", "experiments", "categories"];

/** public/data/*.json を読み込む。1つでも失敗したら例外（呼び出し側でエラー表示） */
export async function loadAll(base = "data/") {
  const entries = await Promise.all(
    DATA_FILES.map(async (name) => {
      const res = await fetch(`${base}${name}.json`, { cache: "no-cache" });
      if (!res.ok) throw new Error(`${name}.json の読み込みに失敗しました (${res.status})`);
      return [name, await res.json()];
    }),
  );
  return Object.fromEntries(entries);
}

/** 読み込んだ生データから索引を作る */
export function buildIndex(raw) {
  const concepts = new Map();
  const aliases = new Map();
  for (const c of raw.concepts?.concepts || []) {
    if (c.status === "draft") continue;
    concepts.set(c.id, c);
    for (const a of c.aliases || []) aliases.set(a, c.id);
  }
  const videos = new Map();
  for (const v of raw.videos?.videos || []) {
    if (v.privacyStatus !== "public") continue; // 念のため公開動画だけ
    videos.set(v.id, { ...v, conceptIds: (v.conceptIds || []).filter((c) => concepts.has(c)) });
  }
  const experiments = new Map((raw.experiments?.experiments || []).map((e) => [e.id, e]));
  const series = new Map((raw.series?.series || []).map((s) => [s.id, s]));
  const cat = raw.categories || {};
  const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
  const categories = new Map([...(cat.categories || [])].sort(byOrder).map((c) => [c.id, c]));
  const fields = new Map([...(cat.fields || [])].sort(byOrder).map((c) => [c.id, c]));
  const relationTypes = new Map((cat.relationTypes || []).map((t) => [t.id, t]));
  const relations = (raw.relations?.relations || []).filter(
    (r) => relationTypes.has(r.type) && (concepts.has(r.source) || experiments.has(r.source)) && (concepts.has(r.target) || experiments.has(r.target)),
  );
  return { concepts, aliases, videos, experiments, series, categories, fields, relationTypes, relations };
}

/**
 * 選んだノードの関係を、右パネルの欄（before=前提知識 / after=この先 / related=関連）に振り分ける。
 * 向きのある関係は逆向きからもたどれる（target 側では backward の欄に出す）。
 * @returns {{before: Item[], after: Item[], related: Item[]}}  Item = {id, label, relation}
 */
export function relatedGroups(index, conceptId) {
  const groups = { before: [], after: [], related: [] };
  for (const r of index.relations) {
    const t = index.relationTypes.get(r.type);
    if (!t) continue;
    let other = null;
    let side = null;
    if (r.source === conceptId) {
      other = r.target;
      side = t.forward;
    } else if (r.target === conceptId) {
      other = r.source;
      side = t.backward;
    }
    if (!other || !index.concepts.has(other)) continue;
    const g = groups[side.group] ? side.group : "related";
    groups[g].push({ id: other, label: side.label, relation: r });
  }
  const lvl = (id) => index.concepts.get(id)?.level ?? 0;
  groups.before.sort((a, b) => lvl(a.id) - lvl(b.id));
  groups.after.sort((a, b) => lvl(a.id) - lvl(b.id));
  return groups;
}

/** 距離 depth 以内のノード ID の集合（向きは無視） */
export function neighborhood(index, conceptId, depth = 1) {
  const adj = new Map();
  for (const r of index.relations) {
    if (!adj.has(r.source)) adj.set(r.source, new Set());
    if (!adj.has(r.target)) adj.set(r.target, new Set());
    adj.get(r.source).add(r.target);
    adj.get(r.target).add(r.source);
  }
  const seen = new Set([conceptId]);
  let frontier = [conceptId];
  for (let d = 0; d < depth; d++) {
    const next = [];
    for (const n of frontier) for (const m of adj.get(n) || []) if (!seen.has(m)) { seen.add(m); next.push(m); }
    frontier = next;
  }
  return seen;
}

/** 回の表示コード：episode「01a前編」「r01後編」「10a」→「01a」「R01」「10a」 */
export function episodeCode(v) {
  const raw = String(v.episode ?? "").replace(/(前編|中編|後編|全編)$/, "");
  const code = raw || String(v.episodeNumber ?? "").padStart(2, "0");
  return /^[a-z]/.test(code) ? code.toUpperCase() : code;
}

/** シリーズの動画を回ごとにまとめる：[{code, label, episodeNumber, videos[]}]（視聴順） */
export function seriesEpisodes(index, seriesId) {
  const list = [...index.videos.values()].filter((v) => v.seriesId === seriesId).sort((a, b) => a.order - b.order);
  const groups = new Map();
  for (const v of list) {
    const code = episodeCode(v).replace(/[ab]$/, ""); // 01a・01b は同じ「第01回」
    if (!groups.has(code)) groups.set(code, { code, label: `第${code}回`, episodeNumber: v.episodeNumber, videos: [] });
    groups.get(code).videos.push(v);
  }
  return [...groups.values()];
}

/** 秒 → "11:37" / "1:02:03" */
export function formatDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}
