import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RevealSection({ onEnter }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Automated smooth reveal when entering the section (no choppy scroll stops)
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });

      introTl
        .fromTo('.teaser-block', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' })
        .to('.teaser-block', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' }, '+=0.55')
        .fromTo(
          '.hands-backdrop',
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1.06, duration: 0.9, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          '.official-block',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
          '-=0.55'
        );

      // Single smooth pin & exit transition
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=110%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          onEnter: () => onEnter?.(1.15),
          onEnterBack: () => onEnter?.(1.15),
        },
      });

      scrollTl
        .to('.hands-backdrop', { scale: 1.14, duration: 0.6, ease: 'none' }, 0)
        .to('.official-block, .hands-backdrop', { opacity: 0, duration: 0.4, ease: 'power1.in' }, 0.6);
    }, sectionRef);

    return () => ctx.revert();
  }, [onEnter]);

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
          className="relative z-10 w-full max-w-5xl max-h-[82vh] object-contain grayscale contrast-125 brightness-75 opacity-90 drop-shadow-[0_0_45px_rgba(225,29,46,0.85)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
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