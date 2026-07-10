import { useEffect, useRef } from 'react';

interface ParticleTextProps {
  text: string;
  color?: string;
  fontFamily?: string;
  /** Fraction of the container width the text should span. */
  fillRatio?: number;
  particleSize?: number;
  particleDensity?: number;
  dispersionStrength?: number;
  returnSpeed?: number;
  className?: string;
}

class Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx = (Math.random() - 0.5) * 5;
  vy = (Math.random() - 0.5) * 5;

  constructor(
    x: number,
    y: number,
    private size: number,
    private color: string,
    private dispersion: number,
    private returnSpd: number
  ) {
    this.originX = x;
    this.originY = y;
    this.x = x + (Math.random() - 0.5) * 10;
    this.y = y + (Math.random() - 0.5) * 10;
  }

  update(mouseX: number, mouseY: number) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const distance = Math.hypot(dx, dy);
    const radius = 120;

    if (distance < radius && mouseX !== -1000) {
      const force = (radius - distance) / radius;
      this.vx -= (dx / distance) * force * this.dispersion;
      this.vy -= (dy / distance) * force * this.dispersion;
    }

    this.vx += (this.originX - this.x) * this.returnSpd;
    this.vy += (this.originY - this.y) * this.returnSpd;
    this.vx *= 0.85;
    this.vy *= 0.85;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Split text into `lines` roughly balanced groups of whole words.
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
 * Renders text as cursor-reactive particles on a canvas. The font size and line
 * count are chosen to fill the container width with the largest possible glyphs.
 */
export function ParticleText({
  text,
  color = '#1F1F1F',
  fontFamily = '"DM Sans", sans-serif',
  fillRatio = 0.96,
  particleSize = 2,
  particleDensity = 6,
  dispersionStrength = 16,
  returnSpeed = 0.08,
  className = '',
}: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!canvas || !container || !ctx) return;

    let raf = 0;
    let cancelled = false;
    let particles: Particle[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let w = 0;
    let h = 0;

    const init = () => {
      w = container.clientWidth;
      h = container.clientHeight;
      if (w === 0 || h === 0) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Pick the line count that yields the largest glyphs fitting width + height.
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
      ctx.fillStyle = color;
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
            particles.push(
              new Particle(
                x / dpr,
                y / dpr,
                particleSize,
                color,
                dispersionStrength,
                returnSpeed
              )
            );
          }
        }
      }
    };

    const animate = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.update(mouseX, mouseY);
        p.draw(ctx);
      }
      raf = requestAnimationFrame(animate);
    };

    const start = () => {
      if (cancelled) return;
      init();
      animate();
    };

    // Wait for the web fonts so glyph sampling matches the rendered heading.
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
      mouseX = -1000;
      mouseY = -1000;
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
  }, [
    text,
    color,
    fontFamily,
    fillRatio,
    particleSize,
    particleDensity,
    dispersionStrength,
    returnSpeed,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full touch-none ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
