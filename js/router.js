// ディープリンク（?node= / ?video= / ?text=&tab=）の解釈と生成。DOM に依存しない（tests/js/router.test.mjs で検査）

export const ID_PATTERN = /^[a-z][a-z0-9_]{1,63}$/;
export const TAB_PATTERN = /^(text|video|exercise|experiment)$/;

/**
 * クエリ文字列を解釈する。形式が不正な値は捨て、invalid に記録する。
 * @param {string} search location.search（"?node=x" など）
 * @returns {{node: string|null, video: string|null, text: string|null, tab: string|null, invalid: string[]}}
 */
export function parseQuery(search) {
  const res = { node: null, video: null, text: null, tab: null, invalid: [] };
  let params;
  try {
    params = new URLSearchParams(String(search || ""));
  } catch {
    return res;
  }
  for (const key of ["node", "video", "text"]) {
    const raw = params.get(key);
    if (raw == null || raw === "") continue;
    const v = raw.trim().toLowerCase();
    if (ID_PATTERN.test(v)) res[key] = v;
    else res.invalid.push(`${key}=${raw.slice(0, 64)}`);
  }
  const tab = params.get("tab");
  if (tab != null && tab !== "") {
    if (res.text && TAB_PATTERN.test(tab)) res.tab = tab;
    else if (res.text) res.invalid.push(`tab=${tab.slice(0, 32)}`);
  }
  return res;
}

/**
 * 解釈した値をデータに照らして解決する。
 * index: { concepts: Map, videos: Map, aliases: Map(旧ID→ID) }
 * @returns {{conceptId: string|null, videoId: string|null, errors: string[]}}
 *   見つからない ID はエラーに入れ、トップ表示（conceptId=null）にする。例外は投げない。
 */
export function resolveDeepLink(parsed, index) {
  const out = { conceptId: null, videoId: null, errors: parsed.invalid.map((s) => `不正な指定: ${s}`) };
  if (parsed.video) {
    const v = index.videos.get(parsed.video);
    if (v) {
      out.videoId = v.id;
      const first = (v.conceptIds || []).find((c) => index.concepts.has(c));
      if (first) out.conceptId = first;
    } else {
      out.errors.push(`動画「${parsed.video}」は見つかりませんでした`);
    }
  }
  if (parsed.node) {
    const id = index.concepts.has(parsed.node) ? parsed.node : index.aliases?.get(parsed.node);
    if (id && index.concepts.has(id)) {
      out.conceptId = id;
      // 動画とノードの両方が指定され、動画がそのノードに属さないときは動画を外す
      if (out.videoId) {
        const v = index.videos.get(out.videoId);
        if (!(v.conceptIds || []).includes(id)) out.videoId = null;
      }
    } else {
      out.errors.push(`知識ノード「${parsed.node}」は見つかりませんでした`);
    }
  }
  return out;
}

/** 状態から共有用のクエリ文字列を作る（"" はトップ）。textId があれば教材ページ（tab は text 以外のときだけ付ける） */
export function buildQuery({ conceptId = null, videoId = null, textId = null, tab = null } = {}) {
  const p = new URLSearchParams();
  if (textId && ID_PATTERN.test(textId)) {
    p.set("text", textId);
    if (tab && tab !== "text" && TAB_PATTERN.test(tab)) p.set("tab", tab);
  } else if (videoId && ID_PATTERN.test(videoId)) p.set("video", videoId);
  else if (conceptId && ID_PATTERN.test(conceptId)) p.set("node", conceptId);
  const s = p.toString();
  return s ? `?${s}` : "";
}
