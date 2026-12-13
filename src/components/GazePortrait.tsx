import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Eye geometry, in pixels of the source photo (public/media/profile.jpg, 480×480).
 * If you swap the photo, re-measure these: each eye's opening (an ellipse) and
 * its iris (a circle).
 */
const SOURCE_SIZE = 480;

interface EyeGeometry {
  /** Eye opening: centre and radii. Only this area is redrawn. */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Iris centre and radius. */
  ix: number;
  iy: number;
  ir: number;
}

const EYES: EyeGeometry[] = [
  { cx: 202, cy: 144, rx: 16, ry: 5.5, ix: 201.5, iy: 144, ir: 7.5 },
  { cx: 279.5, cy: 141.5, rx: 15.5, ry: 5.2, ix: 281, iy: 141.5, ir: 7.5 },
];

/** How far an iris can travel, in source pixels. */
const MAX_SHIFT_X = 5;
const MAX_SHIFT_Y = 1.5;
/** Cursor distance (screen px) at which the eyes reach full travel. */
const REACH_PX = 260;
/** Fraction of the remaining distance covered each frame (smoothing). */
const EASE = 0.18;

const pct = (v: number) => `${(v / SOURCE_SIZE) * 100}%`;

const eyeMid = {
  x: EYES.reduce((s, e) => s + e.ix, 0) / EYES.length / SOURCE_SIZE,
  y: EYES.reduce((s, e) => s + e.iy, 0) / EYES.length / SOURCE_SIZE,
};

function Eye({ eye, src }: { eye: EyeGeometry; src: string }) {
  const d = eye.ir * 2;
  const pad = 2.5;
  const irisStyle: CSSProperties = {
    left: pct(eye.ix - eye.ir),
    top: pct(eye.iy - eye.ir),
    width: pct(d),
    height: pct(d),
    backgroundImage: `url(${src})`,
    backgroundSize: `${(SOURCE_SIZE / d) * 100}%`,
    backgroundPosition: `${((eye.ix - eye.ir) / (SOURCE_SIZE - d)) * 100}% ${((eye.iy - eye.ir) / (SOURCE_SIZE - d)) * 100}%`,
    transform: `translate(calc(var(--gx, 0) * ${(MAX_SHIFT_X / d) * 100}%), calc(var(--gy, 0) * ${(MAX_SHIFT_Y / d) * 100}%))`,
  };
  const scleraStyle: CSSProperties = {
    left: pct(eye.ix - eye.ir - pad),
    top: pct(eye.iy - eye.ir - pad),
    width: pct(d + pad * 2),
    height: pct(d + pad * 2),
  };
  return (
    <div className="eye" style={{ clipPath: `ellipse(${pct(eye.rx)} ${pct(eye.ry)} at ${pct(eye.cx)} ${pct(eye.cy)})` }}>
      <span className="eye-sclera" style={scleraStyle} />
      <span className="eye-iris" style={irisStyle} />
    </div>
  );
}

interface GazePortraitProps {
  src: string;
  alt: string;
  className?: string;
}

/** Square portrait whose eyes follow the pointer. */
export function GazePortrait({ src, alt, className }: GazePortraitProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const tick = () => {
      x += (targetX - x) * EASE;
      y += (targetY - y) * EASE;
      el.style.setProperty('--gx', x.toFixed(3));
      el.style.setProperty('--gy', y.toFixed(3));
      const settled = Math.abs(targetX - x) < 0.002 && Math.abs(targetY - y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const lookAt = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * eyeMid.x);
      const dy = e.clientY - (r.top + r.height * eyeMid.y);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, dist / REACH_PX);
      targetX = (dx / dist) * reach;
      targetY = (dy / dist) * reach;
      run();
    };
    const lookAhead = () => {
      targetX = 0;
      targetY = 0;
      run();
    };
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
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={`portrait${className ? ` ${className}` : ''}`}>
      <img src={src} alt={alt} />
      <div aria-hidden="true">
        {EYES.map((eye) => (
          <Eye key={`${eye.cx}-${eye.cy}`} eye={eye} src={src} />
        ))}
      </div>
    </div>
  );
}
