import React, { useEffect, useRef, useState } from 'react';
import { letterConfig } from '../data/letterConfig';

interface EnvelopeIntroProps {
  onOpened: () => void;
}

type Stage = 'closed' | 'flap' | 'sliding' | 'fading';

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onOpened }) => {
  const [stage, setStage] = useState<Stage>('closed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'closed') return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      onOpened();
      return;
    }

    setStage('flap');

    const t1 = window.setTimeout(() => {
      setStage('sliding');
    }, 480);

    const t2 = window.setTimeout(() => {
      setStage('fading');
    }, 1250);

    const t3 = window.setTimeout(() => {
      onOpened();
    }, 1650);

    timersRef.current = [t1, t2, t3];
  };

  const isFlapOpen = stage !== 'closed';
  const isSliding = stage === 'sliding' || stage === 'fading';
  const isFading = stage === 'fading';

  return (
    <div
      className={`relative flex min-h-screen flex-col items-center justify-center px-4 py-12 transition-opacity duration-500 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle handwritten note above envelope */}
      <div className="mb-10 text-center">
        <p className="font-hand text-3xl text-[#f3eadc] sm:text-4xl">
          Para {letterConfig.herName}
        </p>
        <p className="mt-1 font-sans text-xs tracking-wide text-[#b7aa9f]">
          Sin prisa. Léela cuando tengas un momento tranquilo.
        </p>
      </div>

      {/* Interactive 3D Envelope */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Abrir sobre con la carta"
        className="envelope-perspective group relative h-[240px] w-[min(90vw,400px)] cursor-pointer select-none focus:outline-none sm:h-[265px]"
      >
        {/* Soft drop shadow on desk */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-3 -bottom-4 h-10 rounded-full bg-black/55 blur-xl transition-transform duration-500 group-hover:scale-105"
        />

        {/* Envelope back interior */}
        <div className="relative h-full w-full rounded-lg bg-[#dfd1bc] shadow-2xl">
          {/* Inner dark-cream lining */}
          <div className="absolute inset-x-2 top-2 bottom-2 rounded bg-[#d5c3a8]" />

          {/* Letter sheet sliding out from inside */}
          <div
            className={`envelope-letter-peek paper-sheet absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col justify-between rounded-sm px-6 py-5 text-left ${
              isSliding
                ? '-translate-y-28 shadow-2xl sm:-translate-y-32'
                : 'translate-y-0'
            }`}
          >
            <div>
              <p className="font-hand text-2xl text-wine">
                {letterConfig.herName},
              </p>
              <p className="mt-2 font-serif text-xs leading-relaxed text-ink-soft sm:text-sm">
                {letterConfig.opening.previewLine}
              </p>
            </div>
            <div className="space-y-1.5 opacity-35">
              <div className="h-px w-full bg-ink/40" />
              <div className="h-px w-5/6 bg-ink/40" />
              <div className="h-px w-2/3 bg-ink/40" />
            </div>
          </div>

          {/* Left & Right envelope side folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-lg"
            style={{
              background: '#efe3d0',
              clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-lg"
            style={{
              background: '#eadcc7',
              clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
            }}
          />

          {/* Bottom pocket triangle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-lg"
            style={{
              background: 'linear-gradient(180deg, #f4ebdc 0%, #eadbc4 100%)',
              clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
              filter: 'drop-shadow(0 -2px 4px rgba(0,0,0,0.08))',
            }}
          />

          {/* Subtle handwritten recipient on front of envelope */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-5 z-20 text-center transition-opacity duration-300 ${
              isSliding ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="font-hand text-xl text-ink/75">
              con todo mi cariño
            </span>
          </div>

          {/* Top 3D Flap */}
          <div
            aria-hidden="true"
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] ${
              isFlapOpen ? 'envelope-flap-open z-0' : 'z-30'
            }`}
          >
            <div
              className="h-full w-full rounded-t-lg"
              style={{
                background:
                  'linear-gradient(180deg, #f7efe2 0%, #ebdec9 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.14))',
              }}
            />
          </div>

          {/* Crimson Wax Seal */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-[54%] left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#b43c4c] to-[#7c202d] shadow-[0_4px_12px_rgba(0,0,0,0.35)] ring-2 ring-[#691924]/50 transition-all duration-300 group-hover:scale-105 ${
              isFlapOpen ? 'scale-75 opacity-0' : 'opacity-100'
            }`}
          >
            {/* Tiny embossed heart/web mark */}
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-[#f7e5df]"
              fill="currentColor"
            >
              <path d="M12 20.5s-6.7-4.1-6.7-8.9a3.8 3.8 0 0 1 6.7-2.4 3.8 3.8 0 0 1 6.7 2.4c0 4.8-6.7 8.9-6.7 8.9Z" />
            </svg>
          </div>
        </div>
      </button>

      {/* Subtle prompt below */}
      <p
        className={`mt-10 font-sans text-xs tracking-wide text-[#c8bba9] transition-opacity duration-300 ${
          stage === 'closed' ? 'opacity-90' : 'opacity-0'
        }`}
      >
        Toca el sello para abrir la carta
      </p>
    </div>
  );
};
