import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { api } from "./api";
import "./cairo3dmap.css";

type Marker = {
  id: string; name: string; category: string; sector: string;
  zone_id?: string; zone_name?: string; latitude: number; longitude: number;
  geo_precision?: string; synthetic?: boolean;
};
type Category = { id: string; label: string; color: string; short: string };

export const CITY_CATEGORIES: Category[] = [
  { id: "manufacturer", label: "المصانع", color: "#20d9ff", short: "مصنع" },
  { id: "laboratory", label: "المعامل", color: "#a88aff", short: "معمل" },
  { id: "processor", label: "المعالجة الصناعية", color: "#ffad42", short: "معالجة" },
  { id: "recycler", label: "إعادة التدوير", color: "#28e0bd", short: "تدوير" },
  { id: "logistics_provider", label: "النقل واللوجستيات", color: "#ffd166", short: "لوجستيات" },
  { id: "warehouse", label: "المخازن", color: "#ff8f70", short: "مخزن" },
  { id: "waste_manager", label: "إدارة المخلفات", color: "#ff70b8", short: "مخلفات" },
  { id: "treatment", label: "المعالجة البيئية", color: "#79bfff", short: "بيئة" },
  { id: "trader", label: "التجار والوسطاء", color: "#e6dc8b", short: "تجارة" },
];
const CATEGORY_BY_ID = Object.fromEntries(CITY_CATEGORIES.map((c) => [c.id, c]));
const ZONES = [
  { id: "mostorod", name: "منطقة مسطرد" },
  { id: "shubra_kheima", name: "شبرا الخيمة" },
  { id: "obour", name: "مدينة العبور" },
  { id: "10th_ramadan", name: "العاشر من رمضان" },
  { id: "badr", name: "مدينة بدر" },
  { id: "shorouk", name: "الشروق" },
  { id: "sixth_october", name: "السادس من أكتوبر" },
  { id: "abu_rawash", name: "أبو رواش" },
  { id: "15th_may", name: "مدينة 15 مايو" },
  { id: "qalyub", name: "القليوبية الصناعية" },
];
const ZONE_CENTER: Record<string, [number, number]> = Object.fromEntries(
  ZONES.map((z, i) => [z.id, [((i % 5) - 2) * 710, (Math.floor(i / 5) - 0.5) * 700]])
);

function sectorArabic(sector: string) {
  const map: Record<string,string> = {
    Petrochemicals:"البتروكيماويات", Textiles:"المنسوجات", "Food & Beverage":"الأغذية والمشروبات",
    Metals:"المعادن", Cement:"الأسمنت", Paper:"الورق", Plastics:"البلاستيك", Glass:"الزجاج",
    Pharmaceuticals:"الأدوية", Agriculture:"الصناعات الزراعية"
  };
  return map[sector] || sector || "صناعة عامة";
}
function entityArabicName(marker: Marker) {
  const category = CATEGORY_BY_ID[marker.category]?.short || "جهة صناعية";
  const suffix = marker.id.match(/(\d+)$/)?.[1] || marker.id;
  return `${category} · ${sectorArabic(marker.sector)} · ${suffix}`;
}
function seeded(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
}
function merge(parts: THREE.BufferGeometry[]) {
  const result = mergeGeometries(parts, false) || new THREE.BoxGeometry(1, 1, 1);
  parts.forEach((p) => p.dispose());
  result.computeVertexNormals();
  return result;
}
function buildingGeometry(category: string): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const box = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y + h / 2, z); parts.push(g);
  };
  const tank = (r: number, h: number, x: number, z: number) => {
    const g = new THREE.CylinderGeometry(r, r, h, 12, 1); g.translate(x, h / 2, z); parts.push(g);
  };
  switch (category) {
    case "manufacturer":
      box(20, 9, 17, 0, 0, 0); box(7, 5, 8, -9, 0, 1); box(3, 16, 3, 7, 0, 5); box(12, 1, 18, 0, 9, 0); break;
    case "laboratory":
      box(16, 7, 14, 0, 0, 0); box(8, 5, 7, 0, 7, -1); box(2, 11, 2, 6, 0, 5); break;
    case "processor":
      box(17, 9, 14, -5, 0, 0); tank(4, 14, 7, -4); tank(3, 11, 7, 5); box(2, 12, 2, -7, 0, 8); break;
    case "recycler":
      box(18, 8, 16, 0, 0, 0); tank(4.5, 8, -7, 0); tank(3, 10, 7, 4); box(5, 5, 5, 8, 0, -6); break;
    case "logistics_provider":
      box(22, 7, 16, 0, 0, 0); box(8, 9, 8, -8, 0, -1); box(4, 3, 7, 10, 0, 6); break;
    case "warehouse":
      box(25, 8, 19, 0, 0, 0); box(25, 1, 19, 0, 8, 0); break;
    case "waste_manager":
      box(13, 6, 12, -3, 0, 0); box(5, 4, 5, 7, 0, -3); box(5, 4, 5, 7, 0, 4); break;
    case "treatment":
      box(13, 6, 12, -7, 0, 0); tank(4.5, 11, 5, -4); tank(4, 9, 5, 5); break;
    case "trader":
      box(11, 20, 11, 0, 0, 0); box(14, 2, 14, 0, 20, 0); box(3, 7, 3, 5, 0, 5); break;
    default: box(16, 7, 14, 0, 0, 0);
  }
  return merge(parts);
}
function makeZoneLabel(text: string) {
  const canvas = document.createElement("canvas"); canvas.width = 512; canvas.height = 96;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 96); ctx.direction = "rtl"; ctx.textAlign = "center";
  ctx.fillStyle = "rgba(4,13,23,.88)"; ctx.fillRect(12, 10, 488, 76);
  ctx.strokeStyle = "#29d8ff"; ctx.lineWidth = 2; ctx.strokeRect(12, 10, 488, 76);
  ctx.fillStyle = "#dff8ff"; ctx.font = "bold 34px Segoe UI, Arial"; ctx.fillText(text, 256, 59);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(material); sprite.scale.set(120, 22, 1); return sprite;
}

