"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AmbientWebGL({ theme }: { theme: "dark" | "light" }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLight = theme === "light";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.4, 12);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);

    // Ambient particle field (Saffron Orange & Petrol Blue from portrait)
    const count = 210;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const primary = new THREE.Color(isLight ? 0xe07600 : 0xff9500);
    const warm = new THREE.Color(isLight ? 0x175c78 : 0x257ea1);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 5;

      const c = i % 3 === 0 ? warm : primary;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({
      size: isLight ? 0.075 : 0.09,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.35 : 0.65,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Subtle bottom wireframe grid wave
    const waveGeo = new THREE.PlaneGeometry(38, 16, 40, 18);
    const waveMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0xe07600 : 0xff9500,
      wireframe: true,
      transparent: true,
      opacity: isLight ? 0.08 : 0.11,
    });
    const wave = new THREE.Mesh(waveGeo, waveMat);
    wave.rotation.x = -Math.PI / 2.35;
    wave.position.set(0, -4.6, -4);
    scene.add(wave);

    // Floating geometric wireframes
    const shapes = [
      { geo: new THREE.IcosahedronGeometry(0.9, 0), pos: [-7, 2.7, -5], color: primary.getHex() },
      { geo: new THREE.TorusGeometry(0.8, 0.14, 8, 24), pos: [7.2, -1.3, -6], color: warm.getHex() },
    ].map((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: true,
        transparent: true,
        opacity: isLight ? 0.14 : 0.18,
      });
      const mesh = new THREE.Mesh(cfg.geo, mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      scene.add(mesh);
      return { mesh, baseY: cfg.pos[1] };
    });

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 0.55;
      my = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        stars.rotation.y = t * 0.015;
        stars.rotation.x = my * 0.12;
        camera.position.x += (mx - camera.position.x) * 0.03;

        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const y = posAttr.getY(i);
          posAttr.setZ(i, Math.sin(x * 0.32 + t * 0.75) * 0.42 + Math.cos(y * 0.4 + t * 0.55) * 0.32);
        }
        posAttr.needsUpdate = true;

        shapes.forEach((s, i) => {
          s.mesh.rotation.x += 0.002;
          s.mesh.rotation.y += 0.0028;
          s.mesh.position.y = s.baseY + Math.sin(t * 0.65 + i * 2) * 0.35;
        });
      }
      renderer.render(scene, camera);
      if (!reducedMotion) rafId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      starMat.dispose();
      waveGeo.dispose();
      waveMat.dispose();
      shapes.forEach((s) => {
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
}
