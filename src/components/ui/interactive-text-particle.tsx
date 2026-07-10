import { useEffect, useRef } from 'react';

export interface ParticleTextEffectProps {
  text: string;
  /** Hex colors (with or without leading #). Particles pick from these. */
  colors?: string[];
  fontFamily?: string;
  fillRatio?: number;
  particleSize?: number;
  particleDensity?: number;
  className?: string;
}

const normalizeColor = (c: string) => (c.startsWith('#') ? c : `#${c}`);

class Particle {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  friction = 0.86 + Math.random() * 0.04;
  ease = 0.1 + Math.random() * 0.06;

  constructor(
    public originX: number,
    public originY: number,
    public size: number,
    public color: string
  ) {
    // Start scattered so the text "assembles" on first paint.
    this.x = originX + (Math.random() - 0.5) * 400;
    this.y = originY + (Math.random() - 0.5) * 400;
  }

  update(mouseX: number, mouseY: number, radius: number) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const dist = Math.hypot(dx, dy) || 0.001;

    // Repel from the cursor with a burst.
    if (dist < radius && mouseX !== -9999) {
      const force = (radius - dist) / radius;
      const angle = Math.atan2(dy, dx);
      this.vx -= Math.cos(angle) * force * 6;
      this.vy -= Math.sin(angle) * force * 6;
    }

    // Spring back home.
    this.vx += (this.originX - this.x) * this.ease;
    this.vy += (this.originY - this.y) * this.ease;
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Circular particles; radius = size, so the diameter is ~2x the old square
    // side — i.e. 100% larger.
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function splitIntoLines(text: string, lines: number): string[] {
  const words = text.split(' ');
  if (lines <= 1 || words.length <= 1) return [text];
  const target = text.length / lines;
  const result: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && candidate.length > target && result.length < lines - 1) {
      result.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) result.push(current);
  return result;
}

/**
 * Interactive particle text: glyphs are built from particles that assemble into
 * the text and scatter away from the cursor, then spring back. Font size + line
 * count are chosen to fill the container width.
 */
export function ParticleTextEffect({
  text,
  colors = ['111111'],
  fontFamily = '"DM Sans", sans-serif',
  fillRatio = 0.96,
  particleSize = 2,
  particleDensity = 5,
  className = '',
}: ParticleTextEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !container || !ctx) return;

    const palette = colors.map(normalizeColor);
    let raf = 0;
    let cancelled = false;
    let particles: Particle[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let w = 0;
    let h = 0;

    const init = () => {
      w = container.clientWidth;
      h = container.clientHeight;
      if (!w || !h) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const lineHeightFactor = 1.08;
      let best = { font: 0, lines: [text] };
      for (let n = 1; n <= 4; n += 1) {
        const lines = splitIntoLines(text, n);
        ctx.font = `bold 100px ${fontFamily}`;
        const maxWidth =
          Math.max(...lines.map((l) => ctx.measureText(l).width)) || 1;
        const fontByWidth = (w * fillRatio * 100) / maxWidth;
        const fontByHeight = (h * 0.92) / (lines.length * lineHeightFactor);
        const font = Math.min(fontByWidth, fontByHeight);
        if (font > best.font) best = { font, lines };
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#000';
      ctx.font = `bold ${best.font}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lh = best.font * lineHeightFactor;
      const startY = h / 2 - (best.lines.length * lh) / 2 + lh / 2;
      best.lines.forEach((line, i) => ctx.fillText(line, w / 2, startY + i * lh));

      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const step = Math.max(1, Math.floor(particleDensity * dpr));
      particles = [];
      for (let y = 0; y < pixels.height; y += step) {
        for (let x = 0; x < pixels.width; x += step) {
          if ((pixels.data[(y * pixels.width + x) * 4 + 3] || 0) > 128) {
            const color = palette[(Math.random() * palette.length) | 0];
            particles.push(
              new Particle(x / dpr, y / dpr, particleSize, color)
            );
          }
        }
      }
      ctx.clearRect(0, 0, w, h);
    };

    const animate = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, w, h);
      const radius = Math.min(140, Math.max(90, w * 0.1));
      for (const p of particles) {
        p.update(mouseX, mouseY, radius);
        p.draw(ctx);
      }
      raf = requestAnimationFrame(animate);
    };

    const start = () => {
      if (cancelled) return;
      init();
      animate();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(start);
    } else {
      setTimeout(start, 100);
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };
    const resizeObserver = new ResizeObserver(() => init());
    resizeObserver.observe(container);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [text, colors, fontFamily, fillRatio, particleSize, particleDensity]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full touch-none ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
