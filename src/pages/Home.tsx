import { Link } from 'react-router-dom';
import { AvailabilityNote } from '../components/AvailabilityNote';
import { CertWall } from '../components/CertWall';
import { ContactForm } from '../components/ContactForm';
import { GazePortrait } from '../components/GazePortrait';
import { FacebookIcon, GitHubIcon, Icon } from '../components/Icon';
import { ProjectFan } from '../components/ProjectFan';
import { SkillsStrip } from '../components/SkillsStrip';
import { featuredCertifications } from '../data/certifications';
import { projects } from '../data/projects';
import { experience, itSupportSkills, links, site } from '../data/site';

const featured = projects.filter((p) => p.featured);

const aboutFacts: [string, string][] = [
  ['name', site.name],
  ['location', site.location],
  ['education', 'BS Information Technology'],
  ['institution', site.school],
  ['status', 'Still studying'],
  ['interest', 'IT Support / Software Development'],
];

function AnimatedBackdrop() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="grid" />
      <div className="ln" style={{ top: 140 }} />
      <div className="ln" style={{ top: 520, animationDelay: '-14s', animationDuration: '36s' }} />
      <div className="pt" style={{ top: 120, left: '12%' }} />
      <div className="pt" style={{ top: 300, left: '84%', animationDelay: '-5s' }} />
      <div className="pt" style={{ top: 460, left: '22%', animationDelay: '-9s' }} />
      <div className="pt" style={{ top: 220, left: '66%', animationDelay: '-3s', animationDuration: '20s' }} />
      <div className="par">
        <div className="geo" style={{ top: 96, right: '9%', width: 120, height: 120, borderRadius: '50%' }} />
        <div className="geo" style={{ top: 420, left: '6%', width: 64, height: 64, animationDuration: '80s' }} />
        <div className="geo" style={{ top: 640, right: '16%', width: 36, height: 36, animationDirection: 'reverse' }} />
      </div>
    </div>
  );
}

