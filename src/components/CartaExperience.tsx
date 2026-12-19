import React, { useState } from 'react';
import { letterConfig } from '../data/letterConfig';
import { EnvelopeIntro } from './EnvelopeIntro';
import { CoupleGallery } from './CoupleGallery';
import { PromisesSection } from './PromisesSection';
import { MusicClosingCard } from './MusicClosingCard';
import { GentleClosing } from './GentleClosing';

export const CartaExperience: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleEnvelopeOpened = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isOpened) {
    return <EnvelopeIntro onOpened={handleEnvelopeOpened} />;
  }

  return (
    <div className="px-3 py-8 sm:px-6 sm:py-14">
      <main className="paper-sheet animate-letter-in relative mx-auto max-w-2xl rounded-sm px-6 py-10 sm:px-12 sm:py-14">
        {/* Subtle fold crease line across the letter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[34%] h-px bg-gradient-to-r from-transparent via-ink/[0.06] to-transparent"
        />

        <div className="space-y-14">
          {/* Letter Header */}
          <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-5">
            <div>
              <p className="font-hand text-4xl text-wine sm:text-5xl">
                {letterConfig.herName},
              </p>
            </div>
            <p className="font-sans text-xs text-ink-soft">
              {letterConfig.subtitleDate}
            </p>
          </header>

          {/* Opening & Honest Apology */}
          <article className="space-y-5 text-base leading-[1.82] text-ink sm:text-[17px]">
            <p className="font-serif font-medium text-ink">
              {letterConfig.apology.greeting}
            </p>
            {letterConfig.apology.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <blockquote className="my-6 border-l-2 border-wine/60 pl-4 font-serif text-lg leading-relaxed text-ink italic sm:text-xl">
              “{letterConfig.apology.highlightQuote}”
            </blockquote>
          </article>

          {/* Taped Polaroid Couple Photos & Video */}
          <CoupleGallery
            title={letterConfig.coupleGallery.title}
            intro={letterConfig.coupleGallery.intro}
            photos={letterConfig.coupleGallery.photos}
            video={letterConfig.coupleGallery.video}
          />

          {/* Concrete Promises */}
          <PromisesSection
            title={letterConfig.promises.title}
            intro={letterConfig.promises.intro}
            items={letterConfig.promises.items}
          />

          {/* Song: Gone, Gone, Gone & Spider-Man */}
          <MusicClosingCard />

          {/* Zero-pressure closing */}
          <GentleClosing />
        </div>
      </main>
    </div>
  );
};
