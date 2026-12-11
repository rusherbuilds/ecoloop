import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Row } from "./api";
const palettes: Record<string, number> = {
  supplier: 0xa8d6a0,
  buyer: 0xd4bc78,
  processor: 0x72d4ba,
  laboratory: 0xa2b5d9,
  warehouse: 0xb1a3bb,
  carrier: 0xb3bcc5,
};
const col = (s: Row) => palettes[s.kind] || 0x8abcb1;
export function Network({
  network,
  select,
  selected,
  focus = false,
  flat = false,
}: {
  network: Row;
  select: (id: string) => void;
  selected?: string;
  focus?: boolean;
  flat?: boolean;
}) {
  const canvas = useRef<HTMLDivElement>(null);
  const cb = useRef(select);
  cb.current = select;
  const [lost, setLost] = useState(false);
  const [labels, setLabels] = useState<
    { id: string; name: string; x: number; y: number }[]
  >([]);
  const nodes = network.nodes as Row[],
    edges = network.edges as Row[];
  useEffect(() => {
    if (flat || lost || !canvas.current || !nodes.length) return;
    const el = canvas.current;
    let r: THREE.WebGLRenderer;
    try {
      r = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setLost(true);
      return;
    }
    const scene = new THREE.Scene(),
      cam = new THREE.OrthographicCamera(-10, 10, 8, -8, 0.05, 110);
    const control = new OrbitControls(cam, r.domElement);
    control.enablePan = true;
    control.enableDamping = true;
    control.maxPolarAngle = Math.PI * 0.46;
    control.minZoom = 0.65;
    control.maxZoom = 3;
    r.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    r.setClearColor(0x12201e, 1);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.domElement.setAttribute("aria-label", "3D industrial network");
    el.appendChild(r.domElement);
    const amb = new THREE.HemisphereLight(0xe1f6e6, 0x687e74, 2.2);
    scene.add(amb);
    const sun = new THREE.DirectionalLight(0xfff1d9, 2.6);
    sun.position.set(-6, 12, 5);
    scene.add(sun);
    const allGeo: THREE.BufferGeometry[] = [],
      allMat: THREE.Material[] = [];
    const materials = new Map<string, THREE.MeshStandardMaterial>();
    function mat(color: number, em = 0) {
      let key = color + "/" + em;
      let m = materials.get(key);
      if (!m) {
        m = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.79,
          metalness: 0.14,
          emissive: em,
          emissiveIntensity: 0.55,
        });
        materials.set(key, m);
        allMat.push(m);
      }
      return m;
    }
    function mesh(
      parent: THREE.Object3D,
      g: THREE.BufferGeometry,
      m: THREE.Material,
      x = 0,
      y = 0,
      z = 0,
    ) {
      allGeo.push(g);
      let o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      parent.add(o);
      return o;
    }
    function box(
      p: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      color: number,
      x: number,
      y: number,
      z: number,
    ) {
      return mesh(p, new THREE.BoxGeometry(w, h, d), mat(color), x, y, z);
    }
    function cyl(
      p: THREE.Object3D,
      a: number,
      b: number,
      h: number,
      color: number,
      x: number,
      y: number,
      z: number,
    ) {
      return mesh(
        p,
        new THREE.CylinderGeometry(a, b, h, 12),
        mat(color),
        x,
        y,
        z,
      );
    }
    const ground = box(scene, 22, 0.19, 17, 0x1b2c28, 0, -0.25, 0);
    ground.rotation.y = 0;
    const grid = new THREE.GridHelper(28, 42, 0x3c5148, 0x2f433c);
    grid.position.y = -0.14;
    scene.add(grid);
    const actors: THREE.Group[] = [];
    const coords = new Map<string, THREE.Vector3>();
    nodes.forEach((s, i) => {
      const x = s.data?.x ?? ((i % 3) - 1) * 3,
        z = s.data?.z ?? (Math.floor(i / 3) - 1) * 3;
      coords.set(s.id, new THREE.Vector3(x, 0, z));
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.userData.site = s.id;
      scene.add(g);
      actors.push(g);
      box(g, 2.7, 0.19, 1.9, 0x354840, 0, 0.0, 0);
      box(g, 2.48, 0.035, 1.68, 0x60776b, 0, 0.1, 0);
      const c = col(s);
      const roof = 0x78958b;
      const wall = s.kind === "buyer" ? 0xbaa881 : 0xa0ae9d;
      if (s.kind === "laboratory") {
        box(g, 1.4, 0.76, 0.86, 0xb1c0cc, 0, 0.51, 0);
        box(g, 0.92, 0.26, 0.55, 0x7d95a0, -0.1, 0.99, 0);
        for (let k = 0; k < 6; k++)
          box(g, 0.112, 0.31, 0.02, 0x384f5c, -0.51 + k * 0.19, 0.55, 0.438);
      } else if (s.kind === "carrier") {
        box(g, 1.6, 0.45, 0.58, roof, 0, 0.34, -0.37);
        for (let k = 0; k < 3; k++) {
          box(g, 0.64, 0.25, 0.25, 0xa8bab3, -0.79 + k * 0.75, 0.25, 0.34);
          box(g, 0.17, 0.21, 0.25, c, -0.37 + k * 0.75, 0.22, 0.34);
        }
      } else if (s.kind === "processor") {
        for (let k = 0; k < 3; k++) {
          cyl(g, 0.26, 0.3, 0.92, 0xa2bab0, -0.79 + k * 0.59, 0.57, -0.21);
          cyl(g, 0.24, 0.26, 0.14, c, -0.79 + k * 0.59, 1.1, -0.21);
        }
        box(g, 1.66, 0.34, 0.54, roof, 0, 0.29, 0.45);
        for (let k = 0; k < 3; k++)
          box(g, 0.055, 0.24, 0.55, 0xc4bb87, -0.78 + k * 0.6, 0.6, 0.11);
      } else {
        box(g, 1.72, 0.59, 0.83, wall, -0.12, 0.43, -0.07);
        for (let k = 0; k < 4; k++) {
          let obj = box(
            g,
            0.45,
            0.12,
            0.94,
            roof,
            -0.74 + k * 0.42,
            0.79,
            -0.07,
          );
          obj.rotation.z = 0.15;
        }
        for (let k = 0; k < 7; k++)
          box(g, 0.11, 0.18, 0.025, 0x38534b, -0.78 + k * 0.22, 0.5, 0.35);
        cyl(g, 0.085, 0.13, 1.21, 0xa7b0a0, 0.92, 0.73, -0.48);
        cyl(g, 0.092, 0.094, 0.12, c, 0.92, 1.27, -0.48);
        cyl(g, 0.19, 0.2, 0.49, c, 0.81, 0.38, 0.4);
      }
      if (s.id === selected) {
        const ring = mesh(
          g,
          new THREE.RingGeometry(1.52, 1.58, 60),
          mat(0x8fdcb8, 0x5c9875),
          0,
          0.14,
          0,
        );
        ring.rotation.x = -Math.PI / 2;
      }
    });
    const movers: { curve: THREE.Curve<THREE.Vector3>; marker: THREE.Mesh }[] =
      [];
    for (const e of edges) {
      const a = coords.get(e.source),
        b = coords.get(e.target);
      if (!a || !b) continue;
      const y = 0.135;
      const p0 = a.clone().setY(y),
        p3 = b.clone().setY(y),
        mid = new THREE.Vector3((a.x + b.x) * 0.5, y, (a.z + b.z) * 0.5);
      const curve = new THREE.CatmullRomCurve3([
        p0,
        new THREE.Vector3((p0.x + mid.x) / 2, y, p0.z),
        mid,
        new THREE.Vector3((p3.x + mid.x) / 2, y, p3.z),
        p3,
      ]);
      mesh(
        scene,
        new THREE.TubeGeometry(curve, 40, 0.095, 5, false),
        mat(0x4f675b),
      );
      mesh(
        scene,
        new THREE.TubeGeometry(
          curve,
          40,
          e.tonnes ? Math.min(0.09, 0.028 + e.tonnes * 0.006) : 0.026,
          5,
          false,
        ),
        mat(e.kind === "assay" ? 0xa2b6d0 : 0x83cb9e, 0x617a5b),
      );
      movers.push({
        curve,
        marker: mesh(
          scene,
          new THREE.SphereGeometry(0.09, 8, 6),
          mat(0xdfecbd, 0x8cb880),
        ),
      });
    }
    const center =
      focus && selected && coords.has(selected)
        ? coords.get(selected)!.clone()
        : new THREE.Vector3(0, 0, 0);
    control.target.copy(center);
    cam.position.copy(center).add(new THREE.Vector3(12, 12, 17));
    cam.zoom = focus ? 2.05 : 1.03;
    cam.updateProjectionMatrix();
    control.update();
    let disposed = false,
      raf = 0,
      prev = 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    function resize() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      r.setSize(w, h, false);
      const v = 6.4;
      cam.left = (-v * w) / h;
      cam.right = (v * w) / h;
      cam.top = v;
      cam.bottom = -v;
      cam.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const ray = new THREE.Raycaster();
    let down = [0, 0];
    function press(ev: PointerEvent) {
      down = [ev.clientX, ev.clientY];
    }
    function pick(ev: PointerEvent) {
      if (Math.hypot(ev.clientX - down[0], ev.clientY - down[1]) > 5) return;
      const rect = r.domElement.getBoundingClientRect();
      ray.setFromCamera(
        new THREE.Vector2(
          ((ev.clientX - rect.left) / rect.width) * 2 - 1,
          1 - ((ev.clientY - rect.top) / rect.height) * 2,
        ),
        cam,
      );
      let obj: THREE.Object3D | undefined = ray.intersectObjects(
        actors,
        true,
      )[0]?.object;
      while (obj && !obj.userData.site) obj = obj.parent ?? undefined;
      if (obj) cb.current(obj.userData.site);
    }
    const fail = (e: Event) => {
      e.preventDefault();
      setLost(true);
    };
    r.domElement.addEventListener("webglcontextlost", fail);
    r.domElement.addEventListener("pointerdown", press);
    r.domElement.addEventListener("pointerup", pick);
    function frame(t: number) {
      if (disposed) return;
      raf = requestAnimationFrame(frame);
      control.update();
      movers.forEach(
        (m, i) =>
          (m.marker.position.copy(
            m.curve.getPointAt(((reduced ? 0 : t * 0.00009) + i * 0.21) % 1),
          ).y += 0.07),
      );
      r.render(scene, cam);
      if (t - prev > 90) {
        prev = t;
        setLabels(
          nodes
            .map((s) => {
              const p = coords.get(s.id)!.clone();
              p.y = 1.6;
              p.project(cam);
              return {
                id: s.id,
                name: s.name,
                x: (p.x + 1) * 50,
                y: (1 - p.y) * 50,
              };
            })
            .filter((l) => l.x > 4 && l.x < 96 && l.y > 5 && l.y < 90),
        );
      }
    }
    frame(0);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      r.domElement.removeEventListener("webglcontextlost", fail);
      r.domElement.removeEventListener("pointerdown", press);
      r.domElement.removeEventListener("pointerup", pick);
      control.dispose();
      allGeo.forEach((g) => g.dispose());
      allMat.forEach((m) => m.dispose());
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
      r.dispose();
      r.domElement.remove();
    };
  }, [network, selected, focus, flat, lost]);
  const pos = (s: Row, i: number) => [
    65 + ((s.data?.x ?? (i % 3) * 2) + 5) * 42,
    48 + ((s.data?.z ?? Math.floor(i / 3) * 2) + 5) * 28,
  ];
  if (flat || lost)
    return (
      <div className="scene flat">
        <svg viewBox="0 0 580 365" aria-label="2D network map">
          {edges.map((e, i) => {
            const a = nodes.findIndex((s) => s.id === e.source),
              b = nodes.findIndex((s) => s.id === e.target);
            if (a < 0 || b < 0) return null;
            const [x, y] = pos(nodes[a], a),
              [xx, yy] = pos(nodes[b], b);
            return (
              <path
                key={i}
                d={`M${x} ${y} Q${x} ${yy} ${xx} ${yy}`}
                fill="none"
                stroke="#76aa8c"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
            );
          })}
          {nodes.map((s, i) => {
            const [x, y] = pos(s, i);
            return (
              <g
                key={s.id}
                role="button"
                tabIndex={0}
                aria-label={s.name}
                onKeyDown={(e) => e.key === "Enter" && select(s.id)}
                onClick={() => select(s.id)}
              >
                <path
                  d={`M${x} ${y - 16} l23 12 v12 l-23 12 -23 -12 v-12z`}
                  fill={selected === s.id ? "#9ccbad" : "#3c6052"}
                  stroke="#a0b5a6"
                />
                <text x={x} y={y + 37} textAnchor="middle">
                  {s.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  return (
    <div className="scene" ref={canvas}>
      {labels.map((l) => (
        <button
          type="button"
          key={l.id}
          className={"maplabel " + (l.id === selected ? "chosen" : "")}
          style={{ left: l.x + "%", top: l.y + "%" }}
          onClick={() => select(l.id)}
        >
          {l.name}
        </button>
      ))}
    </div>
  );
}
