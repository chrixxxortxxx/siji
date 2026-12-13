import { Link } from 'react-router-dom';
import { links, site } from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.location} · Designed and developed with care.</p>
        </div>
        <div className="mono footer-links">
          <Link to="/#about" className="nl">About</Link>
          <Link to="/projects" className="nl">Projects</Link>
          <a href={links.github ?? '#'} className="nl">GitHub</a>
          <a href={links.facebook ?? '#'} className="nl">Facebook</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
