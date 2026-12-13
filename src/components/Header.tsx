import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { links, site } from '../data/site';
import { NAV, useCurrentNav } from '../lib/nav';
import { FacebookIcon, GitHubIcon, Icon } from './Icon';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

/** Top bar for tablets and phones; wide screens get the Sidebar instead. */
export function Header() {
  const { pathname, hash } = useLocation();
  const current = useCurrentNav();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="site-header">
      <nav className="wrap nav" aria-label="Main">
        <Link to="/" className="mono brand">
          {site.handle}
        </Link>

        <div className="nav-end">
          <div className="nav-links">
            {NAV.filter((item) => !item.sidebarOnly).map((item) => (
              <NavLink key={item.label} to={item.to} className={() => `nl${item.label === current ? ' on' : ''}`}>
                {item.label}
              </NavLink>
            ))}
            <span className="nav-sep" aria-hidden="true" />
            <a href={links.github ?? '#'} aria-label="GitHub" className="soc">
              <GitHubIcon />
            </a>
            <a href={links.facebook ?? '#'} aria-label="Facebook" className="soc">
              <FacebookIcon />
            </a>
          </div>

          <div className="nav-tools">
            <SoundToggle />
            <ThemeToggle />
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`menu${open ? ' open' : ''}`}>
        <nav aria-label="Main (mobile)">
          <div className="menu-inner">
            {NAV.map((item) => (
              <Link key={item.label} to={item.to} className={item.label === current ? 'on' : undefined}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
