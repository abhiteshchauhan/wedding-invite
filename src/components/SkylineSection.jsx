import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WINDOWS = [
  { x: 52, y: 220 }, { x: 64, y: 245 }, { x: 142, y: 175 }, { x: 158, y: 210 },
  { x: 242, y: 150 }, { x: 260, y: 195 }, { x: 356, y: 130 }, { x: 374, y: 170 },
  { x: 472, y: 180 }, { x: 562, y: 145 }, { x: 650, y: 165 }, { x: 745, y: 135 },
  { x: 842, y: 185 }, { x: 938, y: 155 }, { x: 1030, y: 190 }, { x: 1120, y: 215 },
];

export default function SkylineSection({ onEnter }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Automated smooth copy reveal & lightning flash on enter (avoids choppy scrubbed flicker)
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 55%',
          toggleActions: 'play none none reverse',
        },
      });

      enterTl
        .fromTo(
          '.skyline-copy',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          0.2
        )
        .to('.lightning-flash', { opacity: 0.75, duration: 0.08 }, 0.45)
        .to('.lightning-flash', { opacity: 0.1, duration: 0.06 }, 0.53)
        .to('.lightning-flash', { opacity: 0.6, duration: 0.08 }, 0.59)
        .to('.lightning-flash', { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.67);

      // Single smooth searchlight sweep tied to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=110%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          onEnter: () => onEnter?.(1.4),
          onEnterBack: () => onEnter?.(1.4),
        },
      });

      tl.fromTo('.beam-left', { rotate: -34, opacity: 0.2 }, { rotate: 22, opacity: 0.75, duration: 1 }, 0)
        .fromTo('.beam-right', { rotate: 34, opacity: 0.2 }, { rotate: -22, opacity: 0.75, duration: 1 }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [onEnter]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#08080A] via-[#1C0407] to-[#08080A]"
    >
      <div className="lightning-flash pointer-events-none absolute inset-0 z-50 bg-sky-100 opacity-0" />

      <div className="beam-left searchlight-cone pointer-events-none absolute bottom-10 left-[12%] z-10 h-[92vh] w-56 bg-gradient-to-t from-[#E11D2E]/45 via-[#E11D2E]/15 to-transparent blur-sm sm:w-72" />
      <div className="beam-right searchlight-cone pointer-events-none absolute bottom-10 right-[12%] z-10 h-[92vh] w-56 bg-gradient-to-t from-[#E11D2E]/45 via-[#E11D2E]/15 to-transparent blur-sm sm:w-72" />

      <div className="relative z-20 mt-36 flex flex-col items-center px-6 text-center sm:mt-44">
          <div className="skyline-copy opacity-0">
              <h2 className="glow-red font-display text-5xl font-extrabold tracking-[0.12em] text-[#E11D2E] sm:text-7xl">
                JITESH &amp; SHAILJA
              </h2>
                <p className="shadow-text-crisp mt-2 font-sans text-[11px] font-bold tracking-[0.42em] text-[#F3F4F6] sm:text-sm">
                  WHEN THE NIGHT CALLS, WE ANSWER
                </p>
              </div>
          </div>

          <svg
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="relative z-20 h-[34vh] w-full"
          >
            <path
              d="M0 320 L0 210 L40 210 L40 175 L88 175 L88 230 L125 230 L125 145 L178 145 L178 215 L220 215 L220 120 L278 120 L278 190 L330 190 L330 95 L360 65 L390 95 L390 210 L450 210 L450 150 L505 150 L505 225 L540 225 L540 115 L602 115 L602 200 L635 200 L635 138 L692 138 L692 215 L725 215 L725 105 L780 105 L780 220 L820 220 L820 155 L882 155 L882 230 L918 230 L918 125 L978 125 L978 205 L1012 205 L1012 162 L1068 162 L1068 235 L1102 235 L1102 185 L1160 185 L1160 225 L1200 225 L1200 320 Z"
              fill="#050507"
            />
            {WINDOWS.map((w, idx) => (
              <rect
                key={idx}
                x={w.x}
                y={w.y}
                width="6"
                height="8"
                fill={idx % 3 === 0 ? '#E11D2E' : '#FDE68A'}
                opacity="0.7"
              />
            ))}
          </svg>
        </section>
        );
}