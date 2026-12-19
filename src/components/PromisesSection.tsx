import React from 'react';
import type { ConcretePromise } from '../data/letterConfig';

interface PromisesSectionProps {
  title: string;
  intro: string;
  items: ConcretePromise[];
}

export const PromisesSection: React.FC<PromisesSectionProps> = ({
  title,
  intro,
  items,
}) => {
  return (
    <section className="rounded-xl border border-ink/10 bg-[#f4ebd9]/75 p-6 shadow-xs sm:p-8">
      <div className="space-y-2">
        <h2 className="font-hand text-3xl text-wine sm:text-4xl">{title}</h2>
        <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
          {intro}
        </p>
      </div>

      <ul className="mt-6 space-y-5">
        {items.map((item, idx) => (
          <li
            key={item.id}
            className="border-b border-ink/10 pb-5 last:border-b-0 last:pb-0"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-hand text-2xl font-bold text-wine">
                {idx + 1}.
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                  {item.detail}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
