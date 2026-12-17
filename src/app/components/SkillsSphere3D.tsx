"use client";

import { useEffect, useRef, useState } from "react";

interface SpherePoint {
  label: string;
  x: number;
  y: number;
  z: number;
}

export default function SkillsSphere3D({
  skills,
  theme,
}: {
  skills: string[];
  theme: "dark" | "light";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLight = theme === "light";
    const mainHex = isLight ? "#e07600" : "#ff9500";
    const warmHex = isLight ? "#175c78" : "#38bdf8";
    const textHex = isLight ? "#0d1b28" : "#f8fafc";

    const points: SpherePoint[] = skills.map((label, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / skills.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 138;
      return {
        label,
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
      };
    });

    let rotX = 0.22;
    let rotY = 0;
    let velX = 0.002;
    let velY = 0.0055;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragMoved = 0;
    let hitTargets: { label: string; sx: number; sy: number }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dragMoved = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      velY = dx * 0.0045;
      velX = dy * 0.0045;
      rotY += velY;
      rotX += velX;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      if (dragMoved < 6) {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const found = hitTargets.find((t) => Math.hypot(t.sx - px, t.sy - py) < 34);
        if (found) setActiveSkill(found.label);
      }
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let rafId = 0;
    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (!dragging) {
        rotY += velY;
        rotX += velX * 0.35;
        velY = velY * 0.96 + 0.0045 * 0.04;
        velX *= 0.95;
      }

      const cx = w / 2;
      const cy = h / 2;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      ctx.strokeStyle = isLight ? "rgba(224,118,0,0.16)" : "rgba(255,149,0,0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 148, 0, Math.PI * 2);
      ctx.stroke();

      const projected = points.map((pt, idx) => {
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;
        const p = 360 / (360 - z2);
        return {
          label: pt.label,
          sx: cx + x1 * p,
          sy: cy + y2 * p,
          z: z2,
          scale: p,
          warm: idx % 3 === 0,
        };
      });

      projected.sort((a, b) => a.z - b.z);
      hitTargets = projected;

      ctx.strokeStyle = isLight ? "rgba(224,118,0,0.14)" : "rgba(255,149,0,0.14)";
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length - 1; i++) {
        const a = projected[i];
        const b = projected[i + 1];
        if (Math.hypot(a.sx - b.sx, a.sy - b.sy) < 135) {
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      projected.forEach((p) => {
        ctx.globalAlpha = Math.max(0.32, Math.min(1, (p.z + 160) / 300));
        ctx.fillStyle = p.warm ? warmHex : mainHex;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy - 13, 3.6 * p.scale, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `600 ${Math.round(12 * p.scale)}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = p.label === activeSkill ? warmHex : textHex;
        ctx.fillText(p.label, p.sx, p.sy + 4);
      });

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [skills, theme, activeSkill]);

  return (
    <div className="skills-3d-shell">
      <canvas ref={canvasRef} style={{ display: "block", cursor: "grab" }} />
      {activeSkill && (
        <div className="skills-3d-selected">
          Focused Skill: <strong>{activeSkill}</strong>
        </div>
      )}
      <div className="hero-3d-badge" style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)" }}>
        <span className="live-dot" />
        3D Tech Sphere • Spin &amp; Click Skill
      </div>
    </div>
  );
}
