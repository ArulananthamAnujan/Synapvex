import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../lib/services';

/**
 * Particle sculpture for the home hero. A few thousand coloured particles
 * assemble into each service's symbol, hold, then burst and re-form
 * as the next one. Particles are pushed away by the pointer and spring back.
 */

// Two colour stops per service, in SERVICES order.
const COLORS: [string, string][] = [
  ['#2563eb', '#6366f1'],
  ['#f43f5e', '#db2777'],
  ['#14b8a6', '#059669'],
  ['#06b6d4', '#2563eb'],
  ['#7c3aed', '#d946ef'],
  ['#f59e0b', '#ea580c'],
];
const SHADES = 8;          // colour buckets drawn per frame
const HOLD_MS = 4200;      // how long each shape stays before morphing
const POINTER_RADIUS = 95; // px

function shades([from, to]: [string, string]) {
  const parse = (hex: string) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const a = parse(from);
  const b = parse(to);
  return Array.from({ length: SHADES }, (_, step) => {
    const t = step / (SHADES - 1);
    const [r, g, bl] = a.map((value, i) => Math.round(value + (b[i] - value) * t));
    return `rgb(${r},${g},${bl})`;
  });
}
const PALETTES = COLORS.map(shades);

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

/** Draw an icon on a scratch canvas and return the filled pixels as points. */
function samplePoints(icon: HTMLImageElement, size: number) {
  const scratch = document.createElement('canvas');
  scratch.width = size;
  scratch.height = size;
  const ctx = scratch.getContext('2d', { willReadFrequently: true });
  if (!ctx) return new Float32Array(0);

  const iconSize = size * 0.74;
  ctx.drawImage(icon, (size - iconSize) / 2, (size - iconSize) / 2 - size * 0.05, iconSize, iconSize);

  const { data } = ctx.getImageData(0, 0, size, size);
  const points: number[] = [];
  for (let y = 0; y < size; y += 3) {
    for (let x = 0; x < size; x += 3) {
      if (data[(y * size + x) * 4 + 3] > 110) points.push(x, y);
    }
  }
  return Float32Array.from(points);
}

