'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';

export default function Sierras() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    // The file is only requested the first time it is needed.
    if (!video.src) {
      const mobile = window.matchMedia('(max-width: 768px)').matches;
      video.src = mobile ? '/videos/sierras-mobile.mp4' : '/videos/sierras.mp4';
    }
    video.play().catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) pausedByUser.current = true;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByUser.current) play();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    pausedByUser.current = playing;
    if (playing) videoRef.current?.pause();
    else play();
  };

  return (
    <section
      aria-labelledby="sierras-titulo"
      className="relative flex min-h-[80svh] items-end overflow-hidden bg-[var(--deep)] md:min-h-[calc(100svh-var(--header-h))]"
    >
      <Image src="/videos/sierras.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,10,7,0.25)_0%,rgba(8,10,7,0)_35%,rgba(8,10,7,0.85)_100%)]" />
      <div className="container relative flex items-end justify-between gap-6 px-4 pb-10 md:pb-16">
        <div>
          <h2
            id="sierras-titulo"
            className="text-[clamp(2.5rem,8.5vw,8rem)] font-bold leading-[1.08] tracking-[-0.06em] text-[var(--primary)]"
          >
            Sierras, fernet
            <br />y startups
          </h2>
          <p className="mt-5 text-lg font-medium text-[var(--fg)] md:text-2xl">Así se construye en Córdoba.</p>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pausar video' : 'Reproducir video'}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-primary-muted bg-[color-mix(in_srgb,var(--bg)_60%,transparent)] text-[var(--primary)] transition-colors hover:bg-[var(--deep)]"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>
    </section>
  );
}
