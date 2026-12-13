import { useState } from 'react';
import { deleteFromInbox, setRead, type InboxTable } from '../../lib/consulting';
import { Icon } from '../Icon';

export interface InboxItem {
  id: number;
  createdAt: string;
  name: string;
  email: string;
  read: boolean;
  /** The service (inquiries) or subject (messages). */
  title: string;
  /** Label/value pairs; empty values are skipped. */
  facts: [string, string][];
  body: string;
}

const when = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

interface InboxProps {
  table: InboxTable;
  items: InboxItem[] | null;
  /** "inquiry" / "message", for button labels and the delete prompt. */
  noun: string;
  empty: string;
  /** Reload after a change. */
  onChange: () => Promise<void>;
}

/** Newest first; unread ones are marked. Reply opens your mail app, addressed to the sender. */
export function Inbox({ table, items, noun, empty, onChange }: InboxProps) {
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState('');

  if (items === null) return <p className="muted-sm">Loading…</p>;
  if (!items.length) return <p className="adm-empty muted-sm">{empty}</p>;

  const run = async (id: number, action: () => Promise<void>) => {
    setBusy(id);
    setError('');
    try {
      await action();
      await onChange();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      {error && <p className="hint hint-err adm-error">{error}</p>}
      <ul className="adm-inbox">
        {items.map((item) => {
          const facts = item.facts.filter(([, v]) => v);
          return (
            <li key={item.id} className={`adm-card adm-msg${item.read ? '' : ' unread'}`}>
              <div className="adm-msg-head">
                <div>
                  <p className="adm-msg-from">
                    {!item.read && <span className="adm-dot" aria-label="New" />}
                    <strong>{item.name}</strong>{' '}
                    <a href={`mailto:${item.email}`} className="mono adm-msg-email">
                      {item.email}
                    </a>
                  </p>
                  <p className="adm-msg-title">{item.title}</p>
                </div>
                <time className="mono adm-msg-time" dateTime={item.createdAt}>
                  {when(item.createdAt)}
                </time>
              </div>
              {facts.length > 0 && (
                <dl className="adm-facts">
                  {facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="adm-msg-body">{item.body}</p>
              <div className="adm-actions">
                <a className="btn btn-dark" href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.title}`)}`}>
                  <Icon name="mail" /> Reply
                </a>
                <button type="button" className="btn" disabled={busy === item.id} onClick={() => run(item.id, () => setRead(table, item.id, !item.read))}>
                  {item.read ? 'Mark as unread' : 'Mark as read'}
                </button>
                <button
                  type="button"
                  className="btn adm-danger"
                  disabled={busy === item.id}
                  onClick={() => {
                    if (window.confirm(`Delete this ${noun} from ${item.name}? This can't be undone.`)) {
                      void run(item.id, () => deleteFromInbox(table, item.id));
                    }
                  }}
                >
                  <Icon name="trash" /> Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
