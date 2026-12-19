import React from 'react';
import { letterConfig } from '../data/letterConfig';

export const GentleClosing: React.FC = () => {
  const { closing, myName } = letterConfig;

  return (
    <section className="space-y-7">
      <div className="space-y-4">
        <h2 className="font-hand text-3xl text-wine sm:text-4xl">
          {closing.title}
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-ink sm:text-[17px]">
          {closing.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Handwritten signature & quiet P.S. */}
      <footer className="space-y-5 border-t border-ink/10 pt-6">
        <div className="text-right">
          <p className="font-serif text-sm text-ink-soft italic">
            {closing.signOff}
          </p>
          <p className="mt-1 font-hand text-4xl text-wine">{myName}</p>
        </div>

        {closing.postscript && (
          <p className="font-hand text-xl leading-snug text-ink-soft">
            {closing.postscript}
          </p>
        )}
      </footer>
    </section>
  );
};
