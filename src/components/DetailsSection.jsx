import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
  { num: '01', title: 'HALDI', details: '09 DEC • 4 PM • ATC CLUBHOUSE' },
  { num: '02', title: 'MEHENDI & SANGEET', details: '10 DEC • 4 PM • ATC CLUBHOUSE' },
  { num: '03', title: 'WEDDING', details: '11 DEC • 7 PM • BINDAL MALL' },
  { num: '04', title: 'RECEPTION', details: '13 DEC • 7 PM • ATC CLUBHOUSE' },
];

const TARGET_DATE = new Date('2026-12-11T19:00:00+05:30').getTime();

function getRemaining() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function DetailsSection({ onOpenRsvp, onEnter }) {
  const sectionRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(getRemaining);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getRemaining()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => onEnter?.(0.6),
        onEnterBack: () => onEnter?.(0.6),
      });

      gsap.from('.event-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.events-grid',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [onEnter]);

  const countdownItems = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINS', value: timeLeft.mins },
    { label: 'SECS', value: timeLeft.secs },
  ];

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center bg-gradient-to-b from-[#08080A] via-[#130306] to-[#08080A] px-5 py-24"
    >
      <div className="mx-auto w-full max-w-2xl text-center">
        <p className="shadow-text-crisp font-sans text-xs font-bold tracking-[0.45em] text-[#E11D2E]">
          JITESH &amp; SHAILJA
        </p>
        <h2 className="shadow-poster mt-2 font-display text-5xl font-extrabold tracking-[0.08em] text-[#F3F4F6] sm:text-7xl">
          THE NIGHTS AHEAD
        </h2>

        <div className="events-grid mt-12 flex flex-col gap-5 text-left">
          {EVENTS.map((ev) => (
            <div
              key={ev.num}
              onPointerMove={handleCardPointerMove}
              className="event-card dynamic-card flex items-center gap-6 rounded-sm border border-red-900/40 border-l-4 border-l-[#E11D2E] bg-black/65 px-6 py-5 backdrop-blur-md hover:border-red-500/75"
            >
              <span className="glow-red font-display text-5xl font-extrabold leading-none text-[#E11D2E]/95 sm:text-6xl">
                {ev.num}
              </span>
              <div>
                <h3 className="shadow-text-crisp font-display text-3xl font-bold tracking-[0.08em] text-[#F3F4F6]">
                  {ev.title}
                </h3>
                <p className="mt-1 font-sans text-[11px] font-semibold tracking-[0.28em] text-neutral-300 sm:text-xs">
                  {ev.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-4 gap-3 sm:gap-5">
          {countdownItems.map((item) => (
            <div
              key={item.label}
              onPointerMove={handleCardPointerMove}
              className="dynamic-card flex flex-col items-center rounded-sm border border-[#E11D2E]/45 bg-black/65 py-4 backdrop-blur-sm hover:border-[#E11D2E]/80"
            >
              <span className="glow-red font-display text-4xl font-extrabold text-[#E11D2E] sm:text-5xl">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.28em] text-neutral-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-2 flex items-center justify-center gap-2 text-[#E11D2E]">
            <MapPin className="h-4 w-4" />
            <span className="text-[11px] font-bold tracking-[0.4em]">VENUE</span>
          </div>
          <h3 className="shadow-poster font-display text-4xl font-extrabold tracking-[0.08em] text-[#F3F4F6]">
            BINDAL MALL
          </h3>
          <p className="mt-1 text-xs font-semibold tracking-[0.25em] text-neutral-300">
            Marine Drive Road, Sonari, Jamshedpur
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <a
            href="https://maps.app.goo.gl/JWaBrz4Kro4nqD8n8"
            target="_blank"
            rel="noreferrer"
            className="dynamic-card w-full rounded-sm border border-[#E11D2E]/70 bg-black/40 py-4 font-sans text-xs font-bold tracking-[0.38em] text-[#F3F4F6] transition hover:bg-[#E11D2E]/20"
          >
            DIRECTIONS
          </a>
          <button
            type="button"
            onClick={onOpenRsvp}
            className="glow-red-box w-full cursor-pointer rounded-sm bg-[#E11D2E] py-4 font-sans text-xs font-extrabold tracking-[0.38em] text-white transition hover:bg-[#c81828]"
          >
            RSVP — SUIT UP
          </button>
        </div>

        <p className="glow-red mt-20 font-display text-4xl font-extrabold tracking-[0.14em] text-[#E11D2E] sm:text-5xl">
          SEE YOU AFTER DARK
        </p>
      </div>
    </section>
  );
}