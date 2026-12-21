"use client";

import { useEffect, useRef } from "react";

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let scale = 1;
    let pinchStart = 0;
    const pointers = new Map<number, { x: number; y: number }>();
    const pointer = { x: -1000, y: -1000, active: false, pulse: 0 };
    let points: { x: number; y: number; ox: number; oy: number; phase: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.max(9, Math.ceil(width / 78));
      const rows = Math.max(8, Math.ceil(height / 76));
      points = [];
      for (let y = 0; y <= rows; y++) {
        for (let x = 0; x <= cols; x++) {
          const px = (x / cols) * width;
          const py = (y / rows) * height;
          points.push({ x: px, y: py, ox: px, oy: py, phase: Math.random() * Math.PI * 2 });
        }
      }
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      const landing = canvas.closest(".landing") as HTMLElement | null;
      if (landing) {
        const nx = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        const ny = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
        landing.style.setProperty("--glow-x", ((nx) * -16).toFixed(2) + "px");
        landing.style.setProperty("--glow-y", ((nx) * -12).toFixed(2) + "px");
        landing.style.setProperty("--orbit-a-x", ((nx) * 13).toFixed(2) + "px");
        landing.style.setProperty("--orbit-a-y", ((nx) * 11).toFixed(2) + "px");
        landing.style.setProperty("--orbit-b-x", ((nx) * -18).toFixed(2) + "px");
        landing.style.setProperty("--orbit-b-y", ((nx) * -14).toFixed(2) + "px");
        landing.style.setProperty("--preview-x", ((nx) * -5).toFixed(2) + "px");
        landing.style.setProperty("--preview-y", ((nx) * -7).toFixed(2) + "px");
        landing.style.setProperty("--preview-ry", ((nx) * 3).toFixed(2) + "deg");
        landing.style.setProperty("--preview-rx", ((nx) * -2.5).toFixed(2) + "deg");
        landing.style.setProperty("--float-a-x", ((nx) * 19).toFixed(2) + "px");
        landing.style.setProperty("--float-a-y", ((nx) * 15).toFixed(2) + "px");
        landing.style.setProperty("--float-b-x", ((nx) * -15).toFixed(2) + "px");
        landing.style.setProperty("--float-b-y", ((nx) * -12).toFixed(2) + "px");
        landing.style.setProperty("--hero-x", ((nx) * -3).toFixed(2) + "px");
        landing.style.setProperty("--hero-y", ((nx) * -2).toFixed(2) + "px");
        landing.style.setProperty("--preview-rx-value", (ny * -2.5).toFixed(2) + "deg");
      }
      if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchStart) scale = Math.max(0.72, Math.min(1.55, scale + (distance - pinchStart) * 0.0014));
        pinchStart = distance;
      }
    };
    const down = (event: PointerEvent) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      pointer.pulse = 1;
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
      }
    };
    const up = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchStart = 0;
      if (pointers.size === 0) pointer.active = false;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const radius = 150 * scale;
      for (const point of points) {
        const dx = pointer.x - point.ox;
        const dy = pointer.y - point.oy;
        const distance = Math.hypot(dx, dy);
        const influence = pointer.active ? Math.max(0, 1 - distance / radius) : 0;
        const wave = Math.sin(Date.now() * 0.00035 + point.phase) * 2;
        const tx = point.ox + (influence ? dx * influence * 0.13 : 0);
        const ty = point.oy + (influence ? dy * influence * 0.13 : 0) + wave;
        point.x += (tx - point.x) * 0.075;
        point.y += (ty - point.y) * 0.075;
      }

      const maxDistance = 112 * scale;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance < maxDistance) {
            const proximity = 1 - distance / maxDistance;
            const nearPointer = pointer.active && Math.hypot(pointer.x - (a.x + b.x) / 2, pointer.y - (a.y + b.y) / 2) < radius;
            context.strokeStyle = nearPointer
              ? `rgba(210,239,255,${0.10 + proximity * 0.28})`
              : `rgba(190,220,255,${0.055 + proximity * 0.13})`;
            context.lineWidth = nearPointer ? 1.1 : 0.7;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }

      for (const point of points) {
        const distance = Math.hypot(pointer.x - point.x, pointer.y - point.y);
        const active = pointer.active && distance < radius;
        context.fillStyle = active ? "rgba(231,247,255,.85)" : "rgba(196,222,255,.36)";
        context.beginPath();
        context.arc(point.x, point.y, active ? 1.8 : 1.15, 0, Math.PI * 2);
        context.fill();
      }

      if (pointer.pulse > 0.015) {
        context.beginPath();
        context.arc(pointer.x, pointer.y, (1 - pointer.pulse) * 55 + 8, 0, Math.PI * 2);
        context.strokeStyle = `rgba(210,239,255,${pointer.pulse * 0.45})`;
        context.lineWidth = 1;
        context.stroke();
        pointer.pulse *= 0.91;
      }
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    frame = window.requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="mesh-background" aria-hidden="true" />;
}
