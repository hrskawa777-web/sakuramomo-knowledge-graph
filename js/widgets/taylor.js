// 対話型実験：マクローリン多項式 Pₙ(x) が元の関数にどこまで重なるかを見る（canvas、外部ライブラリなし）。
// 本文の :::interactive{widget="taylor" fn="sin"} から作られる。係数は閉じた式で計算する（数値微分はしない）。

const FUNCS = {
  sin: { label: "sin x", f: Math.sin, coef: (k) => (k % 2 === 0 ? 0 : (k % 4 === 1 ? 1 : -1) / fact(k)), x: [-2 * Math.PI, 2 * Math.PI], y: [-2, 2] },
  cos: { label: "cos x", f: Math.cos, coef: (k) => (k % 2 === 1 ? 0 : (k % 4 === 0 ? 1 : -1) / fact(k)), x: [-2 * Math.PI, 2 * Math.PI], y: [-2, 2] },
  exp: { label: "eˣ", f: Math.exp, coef: (k) => 1 / fact(k), x: [-4, 3], y: [-2, 15] },
  log: { label: "log(1 + x)", f: (x) => (x > -1 ? Math.log1p(x) : NaN), coef: (k) => (k === 0 ? 0 : (k % 2 === 1 ? 1 : -1) / k), x: [-1, 2], y: [-3, 2], mark: 1 },
  flat: { label: "e^(−1/x²)", f: (x) => (x === 0 ? 0 : Math.exp(-1 / (x * x))), coef: () => 0, x: [-3, 3], y: [-0.3, 1] },
};

function fact(k) {
  let r = 1;
  for (let i = 2; i <= k; i++) r *= i;
  return r;
}

/** 係数列から Pₙ(x) を計算（ホーナー法） */
export function maclaurinValue(fnKey, n, x) {
  const F = FUNCS[fnKey];
  let s = 0;
  for (let k = n; k >= 0; k--) s = s * x + F.coef(k);
  return s;
}

function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else e.setAttribute(k, String(v));
  }
  for (const c of children) if (c != null) e.append(c);
  return e;
}

export function createTaylorWidget(attrs = {}) {
  let fnKey = FUNCS[attrs.fn] ? attrs.fn : "sin";
  let n = 3;
  const uid = Math.random().toString(36).slice(2, 8);
  const select = el("select", { id: `tw-fn-${uid}` });
  for (const [k, F] of Object.entries(FUNCS)) {
    const o = el("option", { value: k, text: F.label });
    if (k === fnKey) o.selected = true;
    select.append(o);
  }
  const range = el("input", { type: "range", min: "0", max: "25", step: "1", value: String(n), id: `tw-n-${uid}` });
  const nOut = el("output", { for: range.id, text: String(n) });
  const readout = el("p", { class: "tw-readout", "aria-live": "polite" });
  const canvas = el("canvas", { class: "tw-canvas", role: "img" });
  const box = el("div", { class: "taylor-widget" },
    el("div", { class: "tw-controls" },
      el("label", { for: select.id }, "関数 "), select,
      el("label", { for: range.id }, "次数 n = "), nOut, range),
    canvas, readout);

  function color(name, fallback) {
    const v = getComputedStyle(box).getPropertyValue(name).trim();
    return v || fallback;
  }

  function draw() {
    const F = FUNCS[fnKey];
    const w = Math.max(260, box.clientWidth || 600);
    const h = Math.round(Math.min(360, w * 0.55));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const g = canvas.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [x0, x1] = F.x;
    const [y0, y1] = F.y;
    const X = (x) => ((x - x0) / (x1 - x0)) * w;
    const Y = (y) => h - ((y - y0) / (y1 - y0)) * h;
    g.clearRect(0, 0, w, h);
    g.fillStyle = color("--surface", "#fff");
    g.fillRect(0, 0, w, h);
    // 軸
    g.strokeStyle = color("--border", "#ccc");
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, Y(0)); g.lineTo(w, Y(0));
    g.moveTo(X(0), 0); g.lineTo(X(0), h);
    g.stroke();
    if (F.mark != null) {
      g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(X(F.mark), 0); g.lineTo(X(F.mark), h); g.stroke();
      g.setLineDash([]);
    }
    const plot = (fn, stroke, width) => {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.beginPath();
      let pen = false;
      for (let i = 0; i <= w; i++) {
        const x = x0 + ((x1 - x0) * i) / w;
        const y = fn(x);
        if (!Number.isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
        if (pen) g.lineTo(i, Y(y)); else g.moveTo(i, Y(y));
        pen = true;
      }
      g.stroke();
    };
    plot(F.f, color("--text", "#222"), 3);
    plot((x) => maclaurinValue(fnKey, n, x), color("--accent", "#d4567a"), 2);
    // 凡例
    g.font = "13px system-ui, sans-serif";
    g.fillStyle = color("--text", "#222");
    g.fillText(`━ ${F.label}`, 8, 18);
    g.fillStyle = color("--accent", "#d4567a");
    g.fillText(`━ P${n}(x)`, 8, 36);
    const at = fnKey === "log" ? 0.5 : 1;
    const err = Math.abs(F.f(at) - maclaurinValue(fnKey, n, at));
    canvas.setAttribute("aria-label", `${F.label} と ${n} 次のマクローリン多項式のグラフ`);
    readout.textContent = `x = ${at} での誤差 |f(x) − P${n}(x)| = ${err === 0 ? "0" : err.toExponential(2)}` +
      (fnKey === "flat" ? "（Pₙ は常に 0：次数を上げても近づかない）" : fnKey === "log" ? "（x > 1 では次数を上げるほど外れる）" : "");
  }

  select.addEventListener("change", () => { fnKey = select.value; draw(); });
  range.addEventListener("input", () => { n = Number(range.value); nOut.textContent = String(n); draw(); });
  if ("ResizeObserver" in window) new ResizeObserver(() => draw()).observe(box);
  requestAnimationFrame(draw);
  return box;
}