export default function HeroParticles() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);
  /** Lets React state drive the running simulation without restarting it. */
  const morphRef = useRef<(index: number) => void>(() => {});

  // Advance through the services until the visitor picks one.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % SERVICES.length), HOLD_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => { morphRef.current(active); }, [active]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const iconHost = iconsRef.current;
    const ctx = canvas?.getContext('2d');
    if (!stage || !canvas || !iconHost || !ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let disposed = false;
    let frame = 0;
    let visible = true;
    let size = 0;
    let current = 0;
    let shapes: Float32Array[] = [];
    let count = 0;
    let px = new Float32Array(0), py = new Float32Array(0);
    let vx = new Float32Array(0), vy = new Float32Array(0);
    let tx = new Float32Array(0), ty = new Float32Array(0);
    let radius = new Float32Array(0), phase = new Float32Array(0);
    let dustFrom = 0;
    const pointer = { x: 0, y: 0, on: false };

    const assignTargets = (index: number, burst: boolean) => {
      const points = shapes[index];
      if (!points || !points.length) return;
      const total = points.length / 2;
      for (let i = 0; i < count; i++) {
        if (i < dustFrom) {
          const pick = Math.floor(Math.random() * total) * 2;
          tx[i] = points[pick] + (Math.random() - 0.5) * 1.6;
          ty[i] = points[pick + 1] + (Math.random() - 0.5) * 1.6;
        } else {
          // Loose dust orbiting the shape.
          const angle = Math.random() * Math.PI * 2;
          const reach = size * (0.36 + Math.random() * 0.13);
          tx[i] = size / 2 + Math.cos(angle) * reach;
          ty[i] = size * 0.45 + Math.sin(angle) * reach;
        }
        if (burst) {
          const angle = Math.random() * Math.PI * 2;
          const force = 4 + Math.random() * 12;
          vx[i] += Math.cos(angle) * force;
          vy[i] += Math.sin(angle) * force;
        }
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, size, size);
      const palette = PALETTES[current];
      const perShade = Math.ceil(dustFrom / SHADES);
      for (let shade = 0; shade < SHADES; shade++) {
        ctx.fillStyle = palette[shade];
        ctx.beginPath();
        const end = Math.min(dustFrom, (shade + 1) * perShade);
        for (let i = shade * perShade; i < end; i++) {
          const x = px[i] + Math.sin(time * 0.0016 + phase[i]) * 0.7;
          const y = py[i] + Math.cos(time * 0.0013 + phase[i]) * 0.7;
          ctx.moveTo(x + radius[i], y);
          ctx.arc(x, y, radius[i], 0, 6.2832);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 0.38;
      ctx.fillStyle = palette[SHADES - 1];
      ctx.beginPath();
      for (let i = dustFrom; i < count; i++) {
        ctx.moveTo(px[i] + radius[i], py[i]);
        ctx.arc(px[i], py[i], radius[i], 0, 6.2832);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    const step = (time: number) => {
      if (disposed) return;
      if (visible) {
        const reach = POINTER_RADIUS * POINTER_RADIUS;
        for (let i = 0; i < count; i++) {
          vx[i] += (tx[i] - px[i]) * 0.04;
          vy[i] += (ty[i] - py[i]) * 0.04;
          if (pointer.on) {
            const dx = px[i] - pointer.x;
            const dy = py[i] - pointer.y;
            const distance = dx * dx + dy * dy;
            if (distance < reach && distance > 0.01) {
              const d = Math.sqrt(distance);
              const push = (1 - d / POINTER_RADIUS) * 3.4;
              vx[i] += (dx / d) * push;
              vy[i] += (dy / d) * push;
            }
          }
          vx[i] *= 0.86;
          vy[i] *= 0.86;
          px[i] += vx[i];
          py[i] += vy[i];
        }
        draw(time);
      }
      frame = window.requestAnimationFrame(step);
    };

    const build = async () => {
      const width = Math.round(stage.clientWidth);
      if (!width || width === size) return;
      size = width;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * ratio;
      canvas.height = size * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      await document.fonts?.ready;
      const serializer = new XMLSerializer();
      const svgs = Array.from(iconHost.querySelectorAll('svg'));
      const images = await Promise.all(svgs.map(svg =>
        loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(serializer.serializeToString(svg))}`),
      ));
      if (disposed) return;
      shapes = images.map(image => samplePoints(image, size));

      const fresh = count === 0;
      count = size < 420 ? 3200 : 5600;
      dustFrom = Math.floor(count * 0.9);
      if (fresh || px.length !== count) {
        px = new Float32Array(count); py = new Float32Array(count);
        vx = new Float32Array(count); vy = new Float32Array(count);
        tx = new Float32Array(count); ty = new Float32Array(count);
        radius = new Float32Array(count); phase = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          px[i] = Math.random() * size;
          py[i] = Math.random() * size;
          radius[i] = 0.7 + Math.random() * 1.1;
          phase[i] = Math.random() * 6.2832;
        }
      }
      assignTargets(current, false);
      if (reduced) {
        for (let i = 0; i < count; i++) { px[i] = tx[i]; py[i] = ty[i]; }
        draw(0);
      }
    };

    morphRef.current = (index: number) => {
      current = index;
      assignTargets(index, !reduced);
      if (reduced) {
        for (let i = 0; i < count; i++) { px[i] = tx[i]; py[i] = ty[i]; }
        draw(0);
      }
    };

    void build().then(() => {
      if (!disposed && !reduced) frame = window.requestAnimationFrame(step);
    });

    const resize = new ResizeObserver(() => { void build(); });
    resize.observe(stage);
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    watch.observe(stage);

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.on = true;
    };
    const onLeave = () => { pointer.on = false; };
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      morphRef.current = () => {};
    };
  }, []);

  const service = SERVICES[active];

  return (
    <div className="mx-auto w-full max-w-[36rem]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={stageRef} className="relative aspect-square w-full">
        {/* Colour glow that follows the active service. */}
        {SERVICES.map((item, index) => (
          <div
            key={item.slug}
            aria-hidden="true"
            className={`absolute inset-[12%] rounded-full bg-gradient-to-br blur-3xl transition-opacity duration-1000 ${item.theme.gradient} ${index === active ? 'opacity-25' : 'opacity-0'}`}
          />
        ))}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <p key={service.slug} className={`absolute inset-x-0 bottom-[3%] animate-slide-up text-center font-grotesk text-3xl font-semibold tracking-tight sm:text-[2.5rem] ${service.theme.text}`}>
          {service.short}
        </p>
      </div>

      {/* Source artwork for the particle shapes: never shown, only sampled. */}
      <div ref={iconsRef} className="hidden" aria-hidden="true">
        {SERVICES.map(item => <item.icon key={item.slug} width={480} height={480} color="#000" strokeWidth={2.3} />)}
      </div>

      <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Choose a service">
        {SERVICES.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              type="button"
              aria-label={item.name}
              aria-pressed={selected}
              onClick={() => { setActive(index); setPaused(true); }}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ${
                selected ? `${item.theme.tile} scale-110 text-white shadow-lg` : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:text-slate-900'
              }`}
            >
              <item.icon className="h-5 w-5" strokeWidth={1.75} />
            </button>
          );
        })}
      </div>

      <Link to={`/services/${service.slug}`} className="sx-panel group mt-6 flex items-center gap-4 px-5 py-4 transition-transform hover:-translate-y-0.5">
        <span key={service.slug} className="min-w-0 flex-1 animate-fade-in">
          <span className="block font-grotesk text-base font-semibold tracking-tight text-[#0d1640]">{service.name}</span>
          <span className="mt-0.5 block truncate text-sm text-slate-600">{service.summary}</span>
        </span>
        <ArrowRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 ${service.theme.text}`} />
      </Link>
    </div>
  );
}
