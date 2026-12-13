import { Link } from 'react-router-dom';
import { availability, links, site } from '../data/site';
import { NAV, useCurrentNav } from '../lib/nav';
import { startText } from './AvailabilityNote';
import { FacebookIcon, GitHubIcon, Icon } from './Icon';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

/**
 * Fixed left sidebar on wide screens: name, profile links, the page list
 * (an arrow marks where you are), then availability, the theme and sound
 * switches and the email address at the bottom.
 */
export function Sidebar() {
  const current = useCurrentNav();
  const when = availability ? startText(availability.from) : '';

  return (
    <aside className="side">
      <Link to="/" className="mono side-brand">
        {site.handle}
      </Link>

      <ul className="side-group" aria-label="Profiles">
        {links.github && (
          <li>
            <a href={links.github} target="_blank" rel="noreferrer" className="mono side-link">
              <GitHubIcon size={14} /> GitHub
            </a>
          </li>
        )}
        {links.facebook && (
          <li>
            <a href={links.facebook} target="_blank" rel="noreferrer" className="mono side-link">
              <FacebookIcon size={14} /> Facebook
            </a>
          </li>
        )}
        {links.email && (
          <li>
            <a href={links.email} className="mono side-link">
              <Icon name="mail" size={14} /> Email
            </a>
          </li>
        )}
      </ul>

      <ul className="side-group" aria-label="More">
        {NAV.filter((item) => item.icon).map((item) => {
          const on = item.label === current;
          return (
            <li key={item.label}>
              <Link to={item.to} className={`mono side-link${on ? ' on' : ''}`} aria-current={on ? 'page' : undefined}>
                <Icon name={item.icon!} size={14} /> {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <nav aria-label="Main" className="side-group side-nav">
        {NAV.filter((item) => !item.icon).map((item) => {
          const on = item.label === current;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`mono side-page${on ? ' on' : ''}`}
              aria-current={on ? 'location' : undefined}
            >
              <Icon name="arrowRight" size={12} className="icon side-arr" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="side-foot">
        {availability && (
          <p className="mono side-avail">
            <span className="side-dot" aria-hidden="true" />
            {availability.status}
            {when && <span className="side-when">{when}</span>}
          </p>
        )}

        <div className="side-tools">
          <ThemeToggle />
          <SoundToggle />
        </div>

        {links.email && (
          <div className="side-contact">
            <p>For OJT, work &amp; everything else, reach me at</p>
            <a href={links.email} className="mono side-email">
              <Icon name="mail" size={13} />
              {site.email}
            </a>
          </div>
        )}
      </div>
    </aside>
  );
}
