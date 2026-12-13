import { useState, type ChangeEvent, type FormEvent } from 'react';
import { emailConfigured, links, site } from '../data/site';
import { budgetOptions } from '../data/consulting';
import { sendInquiry } from '../lib/consulting';
import { supabase } from '../lib/supabase';
import { Icon } from './Icon';

interface Fields {
  name: string;
  email: string;
  org: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: string;
}

const EMPTY: Fields = { name: '', email: '', org: '', service: '', budget: '', timeline: '', details: '', website: '' };

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Consulting inquiry, saved to Supabase (consulting_inquiries) and read at /admin.
 * Without Supabase it opens the visitor's mail app instead.
 */
export function InquiryForm({ services }: { services: string[] }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const canSend = supabase !== null || emailConfigured;

  const update = (key: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    // A bot filled in the hidden field: act as if it worked, save nothing.
    if (fields.website) {
      setFields(EMPTY);
      setStatus('sent');
      return;
    }

    if (supabase) {
      setStatus('sending');
      try {
        await sendInquiry({
          name: fields.name.trim(),
          email: fields.email.trim(),
          organization: fields.org.trim(),
          service: fields.service,
          budget: fields.budget,
          timeline: fields.timeline.trim(),
          details: fields.details.trim(),
        });
        setFields(EMPTY);
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }

    const subject = `Consulting inquiry: ${fields.service}`;
    const facts = [
      ['Service', fields.service],
      ['Organization', fields.org],
      ['Budget', fields.budget],
      ['Timeline', fields.timeline],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    const message = `${facts}\n\n${fields.details}`;

    if (emailConfigured) {
      const body = `${message}\n\n— ${fields.name} (${fields.email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  const hint = (() => {
    switch (status) {
      case 'sending': return 'Sending…';
      case 'sent': return "Thanks — your inquiry was sent. I'll reply by email.";
      case 'error': return 'Something went wrong. Please try again, or email me instead.';
      default:
        if (supabase) return 'Your inquiry is sent straight to me.';
        if (emailConfigured) return 'Opens your email app with this inquiry.';
        return 'Sending is not set up yet.';
    }
  })();

  return (
    <section id="inquiry" className="inq rv">
      <div className="inq-head">
        <div>
          <p className="mono inq-kicker">Consulting inquiry</p>
          <h2 className="mono inq-title">tell me about it</h2>
          <p className="inq-lede">
            Tell me what you need and I'll reply by email with next steps. Details like the device, the problem or the pages
            you want help me give you a useful answer sooner.
          </p>
        </div>
        <Icon name="mail" size={28} className="icon inq-icon" />
      </div>

      <form className="contact-form inq-form" onSubmit={onSubmit}>
        <div className="hp" aria-hidden="true">
          <label>
            Leave this field empty
            <input type="text" tabIndex={-1} autoComplete="off" value={fields.website} onChange={update('website')} />
          </label>
        </div>
        <label>
          <span>
            Name <span className="req" aria-hidden="true">*</span>
          </span>
          <input type="text" required maxLength={120} autoComplete="name" value={fields.name} onChange={update('name')} />
        </label>
        <label>
          <span>
            Email <span className="req" aria-hidden="true">*</span>
          </span>
          <input type="email" required maxLength={254} autoComplete="email" value={fields.email} onChange={update('email')} />
        </label>
        <label>
          Organization / business
          <input type="text" maxLength={120} autoComplete="organization" placeholder="Optional" value={fields.org} onChange={update('org')} />
        </label>
        <label>
          <span>
            What can I help with? <span className="req" aria-hidden="true">*</span>
          </span>
          <select required value={fields.service} onChange={update('service')}>
            <option value="" disabled>
              Choose one
            </option>
            {services.map((title) => (
              <option key={title}>{title}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label>
          Budget range
          <select value={fields.budget} onChange={update('budget')} className={fields.budget ? undefined : 'is-empty'}>
            <option value="">Select one (optional)</option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label>
          Ideal timeline
          <input type="text" maxLength={120} placeholder="e.g. this week, by March" value={fields.timeline} onChange={update('timeline')} />
        </label>
        <label className="span-all">
          <span>
            Details <span className="req" aria-hidden="true">*</span>
          </span>
          <textarea
            rows={6}
            required
            maxLength={4500}
            placeholder="What's going on, or what would you like built?"
            value={fields.details}
            onChange={update('details')}
          />
        </label>
        <p className="span-all muted-xs">Please don't include passwords or other sensitive information.</p>
        <div className="span-all form-foot inq-foot">
          <button type="submit" className="btn btn-dark" disabled={!canSend || status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send inquiry'} <span className="arr"><Icon name="arrowRight" /></span>
          </button>
          <span className={`hint${status === 'sent' ? ' hint-ok' : status === 'error' ? ' hint-err' : ''}`} role="status">
            {hint}
          </span>
          {links.email && (
            <span className="muted-xs inq-alt">
              Prefer email? <a href={links.email}>{site.email}</a>
            </span>
          )}
        </div>
      </form>
    </section>
  );
}
