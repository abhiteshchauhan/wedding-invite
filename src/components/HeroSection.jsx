import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onEnter }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.18,
        ease: 'power3.out',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=110%',
          scrub: 0.3,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          onEnter: () => onEnter?.(0.35),
          onEnterBack: () => onEnter?.(0.35),
        },
      });

      tl.to('.hero-lockup', { scale: 1.25, opacity: 0, ease: 'power2.in' }, 0)
        .to('.hero-name-left', { x: -80, opacity: 0 }, 0)
        .to('.hero-name-right', { x: 80, opacity: 0 }, 0)
        .to(sectionRef.current, { backgroundColor: '#08080A' }, 0.3);
    }, sectionRef);

    return () => ctx.revert();
  }, [onEnter]);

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

      <div className="hero-lockup relative z-20 flex flex-col items-center text-center px-6">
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

                <div className="absolute bottom-8 z-20 flex flex-col items-center gap-2 opacity-85">
                  <span className="text-[10px] font-bold tracking-[0.45em] text-white/90 uppercase shadow-text-crisp">
                    Scroll
                  </span>
                  <div className="h-8 w-[1px] animate-pulse bg-gradient-to-b from-white to-transparent" />
                </div>
              </section>
              );
}