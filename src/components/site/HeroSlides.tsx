import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';

/**
 * Background slideshow for the home hero: people using SynapVex services and
 * products. Slides crossfade with a slow zoom; the caption links to the
 * matching page. To change the pictures, replace the files in
 * public/images/hero or edit this list.
 */
const SLIDES = [
  { src: '/images/hero/support.webp', position: '80% 40%', mobilePosition: '100% 40%', label: 'Managed IT & Technical Support', detail: 'A helpdesk your people can actually reach', href: '/services/managed-it' },
  { src: '/images/hero/teach.webp', position: '52% 40%', mobilePosition: '62% 40%', label: 'SynapVex Learn', detail: 'Create, brand and sell your courses', href: '/products/learn' },
  { src: '/images/hero/pte.webp', position: '55% 40%', mobilePosition: '64% 40%', label: 'SynapVex PTE', detail: 'Practise and master the PTE exam', href: '/products#pte' },
  { src: '/images/hero/team.webp', position: '78% 40%', mobilePosition: '78% 40%', label: 'AI Advisory, Governance & Strategy', detail: 'Adopt AI where it earns its place', href: '/services/ai-advisory' },
  { src: '/images/hero/learn.webp', position: '75% 40%', mobilePosition: '88% 40%', label: 'SynapVex Technology Academy', detail: 'Technology and AI learning for teams', href: '/academy' },
];
const SLIDE_MS = 6000;

export function useHeroSlides() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => typeof window === 'undefined' || !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  return { index, setIndex, playing, setPlaying };
}

type SlideState = ReturnType<typeof useHeroSlides>;

/** The pictures themselves. Sits behind the hero content. */
export function HeroSlideBackdrop({ index }: Pick<SlideState, 'index'>) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#f5f6fb]" aria-hidden="true">
      {/* Photos fill the right side on wide screens, clear of the headline, and the upper part on phones. */}
      <div className="absolute inset-x-0 top-0 h-[54%] overflow-hidden lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[60%]">
        {SLIDES.map((slide, position) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            loading={position === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover object-[var(--pos-m)] transition-opacity duration-[1400ms] ease-out lg:object-[var(--pos)] ${position === index ? 'sx-slide-on opacity-100' : 'opacity-0'}`}
            style={{ '--pos': slide.position, '--pos-m': slide.mobilePosition } as CSSProperties}
          />
        ))}
        {/* Soft neutral fades: the photo keeps its natural colour, the headline side stays calm. */}
        <div className="absolute inset-0 lg:hidden" style={{ background: 'linear-gradient(180deg, rgba(245,246,251,0) 55%, rgba(245,246,251,0.85) 85%, #f5f6fb 100%)' }} />
        <div className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(90deg, #f5f6fb 0%, rgba(245,246,251,0.75) 7%, rgba(245,246,251,0.25) 14%, rgba(245,246,251,0) 22%)' }} />
      </div>
    </div>
  );
}

/** Caption, progress bars and play control for the slideshow. */
export function HeroSlideControls({ index, setIndex, playing, setPlaying }: SlideState) {
  const slide = SLIDES[index];
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:justify-end lg:gap-6">
      <Link to={slide.href} className="sx-panel group flex items-center gap-4 px-5 py-3 transition-transform sm:py-4 hover:-translate-y-0.5 sm:max-w-md">
        <span key={slide.src} className="min-w-0 flex-1 animate-fade-in">
          <span className="block font-grotesk text-base font-semibold tracking-tight text-[#0d1640]">{slide.label}</span>
          <span className="mt-0.5 block truncate text-sm text-slate-600">{slide.detail}</span>
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white transition-transform group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex items-center gap-2 self-start rounded-full bg-white/90 py-1 pl-4 pr-1.5 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:self-auto">
        <div className="flex gap-1.5" role="group" aria-label="Choose a slide">
          {SLIDES.map((item, position) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show slide ${position + 1}: ${item.label}`}
              aria-current={position === index}
              onClick={() => setIndex(position)}
              className="group flex h-8 items-center"
            >
              <span className="block h-1.5 w-9 overflow-hidden rounded-full bg-slate-200 sm:w-12">
                <span
                  key={`${position}-${index}-${playing}`}
                  className={`block h-full rounded-full bg-indigo-600 ${
                    position < index ? 'w-full' : position === index ? (playing ? 'sx-slide-progress' : 'w-full') : 'w-0'
                  }`}
                  style={position === index && playing ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                />
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-700"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
