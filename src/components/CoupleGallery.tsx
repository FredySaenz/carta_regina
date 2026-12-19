import React, { useEffect, useState } from 'react';
import { Expand, Film, X } from 'lucide-react';
import type { CouplePhoto, CoupleVideo } from '../data/letterConfig';
import { resolvePublicPath } from '../utils/assets';

interface CoupleGalleryProps {
  title: string;
  intro: string;
  photos: CouplePhoto[];
  video?: CoupleVideo;
}

export const CoupleGallery: React.FC<CoupleGalleryProps> = ({
  title,
  intro,
  photos,
  video,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<CouplePhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section className="space-y-8">
      <div className="space-y-2.5">
        <h2 className="font-hand text-3xl text-wine sm:text-4xl">{title}</h2>
        <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
          {intro}
        </p>
      </div>

      {/* Polaroid Photo Grid */}
      <div className="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2">
        {photos.map((photo, index) => {
          const tiltClass =
            index % 2 === 0 ? 'sm:-rotate-[1.6deg]' : 'sm:rotate-[1.5deg]';
          const tapeTilt = index % 2 === 0 ? '-rotate-2' : 'rotate-2';

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className={`group polaroid-frame ${tiltClass} relative flex cursor-pointer flex-col rounded-sm p-3 pb-5 text-left transition-all duration-300 hover:-translate-y-1 hover:rotate-0`}
            >
              {/* Masking tape strip */}
              <span
                aria-hidden="true"
                className={`washi-tape ${tapeTilt} pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rounded-[2px]`}
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1b1720]">
                <img
                  src={resolvePublicPath(photo.src)}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3.5 px-1">
                <p className="font-sans text-[11px] font-medium tracking-wide text-ink-soft/80 uppercase">
                  {photo.dateOrPlace}
                </p>
                <p className="mt-0.5 font-hand text-2xl leading-snug text-ink">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Featured Vertical Video Polaroid */}
      {video && (
        <div className="pt-4">
          <div className="polaroid-frame relative mx-auto max-w-[340px] rotate-[0.8deg] rounded-sm p-3.5 pb-5 transition-transform duration-300 hover:rotate-0">
            <span
              aria-hidden="true"
              className="washi-tape -rotate-1 pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-[2px]"
            />

            <div className="overflow-hidden rounded-[2px] bg-[#141118]">
              <video
                src={resolvePublicPath(video.src)}
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] max-h-[480px] w-full object-cover"
              />
            </div>

            <div className="mt-3.5 px-1">
              <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-wide text-ink-soft/80 uppercase">
                <Film className="h-3 w-3 text-wine" />
                <span>{video.label}</span>
              </p>
              <p className="mt-0.5 font-hand text-2xl leading-snug text-ink">
                {video.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="polaroid-frame animate-letter-in relative flex max-h-[90vh] w-full max-w-xl flex-col rounded-sm p-4 pb-6 sm:p-5 sm:pb-7"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Cerrar foto"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ink/80 text-paper transition hover:bg-wine"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex max-h-[68vh] items-center justify-center overflow-hidden bg-[#16131a]">
              <img
                src={resolvePublicPath(selectedPhoto.src)}
                alt={selectedPhoto.caption}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="font-sans text-xs font-medium tracking-wide text-ink-soft uppercase">
                {selectedPhoto.dateOrPlace}
              </p>
              <p className="mt-1 font-hand text-3xl text-ink">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
