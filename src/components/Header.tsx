import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { links, site } from '../data/site';
import { GitHubIcon, Icon, LinkedInIcon } from './Icon';

interface NavItem {
  label: string;
  to: string;
  /** Which page/section marks this item as current. */
  match: (path: string, hash: string) => boolean;
}

const NAV: NavItem[] = [
  { label: 'Home', to: '/', match: (p, h) => p === '/' && (h === '' || h === '#home') },
  { label: 'About', to: '/#about', match: (p, h) => p === '/' && h === '#about' },
  { label: 'Projects', to: '/projects', match: (p) => p.startsWith('/projects') },
  { label: 'Experience', to: '/#experience', match: (p, h) => p === '/' && h === '#experience' },
  { label: 'Contact', to: '/#contact', match: (p, h) => p === '/' && h === '#contact' },
];

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="site-header">
      <nav className="wrap nav" aria-label="Main">
        <Link to="/" className="mono brand">
          {site.handle}
        </Link>

        <div className="nav-links">
          {NAV.map((item) => (
            <NavLink key={item.label} to={item.to} className={() => `nl${item.match(pathname, hash) ? ' on' : ''}`}>
              {item.label}
            </NavLink>
          ))}
          <span className="nav-sep" aria-hidden="true" />
          <a href={links.github ?? '#'} aria-label="GitHub" className="soc">
            <GitHubIcon />
          </a>
          <a href={links.linkedin ?? '#'} aria-label="LinkedIn" className="soc">
            <LinkedInIcon />
          </a>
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
      </nav>

      <div id="mobile-menu" className={`menu${open ? ' open' : ''}`}>
        <nav aria-label="Main (mobile)">
          <div className="menu-inner">
            {NAV.map((item) => (
              <Link key={item.label} to={item.to} className={item.match(pathname, hash) ? 'on' : undefined}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
