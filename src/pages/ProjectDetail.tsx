import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { TechList } from '../components/TechLogo';
import { findProject, projects, type DetailSection } from '../data/projects';
import { NotFound } from './NotFound';

function Section({ index, section }: { index: number; section: DetailSection }) {
  return (
    <section className="s">
      <span className="mono s-num">{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h2>{section.title}</h2>
        {section.body && (
          <p className={section.placeholder ? 'ph' : undefined} style={{ margin: section.code ? '0 0 12px' : 0 }}>
            {section.body}
          </p>
        )}
        {section.bullets && (
          <ul className="s-list">{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        )}
        {section.features && (
          <div className="features">{section.features.map((f) => <p key={f}>— {f}</p>)}</div>
        )}
        {section.code && <pre className="mono code">{section.code}</pre>}
        {section.screenshots && (
          <div className={`shots${section.screenshotLayout === 'phone' ? ' shots-phone' : ''}`}>
            {section.screenshots.map((s) => (
              <figure key={s.src + s.caption}>
                <a href={s.src} target="_blank" rel="noreferrer" aria-label={`${s.caption}, open full size`}>
                  <img src={s.src} alt={s.alt} loading="lazy" />
                </a>
                <figcaption className="mono">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length]!;
  const { detail } = project;

  const meta: { key: string; value: string; className?: string }[] = [
    { key: 'category', value: project.category },
    { key: 'status', value: detail?.statusLine ?? project.status, className: `status-text-${project.statusTone}` },
  ];
  if (detail) {
    meta.push({ key: 'role', value: detail.role, className: detail.role.startsWith('[') ? 'muted' : undefined });
  }

  return (
    <main className="wrap detail-page">
      <p className="mono crumbs">
        <Link to="/projects">projects</Link> / {project.num}-{project.slug}
      </p>

      <div className="detail-head">
        <div className="in detail-intro">
          <p className="mono muted-xs" style={{ fontSize: 13, marginBottom: 6 }}>{project.num}</p>
          <h1>{project.title}</h1>
          <p className="detail-lede">{project.description}</p>
          {project.live && (
            <a href={project.live} className="btn btn-dark" target="_blank" rel="noreferrer">
              Live site <span className="arr"><Icon name="arrowUpRight" /></span>
            </a>
          )}
        </div>
        <dl className="facts facts-sm">
          {meta.map(({ key, value, className }) => (
            <div key={key}>
              <dt className="mono">{key}</dt>
              <dd className={className}>{value}</dd>
            </div>
          ))}
          {project.tech.length > 0 && (
            <div>
              <dt className="mono">stack</dt>
              <dd className="mono stack"><TechList names={project.tech} /></dd>
            </div>
          )}
        </dl>
      </div>

      <img className="detail-hero" src={project.shot} alt={`${project.title} — ${project.shotLabel.toLowerCase()}`} />

      <div className="detail-body">
        {detail ? (
          detail.sections.map((s, i) => <Section key={s.title} index={i} section={s} />)
        ) : (
          <section className="s">
            <span className="mono s-num">01</span>
            <div>
              <h2>Overview</h2>
              <p className="ph" style={{ margin: 0 }}>[The full write-up for this project is still to come.]</p>
            </div>
          </section>
        )}
      </div>

      <nav className="detail-nav" aria-label="Project navigation">
        <Link to="/projects" className="back">
          <Icon name="arrowLeft" /> All projects
        </Link>
        <Link to={`/projects/${next.slug}`}>
          <span className="mono muted-xs">next · {next.num}</span>&nbsp; {next.title}{' '}
          <span className="arr"><Icon name="arrowRight" /></span>
        </Link>
      </nav>
    </main>
  );
}
