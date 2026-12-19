import React, { useRef, useState } from 'react';
import { ExternalLink, Pause, Play } from 'lucide-react';
import { letterConfig } from '../data/letterConfig';
import { resolvePublicPath } from '../utils/assets';

export const MusicClosingCard: React.FC = () => {
  const { musicSection } = letterConfig;
  const hasLocalAudio = Boolean(musicSection.localAudioSrc);

  const [showYoutubePlayer, setShowYoutubePlayer] = useState(false);
  const [isPlayingLocal, setIsPlayingLocal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatTime = (seconds: number): string => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleLocalAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingLocal) {
      audio.pause();
      setIsPlayingLocal(false);
    } else {
      void audio.play();
      setIsPlayingLocal(true);
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
    setCurrentTime(formatTime(audio.currentTime));
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setDuration(formatTime(audio.duration));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const nextPct = Number(e.target.value);
    audio.currentTime = (nextPct / 100) * audio.duration;
    setProgress(nextPct);
  };

  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${musicSection.youtubeVideoId}`;
  const youtubeEmbedUrl = `https://www.youtube-nocookie.com/embed/${musicSection.youtubeVideoId}?rel=0&autoplay=1`;

  return (
    <section className="space-y-6">
      <div className="space-y-2.5">
        <h2 className="font-hand text-3xl text-wine sm:text-4xl">
          {musicSection.title}
        </h2>
        <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
          {musicSection.spidermanNote}
        </p>
      </div>

      {/* Tactile mixtape / cassette note */}
      <div className="relative overflow-hidden rounded-xl border border-ink/15 bg-[#1e1923] p-6 text-[#f5ede0] shadow-lg sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="font-hand text-2xl text-[#e7bd79]">
              {musicSection.movieNote}
            </p>
            <h3 className="font-serif text-2xl font-medium text-[#faf4ea]">
              {musicSection.songTitle}
            </h3>
            <blockquote className="border-l-2 border-[#c95967] pl-3.5 font-serif text-sm leading-relaxed text-[#dfd3c4] italic sm:text-base">
              {musicSection.lyricExcerpt.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </blockquote>
          </div>

          {/* Small Spider-Man subtle badge/cassette spool graphic */}
          <div
            aria-hidden="true"
            className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#131018] sm:flex"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-12 w-12 text-[#c95967]/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <circle cx="32" cy="32" r="24" opacity="0.35" />
              <circle cx="32" cy="32" r="14" opacity="0.45" />
              <path d="M32 6v52M6 32h52M14 14l36 36M50 14L14 50" opacity="0.3" />
              <circle cx="32" cy="32" r="5" fill="#e7bd79" stroke="none" />
            </svg>
          </div>
        </div>

        {/* Audio or YouTube Controls */}
        <div className="mt-6">
          {hasLocalAudio ? (
            <div className="space-y-2 rounded-lg bg-black/25 p-3.5">
              <audio
                ref={audioRef}
                src={resolvePublicPath(musicSection.localAudioSrc)}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlayingLocal(false)}
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleLocalAudio}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#b43c4c] text-white transition hover:bg-[#9d3240]"
                  aria-label={isPlayingLocal ? 'Pausar canción' : 'Reproducir canción'}
                >
                  {isPlayingLocal ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" />
                  )}
                </button>
                <div className="flex-1 space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={progress}
                    onChange={handleSeek}
                    aria-label="Progreso de la canción"
                    className="h-1.5 w-full cursor-pointer accent-[#c95967]"
                  />
                  <div className="flex justify-between font-sans text-[11px] text-[#c8bba9]">
                    <span>{currentTime}</span>
                    <span>{duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowYoutubePlayer((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#9d3240] px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-[#faf4ea] transition hover:bg-[#b43c4c]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>
                  {showYoutubePlayer ? 'Ocultar video' : 'Ponle play aquí'}
                </span>
              </button>

              <a
                href={youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs text-[#d6c9b8] underline decoration-white/25 underline-offset-4 transition hover:text-white"
              >
                <span>Ver en YouTube</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>

        {!hasLocalAudio && showYoutubePlayer && (
          <div className="animate-letter-in mt-5 overflow-hidden rounded-lg border border-white/10 bg-black">
            <div className="aspect-video w-full">
              <iframe
                src={youtubeEmbedUrl}
                title={musicSection.songTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
