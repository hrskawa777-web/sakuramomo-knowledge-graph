// 知識グラフの描画（Cytoscape.js。vendor から読み込んだグローバル cytoscape を使う）
import { neighborhood } from "./data.js";

function cssVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function nodeColor(index, concept, mode) {
  const map = mode === "field" ? index.fields : index.categories;
  const key = mode === "field" ? concept.field : concept.category;
  return map.get(key)?.color || "#888888";
}

/**
 * 層状の配置：向きのある関係（前提・応用・発展・講義順など）をたどった「深さ」を求め、深さを縦軸（上→下）にとる。
 * 横は分野ごとの列（categories.json の fields の順）に分け、同じ列・同じ深さのノードは難易度→ID の順に横へ並べる。
 * 決定的なので毎回同じ形になり、前提→発展が上→下、分野が左→右に読める。
 */
export function layeredPositions(index, { dx = 168, dy = 96, gap = 60 } = {}) {
  const ids = [...index.concepts.keys()];
  const depth = new Map(ids.map((id) => [id, 0]));
  const edges = index.relations.filter((r) => index.relationTypes.get(r.type)?.directed && index.concepts.has(r.source) && index.concepts.has(r.target));
  for (let iter = 0; iter < ids.length; iter++) {
    let changed = false;
    for (const r of edges) {
      const d = depth.get(r.source) + 1;
      if (d > depth.get(r.target)) { depth.set(r.target, d); changed = true; }
    }
    if (!changed) break;
  }
  const fieldOrder = [...index.fields.keys()];
  const cells = new Map(); // field -> depth -> concepts[]
  for (const id of ids) {
    const c = index.concepts.get(id);
    if (!cells.has(c.field)) cells.set(c.field, new Map());
    const col = cells.get(c.field);
    if (!col.has(depth.get(id))) col.set(depth.get(id), []);
    col.get(depth.get(id)).push(c);
  }
  const cols = [...cells.keys()].sort((a, b) => fieldOrder.indexOf(a) - fieldOrder.indexOf(b));
  const pos = {};
  let x0 = 0;
  for (const f of cols) {
    const col = cells.get(f);
    const width = Math.max(...[...col.values()].map((l) => l.length)) * dx;
    for (const [d, list] of col) {
      list.sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));
      list.forEach((c, i) => {
        pos[c.id] = { x: x0 + width / 2 + (i - (list.length - 1) / 2) * dx, y: d * dy + (i % 2) * (dy / 3) };
      });
    }
    x0 += width + gap;
  }
  return pos;
}

/** 局所グラフ用：選んだノードを中心に、距離1を内側の円、距離2を外側の円に置く */
export function radialPositions(index, centerId, depth = 2) {
  const ring1 = [...neighborhood(index, centerId, 1)].filter((id) => id !== centerId);
  const all = depth >= 2 ? neighborhood(index, centerId, 2) : new Set([centerId, ...ring1]);
  const ring2 = [...all].filter((id) => id !== centerId && !ring1.includes(id));
  const pos = new Map([[centerId, { x: 0, y: 0 }]]);
  const place = (ids, r, offset) => ids.forEach((id, i) => {
    const t = offset + (2 * Math.PI * i) / Math.max(ids.length, 1) - Math.PI / 2;
    pos.set(id, { x: Math.cos(t) * r, y: Math.sin(t) * r * 0.8 });
  });
  place(ring1, Math.max(170, ring1.length * 34), 0);
  place(ring2, Math.max(340, ring2.length * 30), Math.PI / Math.max(ring2.length, 1));
  return pos;
}

