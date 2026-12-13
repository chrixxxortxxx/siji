import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Inbox, type InboxItem } from '../components/admin/Inbox';
import { LoginForm } from '../components/admin/LoginForm';
import { ServicesEditor } from '../components/admin/ServicesEditor';
import { Icon } from '../components/Icon';
import { signOut, useIsAdmin, useSession } from '../lib/auth';
import { fetchInquiries, fetchMessages, type Inquiry, type Message } from '../lib/consulting';
import { supabase } from '../lib/supabase';

/** Keeps search engines out of /admin while it's open. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    const title = document.title;
    document.title = `Admin · ${title}`;
    return () => {
      meta.remove();
      document.title = title;
    };
  }, []);
}

export function Admin() {
  useNoIndex();
  const session = useSession();
  const isAdmin = useIsAdmin(session);

  let body;
  if (!supabase) body = <p className="muted">Supabase isn't set up for this copy of the site, so there's nothing to sign in to.</p>;
  else if (session === undefined || (session && isAdmin === undefined)) body = <p className="muted">Loading…</p>;
  else if (!session) body = <LoginForm />;
  else if (!isAdmin)
    body = (
      <div className="adm-card adm-narrow">
        <p>
          Signed in as <strong>{session.user.email}</strong>, but this account isn't an admin.
        </p>
        <button type="button" className="btn" onClick={signOut}>
          <Icon name="logOut" /> Sign out
        </button>
      </div>
    );
  else body = <Dashboard email={session.user.email ?? ''} />;

  return (
    <main className="wrap admin-page">
      <h1 className="mono page-title">admin</h1>
      {body}
    </main>
  );
}

type Tab = 'inquiries' | 'messages' | 'services';

const inquiryItem = (q: Inquiry): InboxItem => ({
  id: q.id,
  createdAt: q.created_at,
  name: q.name,
  email: q.email,
  read: q.read,
  title: q.service,
  facts: [
    ['Organization', q.organization],
    ['Budget', q.budget],
    ['Timeline', q.timeline],
  ],
  body: q.details,
});

const messageItem = (m: Message): InboxItem => ({
  id: m.id,
  createdAt: m.created_at,
  name: m.name,
  email: m.email,
  read: m.read,
  title: m.subject || '(no subject)',
  facts: [],
  body: m.message,
});

function Dashboard({ email }: { email: string }) {
  const [params, setParams] = useSearchParams();
  const tab: Tab = params.get('tab') === 'messages' ? 'messages' : params.get('tab') === 'services' ? 'services' : 'inquiries';
  const [inquiries, setInquiries] = useState<InboxItem[] | null>(null);
  const [messages, setMessages] = useState<InboxItem[] | null>(null);
  const [error, setError] = useState('');

  const loadInbox = useCallback(async () => {
    try {
      const [q, m] = await Promise.all([fetchInquiries(), fetchMessages()]);
      setInquiries(q.map(inquiryItem));
      setMessages(m.map(messageItem));
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the inbox.');
    }
  }, []);

  useEffect(() => {
    void loadInbox();
  }, [loadInbox]);

  const unread = (items: InboxItem[] | null) => items?.filter((i) => !i.read).length ?? 0;
  const tabs: { id: Tab; label: string; badge?: number }[] = [
    { id: 'inquiries', label: 'Inquiries', badge: unread(inquiries) },
    { id: 'messages', label: 'Messages', badge: unread(messages) },
    { id: 'services', label: 'Services' },
  ];

  return (
    <>
      <div className="adm-bar">
        <p className="muted-sm">
          Signed in as <strong className="adm-who">{email}</strong>
        </p>
        <div className="adm-bar-actions">
          <Link to="/consulting" className="btn">
            View Consulting page
          </Link>
          <button type="button" className="btn" onClick={signOut}>
            <Icon name="logOut" /> Sign out
          </button>
        </div>
      </div>

      <div className="adm-tabs" role="tablist" aria-label="Admin sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`mono adm-tab${tab === t.id ? ' on' : ''}`}
            onClick={() => setParams(t.id === 'inquiries' ? {} : { tab: t.id }, { replace: true })}
          >
            {t.label}
            {!!t.badge && <span className="adm-badge">{t.badge} new</span>}
          </button>
        ))}
      </div>

      {error && <p className="hint hint-err adm-error">{error}</p>}

      <div role="tabpanel">
        {tab === 'inquiries' && (
          <Inbox table="consulting_inquiries" items={inquiries} noun="inquiry" empty="No consulting inquiries yet." onChange={loadInbox} />
        )}
        {tab === 'messages' && (
          <Inbox table="contact_messages" items={messages} noun="message" empty="No contact messages yet." onChange={loadInbox} />
        )}
        {tab === 'services' && <ServicesEditor />}
      </div>
    </>
  );
}
