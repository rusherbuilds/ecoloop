import fs from "node:fs";
import assert from "node:assert/strict";
import { layout, inlineWorkflow } from "./src/graph/layout.js";

const read = (file) =>
  JSON.parse(
    fs.readFileSync("../ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/" + file),
  );
const views = read("workflows/workflow_index.json")
  .workflows.map((w) => read(w.path))
  .map((v) => ({ ...v, ids: Object.keys(v.nodes) }));
const data = {
  views,
  components: Object.values(read("workflows/master/master_graph.json").nodes),
  stages: views.find((v) => v.workflow_id === "S0").nodes,
};
const signatures = (es) =>
  es.map((e) => [e.from, e.to, e.contract].join("|")).sort();
const checks = [];
for (const view of views) {
  const key = view.workflow_id;
  const inline = await inlineWorkflow(view, Object.values(view.nodes));
  const full = await layout(data, key);
  assert.deepEqual(
    inline.boxes.map((b) => [b.id, b.step]).sort(),
    full.boxes.map((b) => [b.id, b.step]).sort(),
    key,
  );
  for (const board of [inline, full]) {
    const { boxes, paths, dimensions } = board;
    assert.deepEqual(boxes.map((b) => b.id).sort(), [...view.ids].sort(), key);
    assert.deepEqual(signatures(paths), signatures(view.edges), key);
    const byId = (id) => boxes.find((n) => n.id === id);
    const forward = paths.filter((e) => !e.feedback);
    for (const n of boxes) {
      const parents = forward
        .filter((e) => e.to === n.id)
        .map((e) => byId(e.from).step);
      assert.equal(n.step, 1 + Math.max(0, ...parents), key + " " + n.id);
      assert(
        n.x >= 0 &&
          n.y >= 0 &&
          n.x + n.width <= board.width &&
          n.y + n.height <= board.height,
        key,
      );
      for (const b of boxes)
        if (n !== b)
          assert(
            n.x + n.width <= b.x ||
              b.x + b.width <= n.x ||
              n.y + n.height <= b.y ||
              b.y + b.height <= n.y,
            key,
          );
    }
    for (const e of paths) {
      const a = byId(e.from),
        b = byId(e.to),
        p = e.points;
      assert.deepEqual(p[0], [a.x, a.y + dimensions.port]);
      assert.deepEqual(p.at(-1), [b.x + b.width, b.y + dimensions.port]);
      if (e.feedback) {
        const reach = new Set([e.to]);
        for (let j = 0; j < boxes.length; j++)
          for (const f of paths)
            if (f !== e && reach.has(f.from)) reach.add(f.to);
        assert(reach.has(e.from), key + " false loop");
      } else assert(a.x > b.x && a.step < b.step, key);
      for (let i = 1; i < p.length; i++) {
        const [x, y] = p[i - 1],
          [u, v] = p[i];
        assert(x === u || y === v, key);
        assert(
          Math.min(x, u) >= 0 &&
            Math.max(x, u) <= board.width &&
            Math.min(y, v) >= 0 &&
            Math.max(y, v) <= board.height,
        );
        for (const box of boxes)
          assert(
            Math.max(x, u) <= box.x ||
              Math.min(x, u) >= box.x + box.width ||
              Math.max(y, v) <= box.y ||
              Math.min(y, v) >= box.y + box.height,
            key + " crossed " + box.id,
          );
      }
    }
  }
  const feedback = inline.paths
    .filter((e) => e.feedback)
    .map((e) => e.from + "→" + e.to);
  checks.push([
    key,
    inline.boxes.length,
    inline.paths.length,
    inline.columns.length,
    feedback.join(","),
    inline.wide ? "wide" : "standard",
  ]);
}
assert.equal(checks.length, 36);
assert.equal(checks.find((c) => c[0] === "X2")[4], "H05→H01");
assert.equal(checks.find((c) => c[0] === "X5")[4], "");
assert.equal(checks.find((c) => c[0] === "O11")[4], "L07→M05");
console.log("Branch | Nodes | Edges | Steps | Returns | Format");
for (const c of checks) console.log(c.join(" | "));
console.log("PASS", checks.length, "workflows in two views");
