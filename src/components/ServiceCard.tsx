import type { CSSProperties } from 'react';
import { serviceIcon, type ConsultingService } from '../data/consulting';
import { Icon } from './Icon';

type CardContent = Pick<ConsultingService, 'title' | 'icon' | 'price' | 'summary' | 'points'>;

/** One consulting service card (an <li>, so put it in a .svc-grid list). Also the live preview in /admin. */
export function ServiceCard({ service: s, className = '', style }: { service: CardContent; className?: string; style?: CSSProperties }) {
  return (
    <li className={`svc ${className}`.trim()} style={style}>
      <span className="svc-dots" aria-hidden="true" />
      <Icon name={serviceIcon(s.icon)} size={112} strokeWidth={1.25} className="icon svc-bg" />
      <div className="svc-body">
        <div className="svc-head">
          <h2 className="svc-title">{s.title || 'Untitled service'}</h2>
          <span className="mono svc-price">{s.price?.trim() || 'Ask for a quote'}</span>
        </div>
        <p className="svc-sum">{s.summary}</p>
        {s.points.some((p) => p.trim()) && (
          <ul className="svc-points">
            {s.points
              .filter((p) => p.trim())
              .map((p, i) => (
                <li key={i}>
                  <Icon name="check" size={13} /> {p}
                </li>
              ))}
          </ul>
        )}
      </div>
    </li>
  );
}
