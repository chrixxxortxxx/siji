import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

export function NotFound() {
  return (
    <main className="wrap not-found">
      <p className="mono muted-xs">404</p>
      <h1>Page not found</h1>
      <p className="muted">That page doesn't exist or has moved.</p>
      <Link to="/" className="btn">
        <Icon name="arrowLeft" /> Back home
      </Link>
    </main>
  );
}
