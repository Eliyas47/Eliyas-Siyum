import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

const LINK_DISTANCE_DESKTOP = 150;
const LINK_DISTANCE_MOBILE = 115;
const POINTER_RADIUS_DESKTOP = 160;
const POINTER_RADIUS_MOBILE = 120;
const MAX_RIPPLES = 5;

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

function getParticleCount(width) {
  if (width < 640) return 30;
  if (width < 1024) return 44;
  return 60;
}

function createParticle(width, height, index) {
  const speed = 0.25 + Math.random() * 0.28;
  const angle = Math.random() * Math.PI * 2;
  const vx0 = Math.cos(angle) * speed;
  const vy0 = Math.sin(angle) * speed;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: vx0,
    vy: vy0,
    vx0,
    vy0,
    radius: 1.8 + (index % 4) * 0.45,
    colorIndex: index % 5,
    isHub: index % 6 === 0,
    opacity: 0.56 + (index % 4) * 0.07,
  };
}

/**
 * Interactive multi-color editorial particle-network canvas scoped to the hero section.
 * Reacts smoothly to cursor movement and click/touch ripples while respecting
 * pointer-events, visibility, and prefers-reduced-motion.
 */
const HeroParticleNetwork = ({ containerRef }) => {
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
    let height = container.clientHeight || 520;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let particles = [];
    const ripples = [];
    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      isTouch: false,
    };

    let rafId = null;
    let lastTime = performance.now();
    let isInView = true;
    let isTabVisible = !document.hidden;

    const initParticles = () => {
      const targetCount = getParticleCount(width);
      particles = Array.from({ length: targetCount }, (_, i) =>
        createParticle(width, height, i)
      );
    };

    const resizeCanvas = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (!nextWidth || !nextHeight) return;

      const prevWidth = width || nextWidth;
      const prevHeight = height || nextHeight;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        initParticles();
      } else {
        const targetCount = getParticleCount(width);
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        particles.forEach((p) => {
          p.x *= scaleX;
          p.y *= scaleY;
        });

        while (particles.length < targetCount) {
          particles.push(createParticle(width, height, particles.length));
        }
        if (particles.length > targetCount) {
          particles.length = targetCount;
        }
      }

      if (reduceMotion) {
        drawFrame(0);
      }
    };

    const getPalette = () => {
      if (isDarkRef.current) {
        return {
          colors: DARK_COLORS,
          accentRgb: DARK_COLORS[1],
          lineAlpha: 0.3,
          pointerLineAlpha: 0.48,
          rippleAlpha: 0.62,
        };
      }
      return {
        colors: LIGHT_COLORS,
        accentRgb: LIGHT_COLORS[1],
        lineAlpha: 0.28,
        pointerLineAlpha: 0.45,
        rippleAlpha: 0.58,
      };
    };

    const drawFrame = (dtNorm) => {
      ctx.clearRect(0, 0, width, height);

      const palette = getPalette();
      const isCompact = width < 640;
      const linkDist = isCompact ? LINK_DISTANCE_MOBILE : LINK_DISTANCE_DESKTOP;
      const linkDistSq = linkDist * linkDist;
      const pointerDist = isCompact
        ? POINTER_RADIUS_MOBILE
        : POINTER_RADIUS_DESKTOP;
      const pointerDistSq = pointerDist * pointerDist;

      // Update ripples & apply smooth radial wavefront impulse to nearby particles
      if (!reduceMotion) {
        for (let r = ripples.length - 1; r >= 0; r--) {
          const ripple = ripples[r];
          ripple.radius += 4.1 * dtNorm;
          const progress = ripple.radius / ripple.maxRadius;
          ripple.alpha = (1 - progress) * palette.rippleAlpha;

          if (progress >= 1) {
            ripples.splice(r, 1);
            continue;
          }

          const bandWidth = 30;
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const dx = p.x - ripple.x;
            const dy = p.y - ripple.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - ripple.radius) < bandWidth) {
              const waveStrength =
                (1 - Math.abs(dist - ripple.radius) / bandWidth) *
                (1 - progress) *
                0.36 *
                dtNorm;
              p.vx += (dx / dist) * waveStrength;
              p.vy += (dy / dist) * waveStrength;
            }
          }
        }

        // Update particles
        const damping = 1 - Math.pow(0.96, dtNorm);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Organic cursor reaction (gentle repulsion + subtle swirl)
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < pointerDistSq) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / pointerDist;
              const nx = dx / dist;
              const ny = dy / dist;
              const push = falloff * 0.18 * dtNorm;
              p.vx += (nx + ny * 0.28) * push;
              p.vy += (ny - nx * 0.28) * push;
            }
          }

          // Gradually return toward natural drift velocity
          p.vx += (p.vx0 - p.vx) * damping;
          p.vy += (p.vy0 - p.vy) * damping;

          // Clamp max velocity so interactions remain fluid
          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq > 11) {
            const s = 3.3 / Math.sqrt(speedSq);
            p.vx *= s;
            p.vy *= s;
          }

          p.x += p.vx * dtNorm;
          p.y += p.vy * dtNorm;

          const pad = 18;
          if (p.x < -pad) p.x = width + pad;
          else if (p.x > width + pad) p.x = -pad;

          if (p.y < -pad) p.y = height + pad;
          else if (p.y > height + pad) p.y = -pad;
        }
      }

      // Draw colorful hairline connections between nearby particles
      ctx.lineWidth = 1.05;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const rgbA = palette.colors[a.colorIndex];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / linkDist;
            const alpha = ratio * palette.lineAlpha;
            const rgb = a.colorIndex === b.colorIndex ? rgbA : palette.colors[b.colorIndex];
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw interactive pointer-to-particle links when hovering
      if (!reduceMotion && pointer.active && !pointer.isTouch) {
        ctx.lineWidth = 1.15;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / pointerDist;
            const rgb = palette.colors[p.colorIndex];
            ctx.strokeStyle = `rgba(${rgb}, ${ratio * palette.pointerLineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Draw expanding click/tap ripples (double-ring editorial pulse)
      for (let r = 0; r < ripples.length; r++) {
        const ripple = ripples[r];
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(${ripple.colorRgb}, ${ripple.alpha})`;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (ripple.radius > 14) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(${palette.accentRgb}, ${ripple.alpha * 0.55})`;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw colorful particles (+ subtle outer ring on hub nodes)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rgb = palette.colors[p.colorIndex];
        ctx.fillStyle = `rgba(${rgb}, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.isHub) {
          ctx.lineWidth = 0.9;
          ctx.strokeStyle = `rgba(${rgb}, ${p.opacity * 0.45})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 2.4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const tick = (now) => {
      if (reduceMotion || !isInView || !isTabVisible) {
        rafId = null;
        return;
      }

      const elapsedMs = Math.min(now - lastTime, 48);
      lastTime = now;
      const dtNorm = elapsedMs / 16.6667;

      drawFrame(dtNorm);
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

    const triggerRipple = (x, y) => {
      if (reduceMotion) return;
      const palette = getPalette();
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }
      const rippleColor =
        palette.colors[1 + (ripples.length % (palette.colors.length - 1))];

      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: width < 640 ? 135 : 185,
        alpha: palette.rippleAlpha,
        colorRgb: rippleColor,
      });

      // Smooth dispersion impulse around click/tap center
      const burstRadius = width < 640 ? 110 : 150;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < burstRadius) {
          const force = (1 - dist / burstRadius) * 1.65;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    const handlePointerMove = (e) => {
      if (reduceMotion) return;
      const pos = toLocalCoords(e.clientX, e.clientY);
      if (pos.inside) {
        pointer.x = pos.x;
        pointer.y = pos.y;
        pointer.active = true;
        pointer.isTouch = e.pointerType === "touch";
      } else {
        pointer.active = false;
      }
    };

    const handlePointerDown = (e) => {
      if (reduceMotion) return;
      const pos = toLocalCoords(e.clientX, e.clientY);
      if (!pos.inside) return;

      pointer.x = pos.x;
      pointer.y = pos.y;
      pointer.active = true;
      pointer.isTouch = e.pointerType === "touch";
      triggerRipple(pos.x, pos.y);
    };

    const handlePointerUp = (e) => {
      if (e.pointerType === "touch") {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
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
        ripples.length = 0;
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
      { threshold: 0.02 }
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
  }, [containerRef]);

  // Redraw immediately on theme switch when reduced motion is active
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

export default HeroParticleNetwork;
