import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DateSection({ onEnter }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=125%',
          scrub: 0.3,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          onEnter: () => onEnter?.(0.9),
          onEnterBack: () => onEnter?.(0.9),
        },
      });

      tl.fromTo(
        '.date-sub-top',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          '.date-main',
          { opacity: 0, scale: 0.75, filter: 'blur(12px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2 },
          '-=0.3'
        )
        .fromTo(
          '.date-sub-bottom',
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [onEnter]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#08080A]"
    >
      <div className="animate-pulse-glow pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.32)_0%,transparent_70%)] blur-3xl" />

      <div className="relative z-20 flex flex-col items-center px-6 text-center">
          <p className="date-sub-top shadow-text-crisp font-sans text-xs font-bold tracking-[0.55em] text-neutral-200 sm:text-sm">
            SAVE THE NIGHT
          </p>
            <h2 className="date-main glow-red my-3 font-display text-[17vw] font-extrabold leading-none tracking-[0.06em] text-[#E11D2E] sm:text-[10.5rem]">
              11.12.2026
            </h2>
              <p className="date-sub-bottom shadow-text-crisp font-sans text-xs font-bold tracking-[0.55em] text-neutral-200 sm:text-sm">
                BE THERE.
              </p>
            </div>
          </section>
          );
}