// YouTube 埋め込み（youtube-nocookie）。最初はサムネイルだけ表示し、押したら iframe を読み込む。
// 埋め込み不可（エラー 101/150/153）や削除・非公開（100）なら YouTube 本体へのリンクに切り替える。
// YouTube 本体へのリンクは常に表示する。

const YTID = /^[A-Za-z0-9_-]{11}$/;
const EMBED_ORIGIN = "https://www.youtube-nocookie.com";
const EMBED_ERRORS = new Set([100, 101, 150, 153]);

export function watchUrl(youtubeId, start = 0) {
  if (!YTID.test(youtubeId)) return "https://www.youtube.com/";
  const t = Math.floor(Number(start) || 0);
  return `https://www.youtube.com/watch?v=${youtubeId}${t > 0 ? `&t=${t}s` : ""}`;
}

/** start = 再生開始の秒（学習テキストの「○:○○ から見る」） */
export function embedUrl(youtubeId, origin, start = 0) {
  if (!YTID.test(youtubeId)) return null;
  const p = new URLSearchParams({ enablejsapi: "1", rel: "0", playsinline: "1", autoplay: "1" });
  const t = Math.floor(Number(start) || 0);
  if (t > 0) p.set("start", String(t));
  if (origin && /^https?:\/\//.test(origin)) p.set("origin", origin);
  return `${EMBED_ORIGIN}/embed/${youtubeId}?${p}`;
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function fallback(box, video, reason) {
  box.replaceChildren();
  const msg = el("div", "player-fallback");
  msg.append(el("p", null, reason));
  const a = el("a", "btn btn-primary", "YouTube で見る ↗");
  a.href = watchUrl(video.youtubeId);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  msg.append(a);
  box.append(msg);
}

let activeListener = null;

/** container に動画プレーヤー（最初はサムネイル）を描く */
export function renderPlayer(container, video, { autoplay = false, start: startSec = 0 } = {}) {
  if (activeListener) {
    window.removeEventListener("message", activeListener);
    activeListener = null;
  }
  container.replaceChildren();
  if (!video || !YTID.test(video.youtubeId)) return;

  const box = el("div", "player-box");
  const poster = el("button", "player-poster");
  poster.type = "button";
  poster.setAttribute("aria-label", `再生：${video.title}`);
  const img = el("img");
  img.src = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  img.alt = "";
  img.loading = "lazy";
  img.referrerPolicy = "no-referrer";
  poster.append(img, el("span", "play-icon", "▶"));
  box.append(poster);

  const meta = el("div", "player-meta");
  meta.append(el("div", "player-title", video.title));
  const a = el("a", "player-link", "YouTube で開く ↗");
  a.href = watchUrl(video.youtubeId, startSec);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  meta.append(a);
  container.append(box, meta);

  const start = () => {
    const src = embedUrl(video.youtubeId, location.origin, startSec);
    if (!src) return fallback(box, video, "この動画は再生できません。");
    const iframe = el("iframe", "player-iframe");
    iframe.src = src;
    iframe.title = video.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.loading = "lazy";
    box.replaceChildren(iframe);
    // IFrame API と同じ postMessage の約束で、エラー通知だけを受け取る（外部スクリプトは読まない）
    iframe.addEventListener("load", () => {
      try {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), EMBED_ORIGIN);
      } catch { /* 無視 */ }
    });
    activeListener = (ev) => {
      if (ev.origin !== EMBED_ORIGIN || ev.source !== iframe.contentWindow) return;
      let d;
      try { d = typeof ev.data === "string" ? JSON.parse(ev.data) : ev.data; } catch { return; }
      if (d && d.event === "onError" && EMBED_ERRORS.has(Number(d.info))) {
        fallback(box, video, "この動画はサイト内で再生できません。YouTube 本体で再生してください。");
      }
    };
    window.addEventListener("message", activeListener);
  };
  poster.addEventListener("click", start);
  if (autoplay) start();
}
