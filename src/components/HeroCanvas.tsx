import { useEffect, useRef } from 'react';

interface HeroCanvasProps {
  isDark: boolean;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'blue' | 'purple' | 'cyan';
}

/**
 * Interactive neural constellation canvas + subtle orbital 3D projection ring.
 * Respects `prefers-reduced-motion`.
 */
export function HeroCanvas({ isDark }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const nodes: NodePoint[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.length = 0;
      const count = width < 640 ? 28 : width < 1024 ? 44 : 62;
      const hues: NodePoint['hue'][] = ['blue', 'purple', 'cyan'];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          radius: Math.random() * 1.6 + 1.1,
          hue: hues[i % hues.length],
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let tick = 0;

    const drawFrame = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle 3D orbital wireframe sphere projected on the right half on desktop
      const sphereCenterX = width >= 960 ? width * 0.77 : width * 0.5;
      const sphereCenterY = width >= 960 ? height * 0.5 : height * 0.32;
      const sphereRadius = Math.min(width, height) * (width >= 960 ? 0.24 : 0.22);

      const ringColor = isDark
        ? 'rgba(56, 189, 248, 0.08)'
        : 'rgba(37, 99, 235, 0.09)';
      const purpleRingColor = isDark
        ? 'rgba(139, 92, 246, 0.08)'
        : 'rgba(124, 58, 237, 0.08)';

      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.translate(sphereCenterX, sphereCenterY);
        ctx.rotate(tick * (r % 2 === 0 ? 0.45 : -0.35) + (r * Math.PI) / 3);
        ctx.scale(1, 0.38 + r * 0.14);
        ctx.beginPath();
        ctx.arc(0, 0, sphereRadius * (0.85 + r * 0.12), 0, Math.PI * 2);
        ctx.strokeStyle = r === 1 ? purpleRingColor : ringColor;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Neural mesh nodes & connections
      const maxDist = width < 640 ? 110 : 145;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              n.x -= (dx / dist) * 0.35;
              n.y -= (dy / dist) * 0.35;
            }
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.18 : 0.12);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
              : `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        if (n.hue === 'purple') {
          ctx.fillStyle = isDark
            ? 'rgba(167, 139, 250, 0.55)'
            : 'rgba(124, 58, 237, 0.4)';
        } else if (n.hue === 'cyan') {
          ctx.fillStyle = isDark
            ? 'rgba(56, 189, 248, 0.55)'
            : 'rgba(14, 165, 233, 0.4)';
        } else {
          ctx.fillStyle = isDark
            ? 'rgba(96, 165, 250, 0.55)'
            : 'rgba(37, 99, 235, 0.4)';
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
