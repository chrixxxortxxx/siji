import { useEffect, useRef, useState, type CSSProperties } from 'react';

/** One photo per pose, stored as `${basePath}/${direction}.webp`. */
export const GAZE_DIRECTIONS = ['center', 'up', 'up-right', 'right', 'down-right', 'down', 'down-left', 'left', 'up-left'] as const;

export type GazeDirection = (typeof GAZE_DIRECTIONS)[number];

/**
 * Pose for each of the 8 directions around the face, clockwise from "right",
 * 45° apart (screen y points down), so every direction gets its own photo.
 * (down-left / down-right are the "left" / "right" photos with the head tipped
 * down by a warp, since the AI image tool couldn't generate them.)
 */
const RING: GazeDirection[] = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];

/** Where the face sits in the photo, as fractions of its size: the head turns around this point. */
const FACE = { x: 0.5, y: 0.32 };
/** Within this fraction of the photo's width from the face, look straight ahead. */
const DEAD_ZONE = 0.24;

interface GazePortraitProps {
  /** Folder holding one photo per pose, e.g. "/media/gaze". */
  basePath: string;
  /**
   * Folder of matching silhouettes (white, same names). The dark theme uses them
   * to put a light backing behind the person only, so the black dots stay visible.
   */
  maskPath?: string;
  alt: string;
  className?: string;
}

/** Portrait whose head turns toward the pointer by swapping between photos of each pose. */
export function GazePortrait({ basePath, maskPath, alt, className }: GazePortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<GazeDirection>('center');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const lookAt = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * FACE.x);
      const dy = e.clientY - (r.top + r.height * FACE.y);
      if (Math.hypot(dx, dy) < r.width * DEAD_ZONE) {
        setDirection('center');
        return;
      }
      const sector = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
      setDirection(RING[(sector + 8) % 8] ?? 'center');
    };
    const lookAhead = () => setDirection('center');
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) lookAhead(); // pointer left the window
    };

    window.addEventListener('pointermove', lookAt, { passive: true });
    window.addEventListener('pointerdown', lookAt, { passive: true });
    document.addEventListener('mouseout', onMouseOut);
    window.addEventListener('blur', lookAhead);
    return () => {
      window.removeEventListener('pointermove', lookAt);
      window.removeEventListener('pointerdown', lookAt);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('blur', lookAhead);
    };
  }, []);

  return (
    <div ref={ref} className={`portrait${className ? ` ${className}` : ''}`} role="img" aria-label={alt}>
      {/* All photos stay mounted so they are loaded before the first turn. */}
      {GAZE_DIRECTIONS.map((d) => (
        <img
          key={d}
          src={`${basePath}/${d}.webp`}
          alt=""
          draggable={false}
          decoding="async"
          className={d === direction ? 'on' : undefined}
          style={maskPath ? ({ '--silhouette': `url("${maskPath}/${d}.webp")` } as CSSProperties) : undefined}
        />
      ))}
    </div>
  );
}
