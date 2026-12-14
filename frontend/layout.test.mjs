import { layout, groups } from "./src/graph/layout.js";
import fs from "node:fs";
import assert from "node:assert/strict";
const read = (p) =>
  JSON.parse(
    fs.readFileSync("../ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/" + p),
  );
const { nodes, edges } = read("workflows/master/master_graph.json");
const views = read("workflows/workflow_index.json")
  .workflows.map((i) => read(i.path))
  .map((v) => ({ ...v, ids: Object.keys(v.nodes) }));
const data = {
  components: Object.values(nodes).map((n) => ({ ...n, map: n.preferred_map })),
  edges,
  views,
  stages: views.find((v) => v.workflow_id === "S0").nodes,
};
for (const key of [
  "all",
  ...Object.keys(groups),
  ...views.map((v) => v.workflow_id),
]) {
  const { boxes, paths, lanes } = await layout(data, key);
  for (const list of [boxes, lanes])
    for (const a of list)
      for (const b of list)
        if (a !== b)
          assert(
            a.x + a.width <= b.x ||
              b.x + b.width <= a.x ||
              a.y + a.height <= b.y ||
              b.y + b.height <= a.y,
            key + a.id + b.id,
          );
  for (const { points } of paths)
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [u, v] = points[i];
      assert(
        Math.min(Math.abs(x - u), Math.abs(y - v)) < 0.01,
        JSON.stringify({ x, y, u, v }),
      );
      for (const b of boxes)
        assert(
          Math.max(x, u) <= b.x + 0.01 ||
            Math.min(x, u) >= b.x + b.width - 0.01 ||
            Math.max(y, v) <= b.y + 0.01 ||
            Math.min(y, v) >= b.y + b.height - 0.01,
          key + b.id,
        );
    }
  console.log(key, boxes.length, paths.length);
}
