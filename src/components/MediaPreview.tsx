import { useRef, useState } from 'react';
import { Icon } from './Icon';

interface MediaPreviewProps {
  title: string;
  shot: string;
  label: string;
  video?: string;
  className: string;
  lazy?: boolean;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Screenshot that crossfades to a looping walkthrough video on hover. */
export function MediaPreview({ title, shot, label, video, className, lazy }: MediaPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v || prefersReducedMotion()) return;
    setPlaying(true);
    v.currentTime = 0;
    v.play().catch(() => setPlaying(false));
  };

  const stop = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <div className={`${className}${playing ? ' hov' : ''}`} onMouseEnter={start} onMouseLeave={stop}>
      <img src={shot} alt={`${title} preview`} loading={lazy ? 'lazy' : undefined} />
      {video && (
        <>
          <video
            ref={videoRef}
            className="pv"
            src={video}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${title} walkthrough`}
          />
          <span className="ptag">
            <Icon name="play" size={12} /> Hover to preview
          </span>
        </>
      )}
      <span className="slab">{label}</span>
    </div>
  );
}
