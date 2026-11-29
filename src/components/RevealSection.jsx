import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function RevealSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        '.teaser-block',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
        .to(
          '.teaser-block',
          { opacity: 0, y: -18, duration: 0.55, ease: 'power2.in' },
          '+=0.65'
        )
        .fromTo(
          '.hands-backdrop',
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1.08, duration: 1.1, ease: 'power2.out' },
          '-=0.25'
        )
        .fromTo(
          '.official-block',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.65'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#08080A]"
    >
      <div className="hands-backdrop pointer-events-none absolute inset-0 flex items-center justify-center opacity-0">
        <div className="animate-pulse-glow absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.65)_0%,rgba(74,4,4,0.32)_48%,transparent_72%)] blur-2xl sm:h-[560px] sm:w-[560px]" />
        <img
          src="/hands.svg"
          alt=""
          className="relative z-10 max-h-[82vh] w-full max-w-5xl object-contain opacity-90 brightness-75 contrast-125 grayscale drop-shadow-[0_0_45px_rgba(225,29,46,0.85)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        />
      </div>

      <div className="teaser-block absolute z-20 px-6 text-center opacity-0">
        <p className="shadow-text-crisp mb-3 font-sans text-xs font-bold tracking-[0.45em] text-neutral-200 sm:text-sm">
          THE CITY NEVER SAW THIS COMING
        </p>
        <h2 className="glow-red font-display text-6xl font-extrabold tracking-[0.08em] text-[#E11D2E] sm:text-8xl">
          THE WEDDING
        </h2>
      </div>

      <div className="official-block absolute z-20 px-6 text-center opacity-0">
        <h2 className="glow-red font-display text-6xl font-extrabold tracking-[0.08em] text-[#E11D2E] sm:text-8xl">
          IT&apos;S OFFICIAL
        </h2>
        <p className="shadow-text-crisp mt-3 font-sans text-xs font-bold tracking-[0.5em] text-[#F3F4F6] sm:text-base">
          WE ARE GETTING MARRIED
        </p>
      </div>
    </section>
  );
}
