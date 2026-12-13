import { useEffect, useRef, type PointerEvent } from 'react';
import type { Screenshot } from '../data/projects';
import { Icon } from './Icon';

interface LightboxProps {
  shots: Screenshot[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-size screenshot viewer that stays on the page. Built on a modal
 * <dialog>, so the browser handles focus trapping, Esc to close and returning
 * focus to the thumbnail. Arrow keys and swipes move between screenshots;
 * clicking outside the image closes it.
 */
export function Lightbox({ shots, index, onIndex, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const shot = shots[index];
  const many = shots.length > 1;
  const go = (step: number) => onIndex((index + step + shots.length) % shots.length);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    // The page behind shouldn't scroll while the viewer is open.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    // No dialog.close() here: unmounting removes the dialog (ending the modal),
    // and close() would fire a 'close' event that unmounts it again under StrictMode.
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!shot) return null;

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') swipeStartX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    const start = swipeStartX.current;
    swipeStartX.current = null;
    if (start === null || !many) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={shot.caption}
      onClose={onClose}
      // A click on the dialog itself (not the image or buttons) is a click outside the picture.
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <figure className="lb-figure">
        <img key={shot.src} src={shot.src} alt={shot.alt} className="lb-img" draggable={false} />
        <figcaption className="mono lb-caption">
          <span className="lb-text">
            {shot.caption}
            {shot.note && <span className="lb-note">{shot.note}</span>}
          </span>
          {many && <span className="lb-count">{index + 1} / {shots.length}</span>}
        </figcaption>
      </figure>

      <button type="button" className="lb-btn lb-close" onClick={() => ref.current?.close()} aria-label="Close" autoFocus>
        <Icon name="close" size={20} />
      </button>
      {many && (
        <>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous screenshot">
            <Icon name="chevronLeft" size={22} />
          </button>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next screenshot">
            <Icon name="chevronRight" size={22} />
          </button>
        </>
      )}
    </dialog>
  );
}
