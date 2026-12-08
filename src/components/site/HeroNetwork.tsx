import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../lib/services';

/**
 * The SynapVex network: a living version of the logo. Six service orbs sit
 * around a central core, joined by paths that carry travelling signals. The
 * scene tilts toward the cursor, and the highlighted service cycles on its own
 * until a visitor points at one.
 */

// Position (percent of the square stage) and diameter (percent of its width) per service.
const LAYOUT = [
  { x: 19, y: 21, size: 17 },
  { x: 79, y: 15, size: 19 },
  { x: 91, y: 53, size: 15 },
  { x: 70, y: 87, size: 18 },
  { x: 25, y: 84, size: 19 },
  { x: 8, y: 54, size: 15 },
];
const HUB = { x: 50, y: 50 };
// Stroke colours matching each service theme, in SERVICES order.
const STROKES = ['#2563eb', '#f43f5e', '#14b8a6', '#06b6d4', '#7c3aed', '#f59e0b'];

/** A gentle curve from the hub to a node, bowed to one side. */
function linkPath(x: number, y: number, bend: number) {
  const mx = (HUB.x + x) / 2;
  const my = (HUB.y + y) / 2;
  const dx = x - HUB.x;
  const dy = y - HUB.y;
  return `M${HUB.x} ${HUB.y} Q${mx - dy * bend} ${my + dx * bend} ${x} ${y}`;
}

export default function HeroNetwork() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Cycle the highlighted service until the visitor takes over.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % SERVICES.length), 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Tilt the whole scene toward the pointer.
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || event.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--tilt-x', `${(-py * 10).toFixed(2)}deg`);
    stage.style.setProperty('--tilt-y', `${(px * 12).toFixed(2)}deg`);
  };
  const resetTilt = () => {
    stageRef.current?.style.setProperty('--tilt-x', '0deg');
    stageRef.current?.style.setProperty('--tilt-y', '0deg');
  };

  const service = SERVICES[active];

  return (
    <div
      className="mx-auto w-full max-w-[34rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); resetTilt(); }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="[perspective:1200px]" onPointerMove={onPointerMove}>
        <div ref={stageRef} className="sx-network relative aspect-square w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
            {/* Orbits echo the ring in the logo. */}
            <g className="sx-orbit">
              <ellipse cx="50" cy="50" rx="47" ry="27" transform="rotate(-24 50 50)" stroke="white" strokeOpacity="0.55" strokeWidth="0.35" strokeDasharray="1.2 2.2" />
            </g>
            <g className="sx-orbit sx-orbit-reverse">
              <ellipse cx="50" cy="50" rx="36" ry="44" transform="rotate(18 50 50)" stroke="white" strokeOpacity="0.4" strokeWidth="0.3" strokeDasharray="0.6 2.6" />
            </g>

            {LAYOUT.map((node, index) => {
              const d = linkPath(node.x, node.y, index % 2 ? 0.16 : -0.16);
              const on = index === active;
              return (
                <g key={SERVICES[index].slug}>
                  <path d={d} stroke="white" strokeOpacity={on ? 0.95 : 0.5} strokeWidth={on ? 0.9 : 0.45} strokeLinecap="round" style={{ transition: 'all 0.5s' }} />
                  <path d={d} stroke={STROKES[index]} strokeOpacity={on ? 0.9 : 0} strokeWidth="0.45" strokeLinecap="round" style={{ transition: 'all 0.5s' }} />
                  <circle r={on ? 1.5 : 0.9} fill="white">
                    <animateMotion dur={`${3.2 + index * 0.5}s`} begin={`-${index * 0.6}s`} repeatCount="indefinite" path={d} keyPoints={index % 2 ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Core */}
          <div className="sx-orb-core absolute left-1/2 top-1/2 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center">
            <span className="font-grotesk text-[clamp(0.8rem,1.5vw,1.15rem)] font-semibold leading-none tracking-tight text-[#0d1640]">Synap<span className="sx-gradient-text">Vex</span></span>
            <span className="mt-1.5 text-[clamp(0.5rem,0.8vw,0.6875rem)] font-semibold uppercase tracking-[0.14em] text-slate-500">One team</span>
          </div>

          {/* Service orbs */}
          {LAYOUT.map((node, index) => {
            const item = SERVICES[index];
            const on = index === active;
            return (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                aria-label={item.name}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.size}%` }}
              >
                <span
                  className={`sx-orb flex aspect-square w-full items-center justify-center rounded-full bg-gradient-to-br text-white transition-transform duration-500 ${item.theme.gradient} ${on ? 'scale-[1.16]' : 'scale-100'}`}
                  style={{ animationDelay: `${-index * 1.3}s`, ['--orb-glow' as string]: STROKES[index] }}
                >
                  <item.icon className="h-[38%] w-[38%]" strokeWidth={1.6} />
                </span>
                <span className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow-md backdrop-blur transition-all duration-300 ${on ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>
                  {item.short}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Caption for the highlighted service */}
      <Link
        to={`/services/${service.slug}`}
        className="sx-panel group mt-10 flex items-center gap-4 px-5 py-4 transition-transform hover:-translate-y-0.5"
      >
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${service.theme.tile}`}>
          <service.icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span key={service.slug} className="min-w-0 flex-1 animate-fade-in">
          <span className="block font-grotesk text-base font-semibold tracking-tight text-[#0d1640]">{service.name}</span>
          <span className="mt-0.5 block truncate text-sm text-slate-600">{service.summary}</span>
        </span>
        <ArrowRight className={`h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 ${service.theme.text}`} />
      </Link>
    </div>
  );
}
