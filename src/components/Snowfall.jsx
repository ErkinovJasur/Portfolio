import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/themeStore';

function drawSnowflake(ctx, radius, color, alpha) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineWidth = Math.max(0.8, radius * 0.14);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);

    // Upper side branches
    const b1 = -radius * 0.62;
    const b1Len = radius * 0.34;
    ctx.moveTo(0, b1);
    ctx.lineTo(-b1Len * 0.72, b1 - b1Len * 0.68);
    ctx.moveTo(0, b1);
    ctx.lineTo(b1Len * 0.72, b1 - b1Len * 0.68);

    // Lower side branches for larger flakes
    if (radius > 4.2) {
      const b2 = -radius * 0.34;
      const b2Len = radius * 0.24;
      ctx.moveTo(0, b2);
      ctx.lineTo(-b2Len * 0.72, b2 - b2Len * 0.68);
      ctx.moveTo(0, b2);
      ctx.lineTo(b2Len * 0.72, b2 - b2Len * 0.68);
    }

    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }

  ctx.restore();
}

export default function Snowfall() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let flakes = [];
    let last = 0;

    const createFlake = (randomY = false) => {
      const isDetailed = Math.random() > 0.35;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -15 - Math.random() * 50,
        r: isDetailed ? Math.random() * 4.2 + 3.2 : Math.random() * 1.8 + 0.9,
        isDetailed,
        speedY: Math.random() * 1.8 + 1.5,
        swayAmp: Math.random() * 0.9 + 0.3,
        swayFreq: Math.random() * 0.0022 + 0.0009,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        alpha: Math.random() * 0.45 + 0.4,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.max(40, Math.floor((width * height) / 14000)));
      flakes = Array.from({ length: count }, () => createFlake(true));
    };

    const draw = (t) => {
      raf = window.requestAnimationFrame(draw);
      const dt = Math.min(32, t - last || 16);
      last = t;
      const step = dt * 0.06;

      ctx.clearRect(0, 0, width, height);

      const color = isDark ? '#F0F7FF' : '#6E91C8';
      const alphaScale = isDark ? 1 : 0.72;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * step;
        f.x += Math.sin(t * f.swayFreq + f.phase) * f.swayAmp * step;
        f.angle += f.spin * step;

        if (f.y > height + 16) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 16) f.x = -16;
        if (f.x < -16) f.x = width + 16;

        if (f.isDetailed) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          drawSnowflake(ctx, f.r, color, f.alpha * alphaScale);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.fillStyle = color;
          ctx.globalAlpha = f.alpha * alphaScale * 0.75;
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    };

    resize();
    raf = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
