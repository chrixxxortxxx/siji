import type { CSSProperties } from 'react';
import { availability } from '../data/site';

/** "from January 2027" before that month starts, "available now" from then on. */
export function startText(from: string): string {
  const [year, month] = from.split('-').map(Number);
  if (!year || !month) return '';
  const start = new Date(year, month - 1, 1);
  if (Date.now() >= start.getTime()) return 'available now';
  return `from ${start.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
}

/** Green "open to …" pill with when and where beside it. Renders nothing when availability is null. */
export function AvailabilityNote({ className = '', style }: { className?: string; style?: CSSProperties }) {
  if (!availability) return null;
  const when = startText(availability.from);
  const details = [when, availability.where].filter(Boolean).join(' · ');

  return (
    <p className={`avail ${className}`.trim()} style={style}>
      <span className="avail-pill">{availability.status}</span>
      {details && <span className="avail-when">{details}</span>}
    </p>
  );
}