export function Home() {
  return (
    <div className="home">
      <AnimatedBackdrop />

      <div className="home-content">
        <section id="home" className="wrap hero">
          <div className="hero-photo-wrap">
            <GazePortrait className="pop hero-photo" basePath={site.gazePhotos} maskPath={site.gazeMasks} alt={site.name} />
          </div>
          <div className="hero-text">
            <AvailabilityNote className="in" style={{ animationDelay: '.1s' }} />
            <p className="lab in" style={{ animationDelay: '.15s' }}>{site.tagline}</p>
            <h1 className="in" style={{ animationDelay: '.25s' }}>{site.name}</h1>
            <p className="hero-role in" style={{ animationDelay: '.4s' }}>{site.role}</p>
            <p className="hero-bio in" style={{ animationDelay: '.55s' }}>
              I'm an Information Technology student interested in software development, IT support, and practical
              technology solutions. I enjoy building applications, exploring different technologies, solving technical
              problems, and documenting what I learn along the way.
            </p>
            <div className="mono hero-meta in" style={{ animationDelay: '.75s' }}>
              <div className="hero-meta-row">
                <span><Icon name="mapPin" size={14} />{site.location}</span>
                <span><Icon name="graduationCap" size={14} />{site.school}</span>
              </div>
              <div className="hero-meta-row">
                <a href={links.email ?? '#'} className="soc"><Icon name="mail" size={14} />{site.email}</a>
                <a href={links.github ?? '#'} className="soc" aria-label="GitHub"><GitHubIcon size={15} /><span className="soc-label">GitHub</span></a>
                <a href={links.facebook ?? '#'} className="soc" aria-label="Facebook"><FacebookIcon size={15} /><span className="soc-label">Facebook</span></a>
              </div>
            </div>
            <div className="hero-actions in" style={{ animationDelay: '.85s' }}>
              <Link to="/projects" className="btn btn-dark">
                View Projects <span className="arr"><Icon name="arrowRight" /></span>
              </Link>
              <a href={site.resumeUrl} className="btn" download>
                Download Resume <span className="mono pdf">PDF</span>
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="sec">
          <div className="wrap about">
            <div className="rv about-text">
              <p className="lab">01 / About</p>
              <h2 className="h2">A bit about me</h2>
              <p>
                I'm currently studying BS Information Technology at {site.school}. Most of my interest sits between two
                things: helping people with their computers, and building software.
              </p>
              <p>
                As a student assistant I help students, faculty, and staff with technical concerns — hardware, software,
                and the everyday problems that come up in computer labs and offices.
              </p>
              <p>
                On the development side I like building web and mobile apps, trying new technologies, and experimenting
                with side projects.
              </p>
            </div>
            <dl className="rv2 facts">
              {aboutFacts.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="sec">
          <div className="wrap">
            <div className="rv">
              <p className="lab">02 / Experience</p>
              <h2 className="h2">Experience</h2>
            </div>
            <div className="xp-timeline">
            <ol className="xp-list">
              {experience.map((x) => (
                <li key={x.title} className={`xp rv${x.current ? ' current' : ''}`}>
                  <div className="xp-when">
                    <p className="mono xp-years">
                      <time>{x.start}</time>
                      {x.end && (
                        <>
                          <span className="xp-dash" aria-hidden="true">–</span>
                          <span className="sr-only"> to </span>
                          <time>{x.end}</time>
                        </>
                      )}
                    </p>
                    <p className="mono xp-area">{x.area}</p>
                  </div>
                  <span className="xp-dot" aria-hidden="true" />
                  <div className="xp-body">
                    <h3>
                      {x.title}
                      {x.current && <span className="xp-now">Current</span>}
                    </h3>
                    <p className="xp-org">{x.org}</p>
                    <ul>
                      {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="wrap rv">
            <p className="lab">03 / Skills</p>
            <h2 className="h2" style={{ marginBottom: 8 }}>Technical skills</h2>
            <p className="muted-sm">Hover a logo to pause the strip and see its name.</p>
          </div>
          <SkillsStrip />
          <div className="wrap rv" style={{ marginTop: 24 }}>
            <p className="mono muted-xs" style={{ marginBottom: 14 }}>it-support/</p>
            <ul className="checklist">
              {itSupportSkills.map((s) => (
                <li key={s}><Icon name="check" />&nbsp; {s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="certifications" className="sec">
          <div className="wrap">
            <div className="rv section-head">
              <div>
                <p className="lab">04 / Certifications</p>
                <h2 className="h2" style={{ marginBottom: 8 }}>Certifications</h2>
                <p className="muted-sm cert-intro">The latest few. Click a card to view the certificate.</p>
              </div>
              <Link to="/certifications" className="lnk mono">
                ALL CERTIFICATIONS <span className="arr"><Icon name="arrowRight" /></span>
              </Link>
            </div>
            <CertWall certs={featuredCertifications} centered />
          </div>
        </section>

        <section id="projects" className="sec">
          <div className="wrap">
            <div className="rv section-bar">
              <p className="mono section-kicker">05 — projects</p>
              <Link to="/projects" className="lnk mono">
                ALL PROJECTS <span className="arr"><Icon name="arrowRight" /></span>
              </Link>
            </div>
            <ProjectFan projects={featured} />
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap contact">
            <div className="rv contact-text">
              <p className="lab">06 / Contact</p>
              <h2 className="h2" style={{ marginBottom: 16 }}>Get in touch</h2>
              <p className="muted" style={{ marginBottom: 16 }}>
                Have a project, opportunity, or technical idea? Feel free to reach out.
              </p>
              <AvailabilityNote className="rv2" style={{ marginBottom: 28 }} />
              <ul className="mono contact-list">
                <li className="rv2"><a href={links.email ?? '#'} className="soc">email&nbsp;&nbsp;&nbsp;&nbsp;{site.email}</a></li>
                <li className="rv2"><a href={links.github ?? '#'} className="soc">github&nbsp;&nbsp;&nbsp;github.com/{site.githubUser}</a></li>
                <li className="rv2"><a href={links.facebook ?? '#'} className="soc">facebook facebook.com/{site.facebookUser}</a></li>
                <li className="rv2">location {site.location}</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}
