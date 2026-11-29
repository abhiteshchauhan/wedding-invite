import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AmbientCanvas from './components/AmbientCanvas';
import DynamicLighting from './components/DynamicLighting';
import MusicPlayer from './components/MusicPlayer';
import HeroSection from './components/HeroSection';
import RevealSection from './components/RevealSection';
import SkylineSection from './components/SkylineSection';
import DateSection from './components/DateSection';
import DetailsSection from './components/DetailsSection';
import RsvpModal from './components/RsvpModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rainIntensityRef = useRef(0.35);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  const setRainIntensity = useCallback((value) => {
    rainIntensityRef.current = value;
  }, []);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.55,
      touchMultiplier: 0.75,
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative bg-[#08080A] text-[#F3F4F6]">
      <AmbientCanvas intensityRef={rainIntensityRef} />
      <DynamicLighting />
      <div className="film-grain pointer-events-none fixed inset-0 z-40 opacity-35" />
      <div className="pointer-events-none fixed inset-0 z-40 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.65)_100%)]" />

      <HeroSection onEnter={setRainIntensity} />
      <RevealSection onEnter={setRainIntensity} />
      <SkylineSection onEnter={setRainIntensity} />
      <DateSection onEnter={setRainIntensity} />
      <DetailsSection
        onEnter={setRainIntensity}
        onOpenRsvp={() => setRsvpOpen(true)}
      />

      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
      <MusicPlayer />
    </main>
  );
}