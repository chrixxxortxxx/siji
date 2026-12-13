import { useState, type FormEvent } from 'react';
import { signIn } from '../../lib/auth';
import { Icon } from '../Icon';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await signIn(email.trim(), password);
      // The page switches to the dashboard on its own once the session arrives.
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(/invalid login credentials/i.test(msg) ? 'Wrong email or password.' : msg || 'Could not sign in. Please try again.');
      setBusy(false);
    }
  };

  return (
    <form className="adm-card adm-narrow contact-form adm-login" onSubmit={onSubmit}>
      <p className="span-all muted-sm adm-login-note">
        <Icon name="lock" size={14} /> Owner sign-in: read consulting inquiries and messages, and edit your services.
      </p>
      <label className="span-all">
        Email
        <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="span-all">
        Password
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <div className="span-all form-foot">
        <button type="submit" className="btn btn-dark" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'} <span className="arr"><Icon name="arrowRight" /></span>
        </button>
        {error && (
          <span className="hint hint-err" role="alert">
            {error}
          </span>
        )}
      </div>
    </form>
  );
}
