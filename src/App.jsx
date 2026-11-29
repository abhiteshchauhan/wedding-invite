import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AmbientCanvas from './components/AmbientCanvas';
import DynamicLighting from './components/DynamicLighting';
import MusicPlayer from './components/MusicPlayer';
import HeroSection from './components/HeroSection';
import RevealSection from './components/RevealSection';
import SkylineSection from './components/SkylineSection';
import DateSection from './components/DateSection';
import DetailsSection from './components/DetailsSection';
import RsvpModal from './components/RsvpModal';

const SLIDES = [
  { id: 'hero', rain: 0.35 },
  { id: 'teaser', rain: 0.85 },
  { id: 'official', rain: 1.15 },
  { id: 'skyline', rain: 1.4 },
  { id: 'date', rain: 0.9 },
  { id: 'details', rain: 0.6 },
];

export default function App() {
  const rainIntensityRef = useRef(0.35);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const lastTapRef = useRef(0);

  const goToSlide = useCallback((index) => {
    const now = performance.now();
    if (now - lastTapRef.current < 420) return;
    lastTapRef.current = now;

    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setCurrentSlide(clamped);
    rainIntensityRef.current = SLIDES[clamped].rain;
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (rsvpOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        if (currentSlide < SLIDES.length - 1) {
          e.preventDefault();
          nextSlide();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (currentSlide > 0) {
          e.preventDefault();
          prevSlide();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, nextSlide, prevSlide, rsvpOpen]);

  const handleStageClick = (e) => {
    if (rsvpOpen || currentSlide >= SLIDES.length - 1) return;
    if (e.target.closest('button, a, input, select, label')) return;
    nextSlide();
  };

  const slideClass = (idx) =>
    `fixed inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      currentSlide === idx
        ? 'z-20 opacity-100 scale-100 pointer-events-auto'
        : idx < currentSlide
          ? 'z-10 opacity-0 scale-105 pointer-events-none'
          : 'z-10 opacity-0 scale-95 pointer-events-none'
    }`;

  return (
    <main
      onClick={handleStageClick}
      className={`relative h-dvh w-full overflow-hidden bg-[#08080A] text-[#F3F4F6] ${
        currentSlide < SLIDES.length - 1 ? 'cursor-pointer' : ''
      }`}
    >
      <AmbientCanvas intensityRef={rainIntensityRef} />
      <DynamicLighting />
      <div className="film-grain pointer-events-none fixed inset-0 z-40 opacity-35" />
      <div className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.65)_100%)]" />

      <div className={slideClass(0)}>
        <HeroSection isActive={currentSlide === 0} />
      </div>
      <div className={slideClass(1)}>
        <RevealSection isActive={currentSlide === 1} variant="teaser" />
      </div>
      <div className={slideClass(2)}>
        <RevealSection isActive={currentSlide === 2} variant="official" />
      </div>
      <div className={slideClass(3)}>
        <SkylineSection isActive={currentSlide === 3} />
      </div>
      <div className={slideClass(4)}>
        <DateSection isActive={currentSlide === 4} />
      </div>
      <div className={slideClass(5)}>
        <DetailsSection
          isActive={currentSlide === 5}
          onOpenRsvp={() => setRsvpOpen(true)}
        />
      </div>

      {/* Minimalistic Slide Navigation Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-5 left-5 z-50 flex items-center gap-1 rounded-full bg-black/25 px-2 py-1.5 opacity-70 backdrop-blur-sm transition-opacity duration-300 hover:opacity-100"
      >
        <button
          type="button"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          aria-label="Previous slide"
          className="cursor-pointer p-0.5 text-neutral-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-1">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? 'w-3.5 bg-[#E11D2E] shadow-[0_0_8px_rgba(225,29,46,0.8)]'
                  : 'w-1 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          disabled={currentSlide === SLIDES.length - 1}
          aria-label="Next slide"
          className="cursor-pointer p-0.5 text-neutral-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
      <MusicPlayer />
    </main>
  );
}
