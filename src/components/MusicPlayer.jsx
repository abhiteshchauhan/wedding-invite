import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ src = '/music.mp3' }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const userPausedRef = useRef(false);

  const fadeInPlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return false;

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);

      const step = () => {
        if (!audioRef.current || audioRef.current.paused) return;
        if (audioRef.current.volume < 0.52) {
          audioRef.current.volume = Math.min(0.55, audioRef.current.volume + 0.04);
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
      return true;
    } catch {
      // Browser blocked unmuted autoplay until first user gesture
      setIsPlaying(false);
      return false;
    }
  };

  useEffect(() => {
    fadeInPlay();

    const startOnFirstGesture = async () => {
      if (userPausedRef.current) return;
      if (audioRef.current && audioRef.current.paused) {
        const started = await fadeInPlay();
        if (!started) return;
      }
      window.removeEventListener('pointerdown', startOnFirstGesture);
      window.removeEventListener('touchstart', startOnFirstGesture);
      window.removeEventListener('keydown', startOnFirstGesture);
    };

    window.addEventListener('pointerdown', startOnFirstGesture, { passive: true });
    window.addEventListener('touchstart', startOnFirstGesture, { passive: true });
    window.addEventListener('keydown', startOnFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', startOnFirstGesture);
      window.removeEventListener('touchstart', startOnFirstGesture);
      window.removeEventListener('keydown', startOnFirstGesture);
    };
  }, [hasError]);

  const toggleMusic = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      fadeInPlay();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        onError={() => setHasError(true)}
      />

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={
          hasError
            ? 'Add public/music.mp3 to enable music'
            : isPlaying
              ? 'Mute music'
              : 'Play music'
        }
        className={`fixed bottom-5 right-5 z-50 flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2.5 font-sans text-[10px] font-bold tracking-[0.28em] uppercase backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? 'glow-red-box border-[#E11D2E] bg-[#0C0C0F]/90 text-white'
            : 'border-red-900/50 bg-[#0C0C0F]/80 text-neutral-300 hover:border-[#E11D2E]/80 hover:text-white'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-[#E11D2E]" />
        ) : (
          <VolumeX className="h-4 w-4 text-neutral-400" />
        )}
        <span className="hidden sm:inline">
          {hasError ? 'NO TRACK' : isPlaying ? 'SOUND ON' : 'SOUND OFF'}
        </span>
        {isPlaying && (
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span className="h-full w-[2px] animate-pulse bg-[#E11D2E]" />
            <span className="h-2/3 w-[2px] animate-pulse bg-[#E11D2E] [animation-delay:150ms]" />
            <span className="h-4/5 w-[2px] animate-pulse bg-[#E11D2E] [animation-delay:300ms]" />
          </span>
        )}
      </button>
    </>
  );
}
