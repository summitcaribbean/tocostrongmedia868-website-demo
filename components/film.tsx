'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { Film } from '@/content/media';

export function FilmPlayer({ film, title, background = false }: { film: Film; title: string; background?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [status, setStatus] = useState('');
  const userPaused = useRef(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || document.hidden) element.pause();
      else if (background && !preference.matches && !userPaused.current) void element.play().catch(() => {});
    }, { threshold: 0.25 });
    const pauseWhenHidden = () => { if (document.hidden) element.pause(); };
    const respectPreference = () => { if (preference.matches && background) element.pause(); };
    observer.observe(element);
    document.addEventListener('visibilitychange', pauseWhenHidden);
    preference.addEventListener('change', respectPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', pauseWhenHidden);
      preference.removeEventListener('change', respectPreference);
    };
  }, [background]);

  async function togglePlayback() {
    const element = video.current;
    if (!element) return;
    userPaused.current = !element.paused;
    if (!element.paused) { element.pause(); return; }
    try { await element.play(); } catch { setStatus('Playback is unavailable.'); }
  }

  return <div className={background ? 'film-player film-background' : 'film-player'}>
    <video ref={video} aria-label={title} controls={!background} playsInline muted={muted} loop={background}
      preload="none" poster={film.poster.src}
      onPlay={() => { setPlaying(true); setStatus(''); }} onPause={() => setPlaying(false)}
      onWaiting={() => setStatus('Loading video…')} onPlaying={() => setStatus('')}
      onError={() => setStatus('Playback is unavailable.')}
      onVolumeChange={(event) => setMuted(event.currentTarget.muted)}>
      {film.mobileMp4 && <source src={film.mobileMp4} media="(max-width: 650px)" type="video/mp4" />}
      {film.webm && <source src={film.webm} type="video/webm" />}
      <source src={film.mp4} type="video/mp4" />
      {film.captions && <track src={film.captions} kind="captions" srcLang="en" label="English" />}
      Video playback is unavailable in this browser.
    </video>
    {background && <div className="film-controls">
      <button className="icon-button" type="button" onClick={togglePlayback} aria-label={playing ? 'Pause hero video' : 'Play hero video'}>
        {playing ? <Pause size={19} /> : <Play size={19} />}
      </button>
      {film.hasAudio && <button className="icon-button" type="button" aria-label={muted ? 'Unmute hero video' : 'Mute hero video'}
        onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={19} /> : <Volume2 size={19} />}</button>}
    </div>}
    {status && <p className="film-status" role="status">{status}</p>}
  </div>;
}
