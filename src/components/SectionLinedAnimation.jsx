import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

const LIGHT_COLORS = [
  "22, 58, 95",   // Deep Blue
  "194, 65, 12",  // Burnt Orange
  "37, 99, 235",  // Cobalt Blue
  "13, 148, 136", // Teal
  "217, 119, 6",  // Warm Amber
];

const DARK_COLORS = [
  "247, 243, 232", // Warm Ivory
  "249, 115, 22",  // Burnt Orange
  "96, 165, 250",  // Sky Blue
  "45, 212, 191",  // Teal
  "251, 191, 36",  // Warm Gold
];

const MAX_WAVES = 4;

/**
 * Interactive flowing-lines canvas for non-hero portfolio sections.
 * Draws smoothly moving, cursor-reactive curved contour lines with click/tap
 * wave ripples. Pauses automatically when off-screen or tab is hidden and
 * respects prefers-reduced-motion.
 */
const SectionLinedAnimation = ({ containerRef, seed = 0 }) => {
  const canvasRef = useRef(null);
  const redrawRef = useRef(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let rafId = null;
    let lastTime = performance.now();
    let elapsed = seed * 1.7;
    let isInView = false;
    let isTabVisible = !document.hidden;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetStrength: 0,
      strength: 0,
    };

    const clickWaves = [];

    const getLineConfigs = () => {
      const count = width < 640 ? 7 : 10;
      return Array.from({ length: count }, (_, i) => {
        const t = (i + 1) / (count + 1);
        return {
          baseYRatio: t,
          amplitude: (width < 640 ? 14 : 22) + (i % 3) * 8,
          frequency: 0.0042 + (i % 4) * 0.0011,
          speed: (0.42 + (i % 3) * 0.16) * (i % 2 === 0 ? 1 : -0.85),
          phase: seed * 1.3 + i * 0.85,
          colorIndex: (i + seed) % 5,
          lineWidth: i % 3 === 0 ? 1.5 : 1.05,
          opacity: i % 3 === 0 ? 0.34 : 0.22,
          markerOffset: ((i * 0.19 + seed * 0.13) % 1),
          markerSpeed: 0.045 + (i % 3) * 0.015,
        };
      });
    };

    let lineConfigs = getLineConfigs();

    const resizeCanvas = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (!nextWidth || !nextHeight) return;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      lineConfigs = getLineConfigs();
      if (reduceMotion) {
        drawFrame(0);
      }
    };

    const evalLineY = (cfg, x, t) => {
      const baseY = cfg.baseYRatio * height;
      const primary =
        Math.sin(x * cfg.frequency + t * cfg.speed + cfg.phase) * cfg.amplitude;
      const harmonic =
        Math.cos(x * cfg.frequency * 1.9 - t * cfg.speed * 0.65 + cfg.phase) *
        (cfg.amplitude * 0.32);

      let offset = primary + harmonic;

      // Smooth cursor deflection near pointer
      if (pointer.strength > 0.01) {
        const dx = x - pointer.x;
        const dy = baseY - pointer.y;
        const distSq = dx * dx + dy * dy;
        const radius = width < 640 ? 150 : 210;
        if (distSq < radius * radius) {
          const influence = Math.exp(-distSq / (radius * radius * 0.45));
          const dir = dy >= 0 ? 1 : -1;
          offset +=
            dir *
            influence *
            pointer.strength *
            (width < 640 ? 22 : 32) *
            Math.cos(dx * 0.012);
        }
      }

      // Smooth click/tap wave ripples traveling along lines
      for (let w = 0; w < clickWaves.length; w++) {
        const wave = clickWaves[w];
        const dx = x - wave.x;
        const dy = baseY - wave.y;
        const dist = Math.hypot(dx, dy);
        const band = 56;
        const diff = dist - wave.radius;
        if (Math.abs(diff) < band) {
          const env = Math.cos((diff / band) * (Math.PI / 2));
          const decay = 1 - wave.radius / wave.maxRadius;
          offset += env * env * decay * 28 * Math.sin(diff * 0.09);
        }
      }

      return baseY + offset;
    };

    const drawFrame = (dtSec) => {
      ctx.clearRect(0, 0, width, height);

      if (!reduceMotion) {
        elapsed += dtSec;
        pointer.strength +=
          (pointer.targetStrength - pointer.strength) * Math.min(1, dtSec * 6);

        for (let w = clickWaves.length - 1; w >= 0; w--) {
          const wave = clickWaves[w];
          wave.radius += 260 * dtSec;
          if (wave.radius >= wave.maxRadius) {
            clickWaves.splice(w, 1);
          }
        }
      }

      const colors = isDarkRef.current ? DARK_COLORS : LIGHT_COLORS;
      const step = width < 640 ? 18 : 22;

      for (let i = 0; i < lineConfigs.length; i++) {
        const cfg = lineConfigs[i];
        const rgb = colors[cfg.colorIndex];

        ctx.lineWidth = cfg.lineWidth;
        ctx.strokeStyle = `rgba(${rgb}, ${cfg.opacity})`;
        ctx.beginPath();

        for (let x = -step; x <= width + step; x += step) {
          const y = evalLineY(cfg, x, elapsed);
          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Subtle moving highlight dash/tick riding along each line
        if (!reduceMotion) {
          const progress =
            (cfg.markerOffset + elapsed * cfg.markerSpeed * (i % 2 === 0 ? 1 : -1) + 10) %
            1;
          const mx = progress * width;
          const my = evalLineY(cfg, mx, elapsed);
          const myNext = evalLineY(cfg, mx + 14, elapsed);

          ctx.lineWidth = cfg.lineWidth + 0.8;
          ctx.strokeStyle = `rgba(${rgb}, ${Math.min(0.65, cfg.opacity * 2.1)})`;
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(mx + 14, myNext);
          ctx.stroke();
        }
      }
    };

    const tick = (now) => {
      if (reduceMotion || !isInView || !isTabVisible) {
        rafId = null;
        return;
      }

      const dtSec = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dtSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId && isInView && isTabVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const toLocalCoords = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        inside:
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom,
      };
    };

    const handlePointerMove = (e) => {
      if (reduceMotion) return;
      const pos = toLocalCoords(e.clientX, e.clientY);
      if (pos.inside) {
        pointer.x = pos.x;
        pointer.y = pos.y;
        pointer.targetStrength = 1;
      } else {
        pointer.targetStrength = 0;
      }
    };

    const handlePointerDown = (e) => {
      if (reduceMotion) return;
      const pos = toLocalCoords(e.clientX, e.clientY);
      if (!pos.inside) return;

      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.targetStrength = 1;

      if (clickWaves.length >= MAX_WAVES) {
        clickWaves.shift();
      }
      clickWaves.push({
        x: pos.x,
        y: pos.y,
        radius: 0,
        maxRadius: Math.max(220, Math.min(420, width * 0.45)),
      });
    };

    const handlePointerLeave = () => {
      pointer.targetStrength = 0;
    };

    const handlePointerUp = (e) => {
      if (e.pointerType === "touch") {
        pointer.targetStrength = 0;
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleMotionChange = (e) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stopLoop();
        clickWaves.length = 0;
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    redrawRef.current = () => {
      if (reduceMotion) {
        drawFrame(0);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    resizeCanvas();
    intersectionObserver.observe(container);
    resizeObserver.observe(container);

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, { passive: true });
    container.addEventListener("pointerup", handlePointerUp, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    container.addEventListener("pointercancel", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    startLoop();

    return () => {
      stopLoop();
      redrawRef.current = null;
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("pointercancel", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [containerRef, seed]);

  useEffect(() => {
    redrawRef.current?.();
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
};

export default SectionLinedAnimation;
