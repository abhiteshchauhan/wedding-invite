import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.hero-name-left',
        { x: -32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-name-right',
        { x: 32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#C8232C] via-[#9E141B] to-[#6A080E]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,35%),rgba(255,120,120,0.22)_0%,transparent_42%),radial-gradient(circle_at_center,transparent_25%,rgba(8,8,10,0.88)_100%)]" />
      <div className="animate-pulse-glow pointer-events-none absolute h-[65vh] w-[65vh] rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.35)_0%,transparent_70%)] blur-3xl" />

      <div className="hero-name-left pointer-events-none absolute left-1 top-1/2 z-10 -translate-y-1/2 select-none sm:left-3">
        <span className="shadow-poster block font-display text-[17vh] font-extrabold leading-none tracking-[0.06em] text-[#08080A]/90 [writing-mode:vertical-rl] rotate-180 sm:text-[21vh]">
          JITESH
        </span>
      </div>

      <div className="hero-name-right pointer-events-none absolute right-1 top-1/2 z-10 -translate-y-1/2 select-none sm:right-3">
        <span className="shadow-poster block font-display text-[17vh] font-extrabold leading-none tracking-[0.06em] text-[#08080A]/90 [writing-mode:vertical-rl] sm:text-[21vh]">
          SHAILJA
        </span>
      </div>

      <div className="hero-lockup relative z-20 flex flex-col items-center px-6 text-center">
        <span className="hero-stagger font-sans text-xs font-extrabold tracking-[0.65em] text-black/90 drop-shadow-[0_1px_6px_rgba(255,255,255,0.18)] sm:text-sm">
          THE
        </span>
        <h1 className="hero-stagger shadow-poster font-display text-[20vw] font-extrabold leading-[0.86] tracking-[0.04em] text-[#08080A] sm:text-[13rem]">
          WEDDING
        </h1>
        <p className="hero-stagger -mt-2 font-script text-4xl text-[#F3F4F6] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] sm:-mt-4 sm:text-6xl">
          of the year
        </p>
      </div>

      <div className="absolute bottom-16 z-20 flex flex-col items-center gap-2 opacity-90 sm:bottom-12">
        <span className="shadow-text-crisp animate-pulse text-[10px] font-bold tracking-[0.45em] text-white/95 uppercase">
          Tap to continue
        </span>
      </div>
    </section>
  );
}
