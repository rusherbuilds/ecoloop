// A feedback link is drawn on its own rail, never removed from the workflow.
// Prefer the edges that write back a release, a policy, a cut or a receipt.
// Check reachability first: e.g. H09 -> M04 is forward in X5 and a return in X4.
const returns = new Set([
  "L07:M05",
  "G05:T03",
  "H05:H01",
  "H09:M04",
  "F8:F2",
  "F8:F5",
]);
function separateLoops(ids, edges) {
  const links = new Map(ids.map((k) => [k, []]));
  for (const e of edges) {
    if (!links.has(e.from) || !links.has(e.to)) throw Error("Unknown endpoint");
    links.get(e.from).push(e);
  }
  const feedback = new Set();
  function reaches(a, b, visited = new Set()) {
    if (a === b) return true;
    if (visited.has(a)) return false;
    visited.add(a);
    return links
      .get(a)
      .some((e) => !feedback.has(e) && reaches(e.to, b, visited));
  }
  for (const e of edges) {
    if (returns.has(e.from + ":" + e.to) && reaches(e.to, e.from))
      feedback.add(e);
  }
  // For new cycles, isolate DFS back edges instead of guessing a linear order.
  const active = new Set(),
    seen = new Set();
  function visit(id) {
    if (seen.has(id)) return;
    seen.add(id);
    active.add(id);
    for (const e of links.get(id)) {
      if (feedback.has(e)) continue;
      if (active.has(e.to)) feedback.add(e);
      else visit(e.to);
    }
    active.delete(id);
  }
  for (const id of ids) visit(id);
  return feedback;
}
export const tile = { w: 104, h: 112, port: 32, inset: 16 };
export const card = { w: 184, h: 66, port: 33, inset: 0 };
export async function sequence(elk, view, nodes, dimensions = tile) {
  const { w, h, port } = dimensions,
    compact = dimensions === tile || dimensions === card;
  const ids = nodes.map((n) => n.id);
  const feedback = separateLoops(ids, view.edges);
  const forward = view.edges.filter((e) => !feedback.has(e));
  const top = (compact ? 56 : 30) + feedback.size * 18;
  const margin = compact ? 18 : 34;
  const tree = await elk.layout({
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "LEFT",
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.layering.strategy": "LONGEST_PATH_SOURCE",
      "elk.spacing.nodeNode": compact ? "20" : "36",
      "elk.layered.spacing.nodeNodeBetweenLayers":
        dimensions === card ? "42" : compact ? "22" : "74",
      "elk.layered.spacing.edgeNodeBetweenLayers": "11",
      "elk.layered.spacing.edgeEdgeBetweenLayers": "9",
      "elk.padding":
        "[top=" + top + ",left=" + margin + ",bottom=18,right=" + margin + "]",
    },
    children: ids.map((id) => ({
      id,
      width: w,
      height: h,
      layoutOptions: { "elk.portConstraints": "FIXED_POS" },
      ports: ["in", "out"].map((d) => ({
        id: id + d,
        x: d === "in" ? w : 0,
        y: port,
        width: 0,
        height: 0,
        layoutOptions: { "elk.port.side": d === "in" ? "EAST" : "WEST" },
      })),
    })),
    edges: forward.map(({ from, to }, j) => ({
      id: "e" + j,
      sources: [from + "out"],
      targets: [to + "in"],
    })),
  });
  // Every column represents one dependency depth. Parallel inputs share a column.
  const columns = [...new Set(tree.children.map((n) => n.x))].sort(
    (a, b) => b - a,
  );
  const boxes = tree.children
    .map(({ id, x, y, width, height }) => ({
      ...nodes.find((n) => n.id === id),
      id,
      x,
      y,
      width,
      height,
      step: columns.indexOf(x) + 1,
    }))
    .sort((a, b) => a.step - b.step || a.y - b.y);
  const byId = new Map(boxes.map((n) => [n.id, n]));
  const paths = tree.edges.map((e) => {
    const section = e.sections[0],
      source = forward[Number(e.id.slice(1))];
    if (byId.get(source.from).step >= byId.get(source.to).step)
      throw Error("Dependency out of order");
    return {
      ...source,
      feedback: false,
      points: [
        section.startPoint,
        ...(section.bendPoints || []),
        section.endPoint,
      ].map((p) => [p.x, p.y]),
    };
  });
  let rail = top - 15;
  for (const edge of feedback) {
    const a = byId.get(edge.from),
      b = byId.get(edge.to);
    const x = a.x,
      y = a.y + port,
      r = b.x + w,
      s = b.y + port;
    paths.push({
      ...edge,
      feedback: true,
      points: [
        [x, y],
        [x - 8, y],
        [x - 8, rail],
        [r + 8, rail],
        [r + 8, s],
        [r, s],
      ],
    });
    rail -= 18;
  }
  if (boxes.length !== ids.length || paths.length !== view.edges.length)
    throw Error("Incomplete workflow");
  return {
    view,
    boxes,
    paths,
    columns,
    dimensions,
    wide: dimensions === card,
    lanes: [],
    width: tree.width,
    height: tree.height,
  };
}