export function createGraph(container, index, { onSelect, colorMode = "category" } = {}) {
  /* global cytoscape */
  const pos = layeredPositions(index);
  const elements = [];
  for (const c of index.concepts.values()) {
    elements.push({
      group: "nodes",
      data: { id: c.id, label: c.title, level: c.level, color: nodeColor(index, c, colorMode), hasVideo: c.videoIds.length > 0 ? 1 : 0 },
      position: { ...pos[c.id] },
    });
  }
  for (const r of index.relations) {
    if (!index.concepts.has(r.source) || !index.concepts.has(r.target)) continue;
    const t = index.relationTypes.get(r.type);
    elements.push({
      group: "edges",
      data: { id: r.id, source: r.source, target: r.target, type: r.type, color: t.color, directed: t.directed ? 1 : 0, label: t.label },
    });
  }

  const text = cssVar("--text", "#1d2433");
  const bg = cssVar("--surface", "#ffffff");
  const accent = cssVar("--accent", "#d4567a");

  const cy = cytoscape({
    container,
    elements,
    minZoom: 0.2,
    maxZoom: 3,
    boxSelectionEnabled: false,
    style: [
      {
        selector: "node",
        style: {
          "background-color": "data(color)",
          label: "data(label)",
          color: text,
          "font-size": 12,
          "min-zoomed-font-size": 5,
          "font-family": "Yu Gothic UI, Hiragino Sans, Meiryo, sans-serif",
          "text-valign": "bottom",
          "text-margin-y": 5,
          "text-wrap": "wrap",
          "text-max-width": 150,
          "text-background-color": bg,
          "text-background-opacity": 0.8,
          "text-background-padding": 2,
          "text-background-shape": "roundrectangle",
          width: "mapData(level, 1, 5, 22, 38)",
          height: "mapData(level, 1, 5, 22, 38)",
          "border-width": 2,
          "border-color": bg,
        },
      },
      { selector: "node[hasVideo = 0]", style: { "border-style": "dashed", "border-color": "data(color)", "background-opacity": 0.55 } },
      { selector: "node:selected", style: { "border-width": 5, "border-color": accent, "font-weight": "bold", "z-index": 10 } },
      {
        selector: "edge",
        style: {
          width: 1.6,
          "line-color": "data(color)",
          "target-arrow-color": "data(color)",
          "curve-style": "unbundled-bezier", "control-point-distances": 20, "control-point-weights": 0.5,
          opacity: 0.75,
          "arrow-scale": 0.9,
        },
      },
      { selector: "edge[directed = 1]", style: { "target-arrow-shape": "triangle" } },
      { selector: "edge[type = 'related']", style: { "line-style": "dashed" } },
      { selector: ".faded", style: { opacity: 0.12, "text-opacity": 0.25 } },
      { selector: "edge.hl", style: { width: 3, opacity: 1, label: "data(label)", "font-size": 10, color: text, "text-background-color": bg, "text-background-opacity": 0.9, "text-rotation": "autorotate" } },
      { selector: ".hidden", style: { display: "none" } },
    ],
    layout: { name: "preset" },
  });

  cy.fit(undefined, 30);
  const fullPositions = new Map(cy.nodes().map((n) => [n.id(), { ...n.position() }]));

  let localState = null; // {id, depth}
  let filterSet = null; // Set of visible concept ids (null = all)

  function applyVisibility() {
    const local = localState ? neighborhood(index, localState.id, localState.depth) : null;
    cy.batch(() => {
      cy.nodes().forEach((n) => {
        const visible = (!filterSet || filterSet.has(n.id()) || (localState && n.id() === localState.id)) && (!local || local.has(n.id()));
        n.toggleClass("hidden", !visible);
      });
      cy.edges().forEach((e) => {
        e.toggleClass("hidden", e.source().hasClass("hidden") || e.target().hasClass("hidden"));
      });
    });
  }

  function highlight(id) {
    cy.batch(() => {
      cy.elements().removeClass("faded hl");
      if (!id) return;
      const n = cy.getElementById(id);
      if (n.empty()) return;
      const hood = n.closedNeighborhood();
      if (!localState) cy.elements().not(hood).addClass("faded");
      hood.edges().addClass("hl");
    });
  }

  function relayout() {
    const visible = cy.elements().not(".hidden");
    if (localState) {
      const pos = radialPositions(index, localState.id, localState.depth);
      visible
        .layout({
          name: "preset",
          positions: (n) => pos.get(n.id()) || { x: 0, y: 0 },
          animate: true,
          animationDuration: 300,
          fit: true,
          padding: 50,
          stop: () => {
            if (cy.zoom() > 1.3) {
              cy.zoom(1.3);
              cy.center(cy.elements().not(".hidden"));
            }
          },
        })
        .run();
    } else {
      cy.batch(() => cy.nodes().forEach((n) => fullPositions.has(n.id()) && n.position(fullPositions.get(n.id()))));
      cy.fit(visible, 30);
    }
  }

  cy.on("tap", "node", (ev) => onSelect && onSelect(ev.target.id(), { source: "graph" }));
  cy.on("tap", (ev) => {
    if (ev.target === cy) onSelect && onSelect(null, { source: "graph" });
  });

  return {
    cy,
    select(id, { center = true } = {}) {
      cy.nodes().unselect();
      if (localState && id) {
        localState = { ...localState, id };
        applyVisibility();
        relayout();
      }
      highlight(id);
      if (!id) return;
      const n = cy.getElementById(id);
      if (n.empty()) return;
      n.select();
      if (center && !localState) cy.animate({ center: { eles: n }, zoom: Math.max(cy.zoom(), 1.0) }, { duration: 300 });
    },
    setColorMode(mode) {
      cy.batch(() => cy.nodes().forEach((n) => n.data("color", nodeColor(index, index.concepts.get(n.id()), mode))));
    },
    setFilter(set) {
      filterSet = set;
      applyVisibility();
    },
    setLocal(id, depth) {
      localState = id ? { id, depth } : null;
      applyVisibility();
      relayout();
      highlight(id);
      if (id) cy.getElementById(id).select();
    },
    focus(id) {
      const n = cy.getElementById(id);
      if (n.empty() || n.hasClass("hidden")) return this.fit();
      cy.fit(n.closedNeighborhood().not(".hidden"), 40);
      if (cy.zoom() > 1.3) { cy.zoom(1.3); cy.center(n); }
    },
    fit() {
      cy.fit(cy.elements().not(".hidden"), 30);
    },
    resize() {
      cy.resize();
    },
  };
}
