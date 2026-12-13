import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { Icon } from './Icon';
import { MediaPreview } from './MediaPreview';

/** Position of a card relative to the active one: centre, right, left. */
const POSITIONS: CSSProperties[] = [
  { transform: 'translateX(0) rotate(0deg)', zIndex: 3 },
  { transform: 'translateX(280px) translateY(34px) rotate(7deg) scale(.9)', zIndex: 1, opacity: 0.85 },
  { transform: 'translateX(-280px) translateY(34px) rotate(-7deg) scale(.9)', zIndex: 1, opacity: 0.85 },
];

/** Fanned stack of featured project cards; side cards come forward on click. */
export function ProjectFan({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const count = projects.length;
  const go = (i: number) => setActive(((i % count) + count) % count);

  return (
    <>
      <div className="fanwrap">
        {projects.map((p, i) => {
          const rel = (i - active + count) % count;
          const side = rel !== 0;
          return (
            <article key={p.slug} className="fan" style={POSITIONS[rel] ?? POSITIONS[1]}>
              <MediaPreview className="fshot" title={p.title} shot={p.shot} label={p.shotLabel} video={p.video} />
              <div className="badges">
                <span className="bdg on">
                  <Icon name="award" size={13} /> {p.badge}
                </span>
                <span className="bdg">{p.kind}</span>
              </div>
              <div className="card-head">
                <span className="ic">
                  <img src={p.icon} alt="" width={26} height={26} />
                </span>
                <h3 className="mono card-title">{p.title}</h3>
              </div>
              <p className="card-desc">{p.summary}</p>
              <div className="card-actions">
                <Link to={`/projects/${p.slug}`} className="sb dk" tabIndex={side ? -1 : undefined}>
                  View details <span className="arr"><Icon name="arrowRight" /></span>
                </Link>
                {p.live && (
                  <a href={p.live} className="sb" target="_blank" rel="noreferrer" tabIndex={side ? -1 : undefined}>
                    Live site <span className="arr"><Icon name="arrowUpRight" /></span>
                  </a>
                )}
              </div>
              {side && (
                <button type="button" className="cover" onClick={() => go(i)} aria-label={`Show ${p.title}`} />
              )}
            </article>
          );
        })}
      </div>

      <div className="fan-controls">
        <button type="button" className="fbtn" onClick={() => go(active - 1)} aria-label="Previous project">
          <Icon name="chevronLeft" size={18} />
        </button>
        <div className="fdots">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              className={`fdot${i === active ? ' on' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show ${p.title}`}
              aria-current={i === active || undefined}
            />
          ))}
        </div>
        <button type="button" className="fbtn" onClick={() => go(active + 1)} aria-label="Next project">
          <Icon name="chevronRight" size={18} />
        </button>
      </div>
    </>
  );
}