export function Cairo3DMap({ onSelect, selectedId, categoryFilter = "all" }: {
  onSelect: (id: string) => void; selectedId?: string; categoryFilter?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<{ renderer: THREE.WebGLRenderer; camera: THREE.PerspectiveCamera; controls: OrbitControls; meshes: Map<string, THREE.InstancedMesh>; positions: Map<string, THREE.Vector3>; markers: Marker[]; raf: number; selection?: THREE.Mesh; } | null>(null);
  const onSelectRef = useRef(onSelect); onSelectRef.current = onSelect;
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hoverName, setHoverName] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("");
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    let alive = true;
    api("/connection-ground/cairo/map").then((data) => {
      if (!alive) return;
      setMarkers(data.markers || []);
      setLoading(false);
    }).catch((e) => { if (alive) { setError((e as Error).message || "تعذر تحميل بيانات الشبكة التجريبية"); setLoading(false); } });
    return () => { alive = false; };
  }, []);

  const visibleMarkers = useMemo(() => categoryFilter === "all" ? markers : markers.filter((m) => m.category === categoryFilter), [markers, categoryFilter]);

  useEffect(() => {
    const el = host.current;
    if (!el || !markers.length) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" }); }
    catch { setError("تعذر تشغيل WebGL. حدّث تعريف كارت الشاشة أو فعّل Hardware Acceleration في المتصفح."); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.className = "city-three-canvas";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene(); scene.background = new THREE.Color("#030812"); scene.fog = new THREE.FogExp2("#030812", 0.00034);
    const camera = new THREE.PerspectiveCamera(48, el.clientWidth / Math.max(1, el.clientHeight), 0.1, 12000);
    camera.position.set(1650, 1750, 1950);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.065; controls.rotateSpeed = 0.52;
    controls.panSpeed = 0.8; controls.zoomSpeed = 0.9; controls.minDistance = 180; controls.maxDistance = 5600;
    controls.maxPolarAngle = Math.PI * 0.48; controls.target.set(0, 0, 0); controls.update();

    scene.add(new THREE.HemisphereLight(0x8acfff, 0x10131d, 1.65));
    const keyLight = new THREE.DirectionalLight(0x9edbff, 2.1); keyLight.position.set(-900, 1600, 800); scene.add(keyLight);
    const warmLight = new THREE.PointLight(0xffa64d, 1800, 1700); warmLight.position.set(300, 360, -100); scene.add(warmLight);
    const cyanLight = new THREE.PointLight(0x00cfff, 2100, 1900); cyanLight.position.set(-800, 420, 450); scene.add(cyanLight);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(3900, 1800), new THREE.MeshStandardMaterial({ color: 0x080f19, roughness: 0.95, metalness: 0.08 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -1.5; scene.add(ground);
    const grid = new THREE.GridHelper(3900, 130, 0x17435b, 0x10283b); grid.position.y = -0.8; (grid.material as THREE.Material).opacity = 0.22; (grid.material as THREE.Material).transparent = true; scene.add(grid);

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x111d2a, roughness: 0.86, metalness: 0.18, emissive: 0x06101a });
    const roadLineMat = new THREE.MeshBasicMaterial({ color: 0x1d718e, transparent: true, opacity: 0.52 });
    const addRoad = (x: number, z: number, w: number, d: number) => {
      const road = new THREE.Mesh(new THREE.BoxGeometry(w, 0.8, d), roadMat); road.position.set(x, -0.7, z); scene.add(road);
      const line = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 0.65), roadLineMat); line.position.set(x, -0.23, z); scene.add(line);
    };
    for (const z of [-700, 0, 700]) addRoad(0, z, 3900, 28);
    for (const x of [-1775, -1065, -355, 355, 1065, 1775]) {
      const road = new THREE.Mesh(new THREE.BoxGeometry(24, 0.8, 1800), roadMat); road.position.set(x, -0.7, 0); scene.add(road);
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 1800), roadLineMat); line.position.set(x, -0.23, 0); scene.add(line);
    }

    // Ten fictional industrial districts, each rendered as a physical 3D city block.
    ZONES.forEach((zone, index) => {
      const [x, z] = ZONE_CENTER[zone.id];
      const pad = new THREE.Mesh(new THREE.BoxGeometry(610, 1.4, 520), new THREE.MeshStandardMaterial({ color: index % 2 ? 0x0c1925 : 0x0b1723, roughness: 0.9, metalness: 0.12 }));
      pad.position.set(x, -1.0, z); scene.add(pad);
      const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(610, 1.5, 520)), new THREE.LineBasicMaterial({ color: index % 2 ? 0x286b88 : 0x8a5c2a, transparent: true, opacity: 0.72 }));
      outline.position.set(x, -0.2, z); scene.add(outline);
      const label = makeZoneLabel(zone.name); label.position.set(x, 48, z - 275); scene.add(label);
    });

    // A small central exchange hub anchors the visual city without implying a real address.
    const hub = new THREE.Group();
    const hubBase = new THREE.Mesh(new THREE.CylinderGeometry(38, 54, 14, 8), new THREE.MeshStandardMaterial({ color: 0x18364a, metalness: 0.7, roughness: 0.3, emissive: 0x07374a })); hubBase.position.y = 7; hub.add(hubBase);
    const hubCore = new THREE.Mesh(new THREE.CylinderGeometry(10, 14, 70, 8), new THREE.MeshStandardMaterial({ color: 0x9ceeff, emissive: 0x00bfe8, emissiveIntensity: 1.8, metalness: 0.8 })); hubCore.position.y = 48; hub.add(hubCore);
    const hubRing = new THREE.Mesh(new THREE.TorusGeometry(65, 1.8, 8, 80), new THREE.MeshBasicMaterial({ color: 0x20dfff, transparent: true, opacity: 0.8 })); hubRing.rotation.x = Math.PI / 2; hubRing.position.y = 3; hub.add(hubRing); scene.add(hub);

    const zoneSlots = new Map<string, number>();
    const byCategory = new Map<string, Marker[]>();
    const positions = new Map<string, THREE.Vector3>();
    for (const marker of markers) {
      const zoneId = marker.zone_id || ZONES[0].id;
      const slot = zoneSlots.get(zoneId) || 0; zoneSlots.set(zoneId, slot + 1);
      const [cx, cz] = ZONE_CENTER[zoneId] || ZONE_CENTER[ZONES[0].id];
      const col = slot % 22; const row = Math.floor(slot / 22);
      const jitter = seeded(marker.id);
      const x = cx + (col - 10.5) * 25 + (jitter - 0.5) * 4;
      const z = cz + (row - 8) * 27 + (seeded(marker.id + "z") - 0.5) * 4;
      positions.set(marker.id, new THREE.Vector3(x, 0, z));
      if (!byCategory.has(marker.category)) byCategory.set(marker.category, []);
      byCategory.get(marker.category)!.push(marker);
    }

    const meshes = new Map<string, THREE.InstancedMesh>();
    const markerLists = new Map<string, Marker[]>();
    for (const cat of CITY_CATEGORIES) {
      const rows = byCategory.get(cat.id) || [];
      if (!rows.length) continue;
      const geometry = buildingGeometry(cat.id);
      const material = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: false, roughness: 0.58, metalness: 0.34, emissive: new THREE.Color(cat.color).multiplyScalar(0.16), emissiveIntensity: 0.75 });
      const mesh = new THREE.InstancedMesh(geometry, material, rows.length);
      mesh.name = cat.id; mesh.userData.category = cat.id;
      const dummy = new THREE.Object3D();
      rows.forEach((marker, i) => {
        const p = positions.get(marker.id)!; const s = 0.78 + seeded(marker.id + "scale") * 0.23;
        dummy.position.set(p.x, 0, p.z); dummy.rotation.y = seeded(marker.id + "rot") * Math.PI * 2; dummy.scale.setScalar(s); dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        const base = new THREE.Color(cat.color); base.multiplyScalar(0.78 + seeded(marker.id + "lum") * 0.32); mesh.setColorAt(i, base);
      });
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere(); scene.add(mesh); meshes.set(cat.id, mesh); markerLists.set(cat.id, rows);
    }

    // Subtle animated routes link district exchange hubs; they are illustrative network paths, not live shipments.
    const routeMat = new THREE.LineBasicMaterial({ color: 0x20cfff, transparent: true, opacity: 0.17 });
    const routeCurves: THREE.CatmullRomCurve3[] = [];
    const centers = ZONES.map((z) => { const [x, zz] = ZONE_CENTER[z.id]; return new THREE.Vector3(x, 10, zz); });
    centers.forEach((p, i) => {
      const next = centers[(i + 3) % centers.length];
      const curve = new THREE.CatmullRomCurve3([p, new THREE.Vector3((p.x + next.x) / 2, 90, (p.z + next.z) / 2), next]);
      scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(36)), routeMat)); routeCurves.push(curve);
    });
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffc15c, transparent: true, opacity: 0.9 });
    const pulses = routeCurves.map((curve) => { const m = new THREE.Mesh(new THREE.SphereGeometry(4, 8, 8), pulseMat); scene.add(m); return m; });

    const raycaster = new THREE.Raycaster(); raycaster.params.Mesh = { threshold: 1 } as any;
    const pointer = new THREE.Vector2(); let down = { x: 0, y: 0 };
    const findHit = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const candidates = Array.from(meshes.values()).filter((m) => m.visible);
      const hit = raycaster.intersectObjects(candidates, false)[0];
      if (!hit || hit.instanceId === undefined) return null;
      const rows = markerLists.get((hit.object as THREE.InstancedMesh).name) || [];
      return rows[hit.instanceId] || null;
    };
    const pointerDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; };
    const pointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
      const hit = findHit(e); if (!hit) return;
      onSelectRef.current(hit.id);
      const p = positions.get(hit.id); if (p) {
        const target = new THREE.Vector3(p.x, 0, p.z); controls.target.copy(target);
        camera.position.set(p.x + 180, 230, p.z + 230); controls.update();
      }
    };
    let hoverRaf = 0;
    let pendingMove: PointerEvent | null = null;
    const pointerMove = (e: PointerEvent) => {
      pendingMove = e;
      if (hoverRaf) return;
      hoverRaf = requestAnimationFrame(() => {
        hoverRaf = 0;
        if (!pendingMove) return;
        const hit = findHit(pendingMove);
        renderer.domElement.style.cursor = hit ? "pointer" : "grab";
        setHoverName(hit ? entityArabicName(hit) : "");
        pendingMove = null;
      });
    };
    renderer.domElement.addEventListener("pointerdown", pointerDown);
    renderer.domElement.addEventListener("pointerup", pointerUp);
    renderer.domElement.addEventListener("pointermove", pointerMove);

    const selectionGeo = new THREE.TorusGeometry(22, 1.5, 8, 48);
    const selection = new THREE.Mesh(selectionGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }));
    selection.rotation.x = Math.PI / 2; selection.visible = false; scene.add(selection);

    const resize = () => { if (!host.current) return; const w = host.current.clientWidth; const h = host.current.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    const clock = new THREE.Clock(); let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate); const t = clock.getElapsedTime(); controls.update();
      pulses.forEach((pulse, i) => pulse.position.copy(routeCurves[i].getPointAt((t * 0.035 + i * 0.13) % 1)));
      hubRing.rotation.z = t * 0.16; selection.rotation.z = t * 0.25;
      renderer.render(scene, camera);
    };
    animate();
    viewer.current = { renderer, camera, controls, meshes, positions, markers, raf, selection };
    (viewer.current as any).scene = scene; (viewer.current as any).markerLists = markerLists;
    return () => {
      cancelAnimationFrame(raf); if (hoverRaf) cancelAnimationFrame(hoverRaf); ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", pointerDown); renderer.domElement.removeEventListener("pointerup", pointerUp); renderer.domElement.removeEventListener("pointermove", pointerMove);
      controls.dispose();
      scene.traverse((obj) => { const m = obj as THREE.Mesh; if (m.geometry) m.geometry.dispose(); if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose()); else if (m.material) m.material.dispose(); });
      renderer.dispose(); renderer.domElement.remove(); viewer.current = null;
    };
  }, [markers, resetKey]);

  useEffect(() => {
    const current = viewer.current; if (!current) return;
    current.meshes.forEach((mesh, category) => { mesh.visible = categoryFilter === "all" || category === categoryFilter; });
    if (selectedId) {
      const p = current.positions.get(selectedId);
      const marker = current.markers.find((m) => m.id === selectedId);
      if (p && marker) {
        setSelectedLabel(entityArabicName(marker));
        if (current.selection) { current.selection.position.set(p.x, 2, p.z); current.selection.visible = true; }
      }
    } else { if (current.selection) current.selection.visible = false; setSelectedLabel(""); }
  }, [categoryFilter, selectedId, markers]);

  useEffect(() => {
    const current = viewer.current; if (!current || !selectedId) return;
    const p = current.positions.get(selectedId); if (!p) return;
    const target = new THREE.Vector3(p.x, 0, p.z); current.controls.target.copy(target);
    current.camera.position.set(p.x + 180, 230, p.z + 230); current.controls.update();
  }, [selectedId]);

  return <section className="city3d-shell" dir="rtl">
    <div className="city3d-viewport" ref={host}>
      <div className="city3d-hud city3d-hud-top"><span><i className="hud-live"/> محاكاة حية · مدينة صناعية افتراضية</span><span>نافذة ثلاثية الأبعاد / المدينة الصناعية الافتراضية</span></div>
      <div className="city3d-hud city3d-hud-bottom"><span>اسحب لتدوير المدينة</span><b>•</b><span>عجلة الماوس للتقريب والإبعاد</span><b>•</b><span>اضغط على أي جهة لعرض ملفها</span></div>
      {loading && <div className="city3d-state"><span className="spinner"/><b>جاري تحميل الكيانات الصناعية...</b></div>}
      {error && <div className="city3d-state error"><b>تعذر تشغيل المدينة ثلاثية الأبعاد</b><span>{error}</span><button onClick={() => setResetKey((x) => x + 1)}>إعادة المحاولة</button></div>}
      {!loading && !error && !markers.length && <div className="city3d-state"><b>لا توجد كيانات متاحة</b></div>}
      {hoverName && <div className="city3d-hover-card">{hoverName}</div>}
      {selectedLabel && <div className="city3d-selected-chip">المنشأة المحددة: {selectedLabel}</div>}
      <div className="city3d-watermark">ECOLOOP / توأم صناعي رقمي · بيانات اصطناعية</div>
    </div>
    <div className="city3d-map-controls">
      <button onClick={() => { const v = viewer.current; if (!v) return; v.controls.target.set(0,0,0); v.camera.position.set(1650,1750,1950); v.controls.update(); }}>إعادة ضبط المشهد</button>
      <button onClick={() => { const v = viewer.current; if (!v) return; v.camera.position.multiplyScalar(0.78); v.controls.update(); }}>+ تقريب</button>
      <button onClick={() => { const v = viewer.current; if (!v) return; v.camera.position.multiplyScalar(1.28); v.controls.update(); }}>− إبعاد</button>
      <span>{visibleMarkers.length.toLocaleString("ar-EG")} كيان ظاهر</span>
    </div>
  </section>;
}
