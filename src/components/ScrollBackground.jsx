import { useLayoutEffect, useRef } from "react";
import "./scroll-background.css";

const radius = 215;
const peakHeight = 62;

function drawGrid(ctx, width, height, scroll, pointer) {
  ctx.clearRect(0, 0, width, height);
  const spacing = width <= 640 ? 38 : 56;
  const tilt = (scroll - 0.5) * 0.16;
  const depth = 0.58 + scroll * 0.16;
  const center = width / 2;

  // Raise the surface and spread the projected lines slightly across the crest.
  function line(x, y, endX, endY) {
    ctx.moveTo(x, y);
    const length = Math.hypot(endX - x, endY - y);
    const distance = Math.abs((pointer.x - x) * (endY - y) - (pointer.y - y) * (endX - x)) / length;
    if (pointer.strength && distance < radius) {
      const steps = Math.ceil(length / 8);
      for (let i = 1; i < steps; i++) {
        const px = x + (endX - x) * i / steps;
        const py = y + (endY - y) * i / steps;
        const dx = pointer.x - px;
        const dy = pointer.y - py;
        const distanceSquared = dx * dx + dy * dy;
        const falloff = Math.max(0, 1 - distanceSquared / (radius * radius));
        const elevation = pointer.strength * falloff ** 3;
        ctx.lineTo(px - dx * 0.24 * elevation, py - peakHeight * elevation);
      }
    }
    ctx.lineTo(endX, endY);
  }

  ctx.beginPath();
  const topScale = 1 - depth / 2;
  const count = Math.ceil(center / (spacing * topScale)) + 2;
  for (let i = -count; i <= count; i++) {
    const offset = i * spacing;
    const bottom = height + peakHeight;
    const bottomScale = topScale + depth * bottom / height;
    line(center + offset * topScale, 0, center + offset * bottomScale, bottom);
  }

  // Project rows closer together toward the horizon and slide them with scroll.
  const margin = Math.abs(tilt) * center + spacing;
  const rowSpacing = spacing * 0.8;
  const shift = (scroll * height * 0.45) % rowSpacing;
  const first = Math.floor(-margin / (topScale * rowSpacing));
  for (let i = first; ; i++) {
    const row = i * rowSpacing - shift;
    const y = height * topScale * Math.expm1(depth * row / height) / depth;
    if (y > height + margin + peakHeight) break;
    const span = center + 24;
    line(center - span, y - tilt * span, center + span, y + tilt * span);
  }

  ctx.strokeStyle = "#2563eb32";
  ctx.stroke();
  if (pointer.strength) {
    const crest = pointer.y - peakHeight * pointer.strength;
    const accent = ctx.createRadialGradient(pointer.x, crest, 0, pointer.x, pointer.y, radius);
    accent.addColorStop(0, `rgba(37, 99, 235, ${0.65 * pointer.strength})`);
    accent.addColorStop(1, "transparent");
    ctx.strokeStyle = accent;
    ctx.stroke();
  }
}

export default function ScrollBackground() {
  const grid = useRef(null);

  useLayoutEffect(() => {
    const canvas = grid.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, strength: 0 };
    let target = null;
    let frame;
    let lastTime = 0;

    function update(time) {
      frame = null;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const scale = Math.min(window.devicePixelRatio, 2);
      const pixelWidth = Math.round(width * scale);
      const pixelHeight = Math.round(height * scale);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
      }

      const range = document.documentElement.scrollHeight - height;
      const scroll = motion.matches || range <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / range));
      canvas.parentElement.style.setProperty("--scroll", scroll);

      const elapsed = Math.min(32, time - lastTime);
      lastTime = time;
      const ease = 1 - Math.exp(-elapsed / 55);
      if (target) {
        pointer.x += (target.x - pointer.x) * ease;
        pointer.y += (target.y - pointer.y) * ease;
        pointer.strength += (1 - pointer.strength) * ease;
        if (Math.hypot(target.x - pointer.x, target.y - pointer.y) > 0.1 || pointer.strength < 0.999) {
          scheduleUpdate();
        }
      } else {
        pointer.strength *= Math.exp(-elapsed / 85);
        if (pointer.strength < 0.002) pointer.strength = 0;
        else scheduleUpdate();
      }
      drawGrid(ctx, width, height, scroll, pointer);
    }

    function scheduleUpdate() {
      if (frame == null) frame = requestAnimationFrame(update);
    }

    function followPointer(event) {
      if (event.pointerType !== "mouse" || motion.matches) return;
      target = { x: event.clientX, y: event.clientY };
      if (!pointer.strength) Object.assign(pointer, target);
      scheduleUpdate();
    }

    function resetPointer() {
      target = null;
      if (motion.matches) pointer.strength = 0;
      scheduleUpdate();
    }

    update(performance.now());
    window.addEventListener("pointermove", followPointer);
    document.documentElement.addEventListener("pointerleave", resetPointer);
    window.addEventListener("blur", resetPointer);
    window.addEventListener("resize", resetPointer);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    motion.addEventListener("change", resetPointer);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
      window.removeEventListener("resize", resetPointer);
      window.removeEventListener("scroll", scheduleUpdate);
      motion.removeEventListener("change", resetPointer);
    };
  }, []);

  return (
    <div className="scroll-background" aria-hidden="true">
      <div className="ambient-light" />
      <canvas ref={grid} className="depth-grid" />
    </div>
  );
}
