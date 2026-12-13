import { useState, type FormEvent } from 'react';
import { saveContactMessage, supabase, type ContactMessage } from '../lib/supabase';
import { emailConfigured, site } from '../data/site';
import { Icon } from './Icon';

const EMPTY: ContactMessage = { name: '', email: '', subject: '', message: '' };

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Saves messages to Supabase when it's configured; otherwise falls back to
 * opening the visitor's mail app (if an email address is set in site.ts).
 */
export function ContactForm() {
  const [fields, setFields] = useState<ContactMessage>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');

  const canSend = supabase !== null || emailConfigured;

  const update = (key: keyof ContactMessage) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (supabase) {
      setStatus('sending');
      try {
        await saveContactMessage(fields);
        setFields(EMPTY);
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }

    if (emailConfigured) {
      const body = `${fields.message}\n\n— ${fields.name} (${fields.email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  const hint = (() => {
    switch (status) {
      case 'sending': return 'Sending…';
      case 'sent': return "Thanks — your message was sent. I'll get back to you soon.";
      case 'error': return 'Something went wrong. Please try again, or reach out by email.';
      default:
        if (supabase) return 'Your message goes straight to my inbox.';
        if (emailConfigured) return 'Opens your email app with this message.';
        return 'Sending is not set up yet.';
    }
  })();

  return (
    <form className="contact-form rv2" onSubmit={onSubmit}>
      <label>
        Name
        <input type="text" placeholder="Your name" required maxLength={120} value={fields.name} onChange={update('name')} />
      </label>
      <label>
        Email
        <input type="email" placeholder="you@example.com" required maxLength={254} value={fields.email} onChange={update('email')} />
      </label>
      <label className="span-all">
        Subject
        <input type="text" placeholder="What is this about?" maxLength={200} value={fields.subject} onChange={update('subject')} />
      </label>
      <label className="span-all">
        Message
        <textarea rows={5} placeholder="Write your message" required maxLength={5000} value={fields.message} onChange={update('message')} />
      </label>
      <div className="span-all form-foot">
        <button type="submit" className="btn btn-dark" disabled={!canSend || status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <span className="arr"><Icon name="arrowRight" /></span>
        </button>
        <span className={`hint${status === 'sent' ? ' hint-ok' : status === 'error' ? ' hint-err' : ''}`} role="status">
          {hint}
        </span>
      </div>
    </form>
  );
}
