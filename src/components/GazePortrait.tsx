import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../lib/theme';

/** One photo per direction, stored as `${basePath}/${direction}.webp`. */
export const GAZE_DIRECTIONS = [
  'center',
  'up',
  'up-right',
  'right',
  'down-right',
  'down',
  'down-left',
  'left',
  'up-left',
] as const;

export type GazeDirection = (typeof GAZE_DIRECTIONS)[number];

/** The 8 outer directions, clockwise from "right", 45° apart (screen y points down). */
const RING: GazeDirection[] = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];

/** Where the face sits in the photo, as fractions of its size: the head turns around this point. */
const FACE = { x: 0.5, y: 0.32 };
/** Within this fraction of the photo's width from the face, look straight ahead. */
const DEAD_ZONE = 0.24;

interface GazePortraitProps {
  /** Folder holding the 9 photos, e.g. "/media/gaze". */
  basePath: string;
  /** Same 9 photos made for a dark page (light dots), used in the dark theme. */
  darkBasePath?: string;
  alt: string;
  className?: string;
}

/** Portrait whose head turns toward the pointer by swapping between 9 photos. */
export function GazePortrait({ basePath, darkBasePath, alt, className }: GazePortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<GazeDirection>('center');
  const directionRef = useRef(direction);
  directionRef.current = direction;

  // On a theme switch keep showing the current set until the other set's photo
  // has loaded, so the portrait never blinks out.
  const theme = useTheme();
  const wanted = theme === 'dark' && darkBasePath ? darkBasePath : basePath;
  const [shownBase, setShownBase] = useState(wanted);
  useEffect(() => {
    if (wanted === shownBase) return;
    let cancelled = false;
    const show = () => {
      if (!cancelled) setShownBase(wanted);
    };
    const next = new Image();
    next.src = `${wanted}/${directionRef.current}.webp`;
    next.decode().then(show, show);
    return () => {
      cancelled = true;
    };
  }, [wanted, shownBase]);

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
          src={`${shownBase}/${d}.webp`}
          alt=""
          draggable={false}
          decoding="async"
          className={d === direction ? 'on' : undefined}
        />
      ))}
    </div>
  );
}
