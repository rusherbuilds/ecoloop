import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Row } from "../api";
import { positions, Stage } from "./replay";
import names from "../graph/names.json";

export function viewport(
  host: HTMLDivElement,
  view: Row,
  steps: Stage[],
  jump: (i: number) => void,
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(1.6, devicePixelRatio));
  const canvas = renderer.domElement;
  host.append(canvas);
  const world = new T.Scene(),
    camera = new T.OrthographicCamera(-12, 12, 7, -7, 0.1, 160);
  const orbit = new OrbitControls(camera, canvas);
  orbit.minZoom = 0.55;
  orbit.maxZoom = 2.8;
  orbit.minPolarAngle = 0.12;
  orbit.maxPolarAngle = 1.3;
  camera.position.set(1, 25, 19);
  orbit.update();
  orbit.saveState();
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const width = Math.max(11.6, (6.6 * w) / h);
    camera.right = width;
    camera.left = -width;
    camera.top = (width * h) / w;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const ctx = dot.getContext("2d")!,
    g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "white");
  g.addColorStop(0.12, "#ffffffcc");
  g.addColorStop(0.4, "#ffffff44");
  g.addColorStop(1, "#ffffff00");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const halo = new T.CanvasTexture(dot);
  const field: number[] = [],
    tints: number[] = [];
  for (let x = -110; x <= 110; x++)
    for (let z = -70; z <= 70; z++) {
      const y = 0.18 * Math.sin(x * 0.12 + z * 0.07) * Math.cos(z * 0.18);
      field.push(x * 0.19, -0.36 + y, z * 0.19);
      const f =
        (x % 5 === 0 || z % 5 === 0 ? 0.85 : 0.38) *
        Math.exp(-0.00013 * (x * x + z * z));
      tints.push(0.05 * f, 0.55 * f, 0.8 * f);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(field, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
  const floor = new T.Points(
    geo,
    new T.PointsMaterial({
      vertexColors: true,
      size: 1.6,
      transparent: true,
      opacity: 0.72,
    }),
  );
  world.add(floor);
  function ring(
    parent: T.Object3D,
    r: number,
    w: number,
    color: number,
    opacity: number,
    angle = Math.PI * 2,
  ) {
    const m = new T.Mesh(
      new T.RingGeometry(r - w, r, 96, 1, 0, angle),
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: T.DoubleSide,
        depthWrite: false,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    parent.add(m);
    return m;
  }
  for (const r of [2.4, 5.1, 7.8, 10.5, 13.2])
    ring(world, r, 0.017, 0x52bedc, 0.19).position.y = -0.12;
  const scanner = ring(world, 9, 0.034, 0x58dcff, 0.4, 1.1);
  const cyan = 0x4eeaff,
    amber = 0xffac45;
  const points: Record<string, T.Vector3> = {};
  const nodes = (view.ids as string[]).map((id: string) => {
    const [x, z] = positions[id],
      p = new T.Group();
    p.position.set(x, 0, z);
    world.add(p);
    points[id] = new T.Vector3(x, 0.23, z);
    const index = steps.findIndex((s) => s.ids.includes(id));
    const color = id === "H06" ? 0x7291a8 : id[0] === "H" ? amber : cyan;
    const base = new T.Mesh(
      new T.CylinderGeometry(0.78, 0.85, 0.17, 32),
      new T.MeshBasicMaterial({ color: 0x0a2334 }),
    );
    p.add(base);
    const rim = ring(p, 0.8, 0.048, color, 0.8);
    rim.position.y = 0.11;
    const sweep = ring(p, 1.02, 0.065, color, 0.85, 4.9);
    sweep.position.y = 0.12;
    const pulse = ring(p, 1, 0.025, color, 0.9);
    pulse.position.y = 0.14;
    const size = id === "H02" ? 0.68 : 0.46;
    const shape =
      id === "H02"
        ? new T.IcosahedronGeometry(size, 1)
        : id[0] === "H"
          ? new T.OctahedronGeometry(size)
          : new T.BoxGeometry(0.67, 0.67, 0.67, 2, 2, 2);
    const core = new T.Mesh(
      shape,
      new T.MeshBasicMaterial({ wireframe: true, color, transparent: true }),
    );
    core.position.y = 0.79;
    p.add(core);
    const light = new T.Sprite(
      new T.SpriteMaterial({
        map: halo,
        color,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    light.position.y = 0.75;
    light.scale.setScalar(2.9);
    p.add(light);
    const label = document.createElement("button");
    label.className = "pin";
    label.dir = "rtl";
    label.innerText = id + "\n" + (names as Row)[id];
    label.dataset.node = id;
    label.disabled = index < 0;
    label.title = index < 0 ? "مسار بديل غير مستخدم" : label.innerText;
    label.onclick = () => jump(index);
    host.append(label);
    return { id, index, core, light, pulse, sweep, rim, label };
  });
  const lines = view.edges.map((edge: Row) => {
    const a = points[edge.from],
      b = points[edge.to],
      mid = a.clone().lerp(b, 0.5);
    mid.y += 0.65;
    if (edge.from === "O11" && edge.to === "H00") mid.z -= 3.2;
    if (edge.from === "H01" && edge.to === "H07") mid.z += 1.55;
    if (edge.from === "O15" && edge.to === "H00") mid.z += 0.35;
    const curve = new T.QuadraticBezierCurve3(a, mid, b);
    const color = edge.from.startsWith("H") ? amber : cyan;
    const wire = new T.Mesh(
      new T.TubeGeometry(curve, 40, 0.024, 5, false),
      new T.MeshBasicMaterial({ color, transparent: true }),
    );
    world.add(wire);
    const packet = new T.Points(
      new T.BufferGeometry().setAttribute(
        "position",
        new T.Float32BufferAttribute(new Float32Array(36 * 3), 3),
      ),
      new T.PointsMaterial({
        color,
        size: 6,
        map: halo,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    packet.frustumCulled = false;
    world.add(packet);
    return { wire, packet, curve, edge };
  });
  let stage = 0,
    playing = true,
    time = 0,
    last = performance.now(),
    speed = 1,
    frame = 0;
  const point = new T.Vector3();
  function render(now: number) {
    if (!playing && now - last < 1000 / 20) {
      frame = requestAnimationFrame(render);
      return;
    }
    if (playing) time += Math.min((now - last) / 1000, 0.1) * speed;
    last = now;
    scanner.rotation.z = -time * 0.32;
    const step = steps[stage];
    camera.updateMatrixWorld();
    const placed: { x: number; y: number; w: number; h: number }[] = [];
    const w = host.clientWidth,
      h = host.clientHeight;
    for (const n of nodes) {
      const active = stage === n.index,
        visited = n.index >= 0 && n.index < stage;
      n.core.rotation.set(0.42, time * 0.65, 0.25);
      n.core.position.y = 0.78 + 0.09 * Math.sin(time * 3);
      n.core.material.opacity = active ? 1 : visited ? 0.78 : 0.45;
      n.sweep.rotation.z = time * 1.6;
      n.sweep.visible = active;
      n.light.material.opacity = active ? 0.95 : visited ? 0.5 : 0.23;
      n.pulse.visible = active;
      n.pulse.scale.setScalar(1 + (time % 1.6) * 0.5);
      n.pulse.material.opacity = 1 - (time % 1.6) / 1.6;
      n.rim.material.opacity = active || visited ? 0.94 : 0.33;
      point.copy(points[n.id]);
      point.z += 1.24;
      point.project(camera);
      const box = {
        x: ((1 + point.x) * w) / 2,
        y: ((1 - point.y) * h) / 2,
        w: n.label.offsetWidth,
        h: n.label.offsetHeight,
      };
      while (
        placed.some(
          (b) =>
            Math.abs(b.x - box.x) < (b.w + box.w) / 2 + 4 &&
            box.y < b.y + b.h + 3 &&
            box.y + box.h + 3 > b.y,
        )
      )
        box.y += box.h + 4;
      placed.push(box);
      n.label.style.transform = `translate(${box.x}px,${box.y}px) translate(-50%,0)`;
      n.label.dataset.state = active ? "on" : visited ? "done" : "idle";
    }
    for (const { wire, packet, curve, edge } of lines) {
      const used = edge.from !== "H06" && edge.to !== "H06";
      const live =
        used && (step.ids.includes(edge.to) || step.ids.includes(edge.from));
      wire.material.opacity = live ? 0.95 : used ? 0.3 : 0.09;
      packet.visible = live;
      if (!live) continue;
      const attr = packet.geometry.attributes.position;
      for (let j = 0; j < 36; j++) {
        curve.getPoint(
          (time * 0.37 + Math.floor(j / 9) * 0.25 + (j % 9) * 0.009) % 1,
          point,
        );
        attr.setXYZ(j, point.x, point.y + 0.047, point.z);
      }
      attr.needsUpdate = true;
    }
    renderer.render(world, camera);
    frame = requestAnimationFrame(render);
  }
  frame = requestAnimationFrame(render);
  return {
    reset: () => orbit.reset(),
    update(i: number, run: boolean, k: number) {
      stage = i;
      playing = run;
      speed = k;
    },
    dispose() {
      cancelAnimationFrame(frame);
      ro.disconnect();
      orbit.dispose();
      world.traverse((o) => {
        if (
          o instanceof T.Mesh ||
          o instanceof T.Points ||
          o instanceof T.Sprite
        ) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      nodes.forEach((n) => n.label.remove());
      halo.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
