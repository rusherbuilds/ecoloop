import { districts } from "./districts";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Row } from "../api";
export const colors: Row = {
  F: "#38e6fc",
  L: "#bb90ff",
  T: "#ffb755",
  P: "#ff7288",
  W: "#679aff",
  R: "#44ec9f",
  B: "#f6ecad",
};
type Batch = {
  geometry: T.BufferGeometry;
  matrices: T.Matrix4[];
  colors: T.Color[];
  lit: boolean;
};
export type CityCamera = { position: T.Vector3; target: T.Vector3 };
export function scene(
  host: HTMLDivElement,
  data: Row,
  visible: Set<string>,
  route: string[],
  itinerary: number[][],
  rejected: string[],
  selected: string,
  choose: (id: string) => void,
  saved?: CityCamera,
) {
  const canvas = new T.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  canvas.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  host.append(canvas.domElement);
  const world = new T.Scene(),
    camera = new T.PerspectiveCamera(37, 1, 0.3, 1200),
    controls = new OrbitControls(camera, canvas.domElement);
  world.background = new T.Color("#061322");
  world.fog = new T.FogExp2(0x0b2036, 0.00188);
  controls.maxPolarAngle = 1.42;
  controls.minDistance = 12;
  controls.maxDistance = 680;
  const cols = data.rules.columns,
    rows = data.rules.rows;
  const point = (e: Row) =>
    new T.Vector3((e.x - (cols - 1) / 2) * 10, 0, (e.z - (rows - 1) / 2) * 10);
  const indexed = new Map<string, Row>(
    data.entities.map((e: Row) => [e.id, e]),
  );
  const sky = new T.HemisphereLight(0xd3edff, 0x456689, 1.45),
    moon = new T.DirectionalLight(0xc3eaff, 2.1);
  moon.position.set(-45, 60, 12);
  world.add(sky, moon);
  const batches: Record<string, Batch> = {};
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    lit = false,
    round = false,
    yaw = 0,
    roll = 0,
  ) {
    const key = String(+lit) + String(+round);
    const b = (batches[key] ??= {
      geometry: round
        ? new T.CylinderGeometry(0.5, 0.5, 1, 16)
        : new T.BoxGeometry(),
      matrices: [],
      colors: [],
      lit,
    });
    b.matrices.push(
      new T.Matrix4()
        .makeRotationFromEuler(new T.Euler(0, yaw, roll, "YXZ"))
        .scale(new T.Vector3(w, h, d))
        .setPosition(x, y, z),
    );
    b.colors.push(new T.Color(c));
  }
  districts(data, part);
  const lights: T.Vector3[] = [],
    tints: T.Color[] = [];
  const beacons = new Map<string, number>();
  const targets: T.Mesh[] = [],
    hitGeo = new T.BoxGeometry(),
    hitMat = new T.MeshBasicMaterial({ visible: false });
  for (const e of data.entities) {
    const { x, z } = point(e),
      k = e.kind,
      on = visible.has(e.id),
      active = route.includes(e.id) || selected === e.id;
    const c = active
      ? "#fff189"
      : rejected.includes(e.id)
        ? "#fa4260"
        : on
          ? colors[k]
          : "#293b4e";
    part(x, 0.12, z, 7.55, 0.22, 7.55, "#263e53");
    part(x, 0.24, z, 7.25, 0.04, 7.25, "#172e42");
    for (const sign of [-1, 1]) {
      part(
        x + sign * 3.65,
        0.27,
        z,
        0.08,
        0.04,
        7.3,
        active ? c : "#446277",
        true,
      );
      part(
        x,
        0.27,
        z + sign * 3.65,
        7.3,
        0.04,
        0.08,
        active ? c : "#446277",
        true,
      );
      part(x + sign * 3.5, 1, z + 3.55, 0.055, 1.6, 0.055, "#668295");
      lights.push(new T.Vector3(x + sign * 3.5, 1.86, z + 3.55));
      tints.push(new T.Color("#ffc674"));
      part(x + sign * 3.5, 1.82, z + 3.55, 0.16, 0.12, 0.27, "#ffe5a4", true);
    }
    if (!on) continue;
    let top = 3;
    function hall(dx: number, dz: number, w: number, d: number, h: number) {
      part(x + dx, 0.25 + h / 2, z + dz, w, h, d, "#31536e");
      part(x + dx, h + 0.26, z + dz, w + 0.12, 0.16, d + 0.12, "#56778d");
      part(x + dx, h + 0.14, z + dz, w + 0.1, 0.12, d + 0.1, c, true);
      for (let j = 0.75; j < h; j += 0.77)
        for (let a = 0.35; a < w - 0.2; a += 0.56)
          part(
            x + dx - w / 2 + a,
            j,
            z + dz + d / 2,
            0.32,
            0.22,
            0.06,
            Math.round(j * 10 + a * 10) % 4 ? c : "#244055",
            true,
          );
      for (let j = 0; j < 3; j++)
        part(
          x + dx - 0.6 + j * 0.6,
          h + 0.45,
          z + dz - 0.35,
          0.45,
          0.36,
          0.74,
          "#243949",
        );
      top = Math.max(top, h + 0.5);
    }
    if (k === "F") {
      hall(-0.85, -0.55, 4, 4.4, 2 + (e.x % 3) * 0.4);
      for (const a of [1.8, 2.75]) {
        part(x + a, 2.5, z - 1.65, 0.65, 4.6, 0.65, "#638194", false, true);
        for (const j of [3.9, 4.35, 4.8])
          part(
            x + a,
            j,
            z - 1.65,
            0.69,
            0.13,
            0.69,
            j === 4.8 ? "#ff6159" : c,
            true,
            true,
          );
        part(x + a, 1.05, z + 0.58, 0.86, 1.65, 0.86, "#97acb1", false, true);
      }
      top = 4.8;
      for (let j = 0; j < 5; j++)
        part(
          x - 2.6 + j * 0.8,
          top - 2.31 + (e.x % 3) * 0.4,
          z - 0.48,
          0.12,
          0.13,
          4,
          "#93bed4",
        );
    } else if (k === "P" || k === "R") {
      for (const a of [-1.62, 1.62])
        for (const b of [-1.6, 1.6]) {
          const h = k === "P" ? 2.55 : 1.35;
          part(x + a, h / 2 + 0.25, z + b, 2.7, h, 2.7, "#638298", false, true);
          part(x + a, h + 0.25, z + b, 2.77, 0.16, 2.77, c, true, true);
          part(x + a, h + 0.4, z + b, 2.36, 0.17, 2.36, "#20394a", false, true);
        }
      part(x, 1.25, z, 6, 0.19, 0.17, c, true);
    } else if (k === "T" || k === "W") {
      hall(0, -1.65, 5.9, 2.6, k === "T" ? 1.6 : 2.4);
      for (let j = -2; j <= 2; j++) {
        part(
          x + j,
          0.79,
          z + 1.3,
          0.76,
          1,
          2.18,
          j % 2 ? "#8b5943" : "#47698d",
        );
        part(x + j, 0.67, z + 2.67, 0.74, 0.72, 0.58, c, true);
      }
    } else {
      hall(-1, -0.3, 3.25, 4.85, k === "B" ? 6 : 3.6);
      hall(1.7, 0.4, 2, 3.4, 2.2);
    }
    const hit = new T.Mesh(hitGeo, hitMat);
    hit.scale.set(7, top, 7);
    hit.position.set(x, top / 2, z);
    hit.userData.entity = e;
    targets.push(hit);
    beacons.set(e.id, top + 2.1);
    world.add(hit);
    lights.push(new T.Vector3(x, top + 1.1, z));
    tints.push(new T.Color(c));
    part(x, top + 1, z, 1.07, 0.48, 1.07, c, true, true);
    for (const sign of [-1, 1]) {
      part(x + sign * 3.6, 0.33, z, 0.13, 0.12, 7.3, c, true);
      part(x, 0.33, z + sign * 3.6, 7.3, 0.12, 0.13, c, true);
    }
    if (active || rejected.includes(e.id))
      part(x, top + 2, z, 0.1, 3, 0.1, c, true);
  }
  // One additive point cloud for the soft light around lamps and roof beacons.
  const glow = document.createElement("canvas");
  glow.width = glow.height = 64;
  const ctx = glow.getContext("2d")!,
    gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.22, "#ffffff60");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new T.CanvasTexture(glow);
  const cloud = new T.BufferGeometry().setFromPoints(lights);
  cloud.setAttribute(
    "color",
    new T.Float32BufferAttribute(
      tints.flatMap((t) => t.toArray()),
      3,
    ),
  );
  const bulbs = new T.PointsMaterial({
    size: 7,
    vertexColors: true,
    map: texture,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  world.add(new T.Points(cloud, bulbs));
  for (const b of Object.values(batches)) {
    const mesh = new T.InstancedMesh(
      b.geometry,
      b.lit ? new T.MeshBasicMaterial() : new T.MeshLambertMaterial(),
      b.matrices.length,
    );
    b.matrices.forEach((m, i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, b.colors[i]);
    });
    world.add(mesh);
  }
  const gates = route.map((id) =>
    point(indexed.get(id)!).add(new T.Vector3(-5, 0.65, 5)),
  );
  const path = itinerary.map(
    ([i, j]) => new T.Vector3((i - cols / 2) * 10, 0.89, (j - rows / 2) * 10),
  );
  if (path.length) {
    for (let j = 0; j < gates.length; j++) {
      const location = point(indexed.get(route[j])!);
      const connector = new T.LineCurve3(
        gates[j],
        new T.Vector3(location.x, 6.1, location.z),
      );
      world.add(
        new T.Mesh(
          new T.TubeGeometry(connector, 2, 0.075, 5, false),
          new T.MeshBasicMaterial({ color: 0xffee91 }),
        ),
      );
    }
    for (let j = 1; j < path.length; j++) {
      const delta = path[j].clone().sub(path[j - 1]);
      if (delta.length() < 4 || j % 3) continue;
      const arrow = new T.Mesh(
        new T.ConeGeometry(0.85, 2.3, 6),
        new T.MeshBasicMaterial({ color: 0xfffaf0 }),
      );
      arrow.position.copy(path[j - 1]).lerp(path[j], 0.5);
      arrow.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        delta.normalize(),
      );
      world.add(arrow);
    }
    // Independent straight segments are robust to an immediate U-turn at a gate.
    const streets = new T.InstancedMesh(
      new T.BoxGeometry(1, 0.38, 1),
      new T.MeshBasicMaterial({ color: 0xffd845 }),
      path.length - 1,
    );
    path.slice(1).forEach((end, i) => {
      const start = path[i],
        mid = start.clone().lerp(end, 0.5);
      streets.setMatrixAt(
        i,
        new T.Matrix4()
          .makeScale(
            Math.abs(end.x - start.x) + 0.72,
            1,
            Math.abs(end.z - start.z) + 0.72,
          )
          .setPosition(mid),
      );
    });
    world.add(streets);
  }
  // Project actual roof beacons into the view. No extra WebGL draw loop while idle.
  const labels = route.map((id, i) => {
    const e = indexed.get(id)!;
    const button = document.createElement("button");
    button.className = "routeStop";
    button.dir = "ltr";
    button.textContent = String(i + 1) + " · " + id;
    button.title = e.name;
    button.setAttribute("aria-label", e.name + " " + id);
    button.onclick = () => choose(id);
    host.append(button);
    const anchor = point(e);
    anchor.y = beacons.get(id) ?? 6;
    return { button, anchor };
  });
  function render() {
    canvas.render(world, camera);
    const placed: { x: number; y: number }[] = [];
    const w = host.clientWidth,
      h = host.clientHeight;
    for (const { button, anchor } of labels) {
      const projected = anchor.clone().project(camera);
      const x = ((1 + projected.x) * w) / 2,
        y = ((1 - projected.y) * h) / 2;
      const outside =
        Math.abs(projected.z) > 1 || x < 31 || x > w - 31 || y < 32 || y > h;
      const hidden =
        outside ||
        placed.some((p) => Math.abs(x - p.x) < 66 && Math.abs(y - p.y) < 32);
      button.hidden = hidden;
      if (!hidden) {
        placed.push({ x, y });
        button.style.left = x + "px";
        button.style.top = y + "px";
      }
    }
  }
  function look(x: number, z: number, distance: number, side = 0.12) {
    controls.target.set(x, 0, z);
    camera.position.set(
      x + side * distance,
      0.73 * distance,
      z + 0.68 * distance,
    );
    controls.update();
    render();
  }
  function reset() {
    const distance = Math.max(245, 511 / camera.aspect);
    look(
      route.length ? 53 : 0,
      10,
      distance * (route.length ? 1.11 : 1),
      0.075,
    );
  }
  function visit(index: number) {
    const zone = data.rules.landmarks[index];
    if (!zone) {
      reset();
      return;
    }
    const [x, z, w, h] = zone.bounds;
    look(
      (x + w / 2 - cols / 2) * 10,
      (z + h / 2 - rows / 2) * 10,
      Math.max(
        61,
        h * 14,
        (w * 19) / camera.aspect,
        zone.kind === "downtown" ? 99 : 0,
      ),
      0.25,
    );
  }
  function locate(id: string) {
    const e = indexed.get(id);
    if (e) {
      const { x, z } = point(e);
      look(x + 6, z, 40, 0.24);
    }
  }
  function resize() {
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    canvas.setSize(host.clientWidth, host.clientHeight);
    if (saved) {
      camera.position.copy(saved.position);
      controls.target.copy(saved.target);
      controls.update();
      render();
    } else reset();
  }
  const observer = new ResizeObserver(() => {
    if (
      canvas.domElement.clientWidth !== host.clientWidth ||
      canvas.domElement.clientHeight !== host.clientHeight
    ) {
      saved = undefined;
      resize();
    }
  });
  observer.observe(host);
  resize();
  controls.addEventListener("change", render);
  const ray = new T.Raycaster(),
    tip = document.createElement("label");
  host.append(tip);
  function hover(ev: PointerEvent) {
    const b = host.getBoundingClientRect(),
      x = ev.clientX - b.left,
      y = ev.clientY - b.top;
    ray.setFromCamera(
      new T.Vector2((x / b.width) * 2 - 1, 1 - (y / b.height) * 2),
      camera,
    );
    const e = ray.intersectObjects(targets, false)[0]?.object.userData.entity;
    tip.style.cssText = `left:${Math.min(x + 15, b.width - 190)}px;top:${Math.max(0, y - 40)}px;display:${e ? "block" : "none"}`;
    tip.textContent = e ? e.name + " · " + e.id : "";
    return e;
  }
  let down = [0, 0];
  canvas.domElement.onpointermove = hover;
  canvas.domElement.onpointerleave = () => (tip.style.display = "none");
  canvas.domElement.onpointerdown = (e) => (down = [e.clientX, e.clientY]);
  canvas.domElement.onpointerup = (e) => {
    if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) {
      const hit = hover(e);
      if (hit) choose(hit.id);
    }
  };
  return {
    reset,
    visit,
    locate,
    pose: () => ({
      position: camera.position.clone(),
      target: controls.target.clone(),
    }),
    dispose() {
      observer.disconnect();
      controls.dispose();
      world.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
      texture.dispose();
      cloud.dispose();
      bulbs.dispose();
      canvas.dispose();
      canvas.forceContextLoss();
      canvas.domElement.remove();
      tip.remove();
      labels.forEach(({ button }) => button.remove());
    },
  };
}
