import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_ICONS, serviceIcon, type ConsultingService } from '../../data/consulting';
import { deleteService, fetchServices, reorderServices, saveService, type ServiceDraft } from '../../lib/consulting';
import { Icon } from '../Icon';
import { ServiceCard } from '../ServiceCard';

const POINT_SLOTS = 3;

const blank = (position: number): ServiceDraft => ({
  position,
  title: '',
  icon: 'briefcase',
  price: '',
  summary: '',
  points: Array(POINT_SLOTS).fill(''),
  published: true,
});

/** Add, edit, hide, reorder and delete the services on /consulting. */
export function ServicesEditor() {
  const [services, setServices] = useState<ConsultingService[] | null>(null);
  const [draft, setDraft] = useState<ServiceDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    try {
      setServices(await fetchServices(true));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the services.');
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const run = async (action: () => Promise<void>, done: string) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await action();
      await load();
      setNotice(done);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const startNew = () => setDraft(blank((services?.[services.length - 1]?.position ?? 0) + 1));
  const startEdit = (s: ConsultingService) =>
    setDraft({ ...s, price: s.price ?? '', points: [...s.points, ...Array(Math.max(0, POINT_SLOTS - s.points.length)).fill('')] });

  const move = (index: number, by: -1 | 1) => {
    if (!services) return;
    const order = [...services];
    const [item] = order.splice(index, 1);
    order.splice(index + by, 0, item!);
    void run(() => reorderServices(order), 'Order saved.');
  };

  const onSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const ok = await run(() => saveService(draft), draft.id ? 'Changes saved.' : 'Service added.');
    if (ok) setDraft(null);
  };

  if (services === null) return error ? <p className="hint hint-err">{error}</p> : <p className="muted-sm">Loading…</p>;

  return (
    <div className="adm-services">
      <div className="adm-services-head">
        <p className="muted-sm">
          These are the cards on the <Link to="/consulting">Consulting page</Link>. Hidden ones stay here but aren't shown.
        </p>
        {!draft && (
          <button type="button" className="btn btn-dark" onClick={startNew}>
            <Icon name="plus" /> Add service
          </button>
        )}
      </div>

      {(error || notice) && <p className={`hint ${error ? 'hint-err' : 'hint-ok'} adm-error`}>{error || notice}</p>}

      {draft && (
        <form className="adm-card adm-editor" onSubmit={onSave}>
          <div className="contact-form adm-editor-form">
            <p className="span-all mono adm-editor-title">{draft.id ? 'Edit service' : 'New service'}</p>
            <label className="span-all">
              Title
              <input type="text" required maxLength={80} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            </label>
            <label>
              Price
              <input
                type="text"
                maxLength={40}
                placeholder="Empty = Ask for a quote"
                value={draft.price ?? ''}
                onChange={(e) => setDraft({ ...draft, price: e.target.value })}
              />
            </label>
            <label>
              Icon
              <select value={serviceIcon(draft.icon)} onChange={(e) => setDraft({ ...draft, icon: e.target.value })}>
                {SERVICE_ICONS.map((i) => (
                  <option key={i.name} value={i.name}>
                    {i.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="span-all">
              Description
              <textarea
                rows={3}
                required
                maxLength={400}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              />
            </label>
            {draft.points.map((p, i) => (
              <label key={i} className={i === 0 ? 'span-all' : undefined}>
                Point {i + 1}
                <input
                  type="text"
                  maxLength={60}
                  value={p}
                  onChange={(e) => setDraft({ ...draft, points: draft.points.map((q, j) => (j === i ? e.target.value : q)) })}
                />
              </label>
            ))}
            <label className="span-all adm-check">
              <input type="checkbox" checked={draft.published} onChange={(e) => setDraft({ ...draft, published: e.target.checked })} />
              Show on the Consulting page
            </label>
            <div className="span-all form-foot">
              <button type="submit" className="btn btn-dark" disabled={busy}>
                {busy ? 'Saving…' : draft.id ? 'Save changes' : 'Add service'}
              </button>
              <button type="button" className="btn" disabled={busy} onClick={() => setDraft(null)}>
                Cancel
              </button>
            </div>
          </div>
          <div className="adm-preview">
            <p className="mono adm-preview-label">Preview</p>
            <ul className="svc-grid adm-preview-grid">
              <ServiceCard service={draft} />
            </ul>
          </div>
        </form>
      )}

      {services.length === 0 ? (
        <p className="adm-empty muted-sm">No services yet. Add one to show it on the Consulting page.</p>
      ) : (
        <ol className="adm-svc-list">
          {services.map((s, i) => (
            <li key={s.id} className={`adm-card adm-svc${s.published ? '' : ' hidden'}${draft?.id === s.id ? ' editing' : ''}`}>
              <span className="adm-svc-icon" aria-hidden="true">
                <Icon name={serviceIcon(s.icon)} size={18} />
              </span>
              <div className="adm-svc-text">
                <p className="adm-svc-title">
                  {s.title}
                  {!s.published && <span className="mono adm-tag">Hidden</span>}
                </p>
                <p className="mono adm-svc-price">{s.price || 'Ask for a quote'}</p>
              </div>
              <div className="adm-svc-actions">
                <button type="button" className="hdr-btn" disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label={`Move ${s.title} up`} title="Move up">
                  <Icon name="chevronUp" size={16} />
                </button>
                <button
                  type="button"
                  className="hdr-btn"
                  disabled={busy || i === services.length - 1}
                  onClick={() => move(i, 1)}
                  aria-label={`Move ${s.title} down`}
                  title="Move down"
                >
                  <Icon name="chevronDown" size={16} />
                </button>
                <button type="button" className="hdr-btn" disabled={busy} onClick={() => startEdit(s)} aria-label={`Edit ${s.title}`} title="Edit">
                  <Icon name="pencil" size={15} />
                </button>
                <button
                  type="button"
                  className="hdr-btn"
                  disabled={busy}
                  onClick={() => run(() => saveService({ ...s, published: !s.published }), s.published ? `“${s.title}” is hidden.` : `“${s.title}” is shown again.`)}
                  aria-label={s.published ? `Hide ${s.title}` : `Show ${s.title}`}
                  title={s.published ? 'Hide from the page' : 'Show on the page'}
                >
                  <Icon name={s.published ? 'eye' : 'eyeOff'} size={15} />
                </button>
                <button
                  type="button"
                  className="hdr-btn adm-danger"
                  disabled={busy}
                  onClick={() => {
                    if (window.confirm(`Delete “${s.title}”? This can't be undone. (To take it off the page for now, hide it instead.)`)) {
                      void run(async () => {
                        await deleteService(s.id);
                        if (draft?.id === s.id) setDraft(null);
                      }, `“${s.title}” deleted.`);
                    }
                  }}
                  aria-label={`Delete ${s.title}`}
                  title="Delete"
                >
                  <Icon name="trash" size={15} />
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
