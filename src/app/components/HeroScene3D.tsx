"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CORE_NODES = [
  { label: "Next.js & React.js", detail: "Responsive web apps with Tailwind CSS", lat: 25, lon: -45 },
  { label: "KICS, UET", detail: "Full Stack Intern (Current)", lat: -22, lon: 65 },
  { label: "Invisica Tech", detail: "Intern (Sep–Oct 2026): OCW & Lovable UI", lat: 40, lon: 120 },
  { label: "Tech Fest Winner", detail: "Winner, Coding Competition at Superior (2023)", lat: -30, lon: -120 },
  { label: "RouteMate & Pixmate", detail: "FYP Urdu Android app & Next.js/MongoDB platform", lat: 10, lon: 175 },
];

export default function HeroScene3D({ theme }: { theme: "dark" | "light" }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<(typeof CORE_NODES)[number] | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isLight = theme === "light";
    const mainColor = isLight ? 0xe07600 : 0xff9500;
    const warmColor = isLight ? 0x175c78 : 0x257ea1;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 390;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.z = 5.35;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer icosahedron wireframe globe
    const outerGeo = new THREE.IcosahedronGeometry(1.72, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: mainColor,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.42 : 0.36,
    });
    group.add(new THREE.Mesh(outerGeo, outerMat));

    // Inner glowing core dodecahedron
    const innerGeo = new THREE.DodecahedronGeometry(0.95, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: warmColor,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.45 : 0.4,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCore);

    // Translucent glow sphere
    const glowGeo = new THREE.SphereGeometry(1.08, 24, 24);
    const glowMat = new THREE.MeshBasicMaterial({
      color: mainColor,
      transparent: true,
      opacity: isLight ? 0.08 : 0.11,
    });
    group.add(new THREE.Mesh(glowGeo, glowMat));

    // Dual orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.16, 0.016, 8, 72);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: mainColor, transparent: true, opacity: 0.48 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.44, 0.013, 8, 72);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: warmColor, transparent: true, opacity: 0.38 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    group.add(ring2);

    // Clickable satellite nodes
    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const nodeMeshes: THREE.Mesh[] = [];

    CORE_NODES.forEach((node, idx) => {
      const phi = (90 - node.lat) * (Math.PI / 180);
      const theta = (node.lon + 180) * (Math.PI / 180);
      const r = 1.82;
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? warmColor : isLight ? 0x0f172a : 0xffffff,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      mesh.userData = { idx };
      group.add(mesh);
      nodeMeshes.push(mesh);
    });

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.004;
    let velY = 0.0012;
    let dragDist = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dragDist = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDist += Math.abs(dx) + Math.abs(dy);
      group.rotation.y += dx * 0.008;
      group.rotation.x += dy * 0.008;
      velX = dx * 0.002;
      velY = dy * 0.002;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      if (dragDist < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodeMeshes);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.idx as number;
          setSelectedNode(CORE_NODES[hitIdx]);
        }
      }
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 390;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const animate = () => {
      if (!dragging) {
        group.rotation.y += velX;
        group.rotation.x += velY * 0.3;
        velX = velX * 0.96 + 0.0038 * 0.04;
        velY *= 0.94;
      }
      innerCore.rotation.y -= 0.006;
      innerCore.rotation.x += 0.004;
      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMeshes.forEach((m) => (m.material as THREE.Material).dispose());
      renderer.dispose();
      if (dom.parentElement === container) container.removeChild(dom);
    };
  }, [theme]);

  return (
    <div className="hero-3d-shell">
      <div ref={mountRef} style={{ width: "100%", height: "350px" }} />

      {selectedNode && (
        <div className="hero-node-popover">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <strong style={{ color: "var(--accent)", fontSize: "0.84rem" }}>{selectedNode.label}</strong>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              aria-label="Close node details"
              style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "0.78rem" }}
            >
              ✕
            </button>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>{selectedNode.detail}</p>
        </div>
      )}

      <div className="hero-3d-footer">
        <span className="hero-3d-badge">
          <span className="live-dot" />
          3D Stack Core • Drag &amp; Click Nodes
        </span>
        <span className="font-mono-code" style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
          Next.js • AI Focus
        </span>
      </div>
    </div>
  );
}
