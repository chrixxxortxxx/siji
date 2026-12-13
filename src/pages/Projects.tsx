import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MediaPreview } from '../components/MediaPreview';
import { TechList } from '../components/TechLogo';
import { categoryFilters, projects, type Category } from '../data/projects';

type Filter = Category | 'all';

const countFor = (f: Filter) => (f === 'all' ? projects.length : projects.filter((p) => p.cats.includes(f)).length);

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  // Bumped on every filter change so the cards replay their entrance animation.
  const [round, setRound] = useState(0);

  const shown = useMemo(
    () => projects.filter((p) => filter === 'all' || p.cats.includes(filter)),
    [filter],
  );

  const pick = (f: Filter) => {
    setFilter(f);
    setRound((r) => r + 1);
  };

  return (
    <main className="wrap projects-page">
      <h1 className="mono page-title">projects</h1>
      <p className="muted page-intro">
        Everything I've built or am building — finished applications, school work, prototypes and concepts. Each one is
        labeled with its real status.
      </p>

      <div role="tablist" aria-label="Filter projects" className="tabs">
        {categoryFilters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className={`tab${filter === id ? ' on' : ''}`}
            onClick={() => pick(id)}
          >
            {label} <span className="mono tab-count">{countFor(id)}</span>
          </button>
        ))}
      </div>
      <p className="mono muted-xs" style={{ margin: '16px 0 0' }} aria-live="polite">
        Showing {shown.length} of {projects.length} projects
      </p>

      <div className="project-list">
        {shown.map((p, i) => (
          <article
            key={`${round}-${p.slug}`}
            className="card art"
            style={{ animationName: round % 2 ? 'riseB' : 'riseA', animationDelay: `${i * 0.07}s` }}
          >
            <div className="card-grid">
              <span className="ic ic-lg">
                <img src={p.icon} alt="" width={30} height={30} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="badges">
                  <span className="bdg on"><Icon name="award" size={13} /> {p.badge}</span>
                  <span className="bdg">{p.kind}</span>
                  <span className={`bdg status-${p.statusTone}`}>{p.status}</span>
                </div>
                <h2 className="mono ttl card-title-lg">{p.title}</h2>
                <p className="card-desc" style={{ maxWidth: 600 }}>{p.description}</p>
                <div className="card-actions">
                  <Link to={`/projects/${p.slug}`} className="sb dk">
                    View details <span className="arr"><Icon name="arrowRight" /></span>
                  </Link>
                  {p.live && (
                    <a href={p.live} className="sb" target="_blank" rel="noreferrer">
                      Live demo <span className="arr"><Icon name="arrowUpRight" /></span>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <MediaPreview className="shotw" title={p.title} shot={p.shot} label={p.shotLabel} video={p.video} lazy />
            {p.tech.length > 0 && (
              <div className="mono tech">
                <span className="tech-label">BUILT WITH</span>
                <TechList names={p.tech} />
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
