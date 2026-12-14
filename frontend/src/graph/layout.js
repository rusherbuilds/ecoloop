import ELK from "elkjs/lib/elk.bundled.js";
import { sequence, card } from "./sequence.js";
const elk = new ELK();
// Dense fan-in diagrams have more rows than columns. A wider card puts the
// caption beside the icon and keeps the parallel inputs visible together.
const memo = new WeakMap();
export function inlineWorkflow(view, nodes) {
  if (!memo.has(view)) {
    const pending = sequence(elk, view, nodes)
      .then((g) =>
        g.columns.length <= 5 && g.height > 440
          ? sequence(elk, view, nodes, card)
          : g,
      )
      .catch((error) => {
        memo.delete(view);
        throw error;
      });
    memo.set(view, pending);
  }
  return memo.get(view);
}
export const groups = {
  I: "داخل المصنع",
  G: "البنية المشتركة",
  O: "ذكاء الشبكة",
  X: "الهندسة والتحسين",
};
export const W = 242,
  H = 102;
const settings = {
  "elk.algorithm": "layered",
  "elk.edgeRouting": "ORTHOGONAL",
  "elk.direction": "RIGHT",
  "elk.spacing.nodeNode": "40",
  "elk.layered.spacing.nodeNodeBetweenLayers": "76",
  "elk.padding": "[top=55,left=32,bottom=32,right=32]",
  "elk.hierarchyHandling": "INCLUDE_CHILDREN",
};
export async function layout(data, key) {
  const view = data.views.find((v) => v.workflow_id === key);
  const nodes = view
    ? view.ids.map(
        (id) => data.components.find((n) => n.id === id) || data.stages[id],
      )
    : data.components.filter((n) => key === "all" || n.map[0] === key);
  if (view) return sequence(elk, view, nodes, { w: W, h: H, port: H / 2 });
  const ids = new Set(nodes.map((n) => n.id));
  const edges = data.edges.filter((e) => ids.has(e.from) && ids.has(e.to));
  const box = (n) => ({ id: n.id, width: W, height: H });
  const children =
    key === "all"
      ? Object.keys(groups).map((g) => ({
          id: g,
          layoutOptions: settings,
          children: nodes.filter((n) => n.map[0] === g).map(box),
        }))
      : nodes.map(box);
  const tree = await elk.layout({
    id: "root",
    layoutOptions: settings,
    children,
    edges: edges.map((e, i) => ({
      id: "e" + i,
      sources: [e.from],
      targets: [e.to],
    })),
  });
  const boxes = [],
    lanes = [],
    paths = [];
  function walk(parent, x, y) {
    for (const child of parent.children || []) {
      const b = { ...child, x: child.x + x, y: child.y + y };
      if (child.children) {
        lanes.push(b);
        walk(child, b.x, b.y);
      } else boxes.push({ ...b, ...nodes.find((n) => n.id === child.id) });
    }
    for (const e of parent.edges || [])
      for (const s of e.sections || []) {
        paths.push({
          ...edges[Number(e.id.slice(1))],
          points: [s.startPoint, ...(s.bendPoints || []), s.endPoint].map(
            (p) => [x + p.x, y + p.y],
          ),
        });
      }
  }
  walk(tree, 0, 0);
  if (boxes.length !== ids.size || paths.length !== edges.length)
    throw Error("Incomplete layout");
  return { boxes, lanes, paths, width: tree.width, height: tree.height, view };
}
