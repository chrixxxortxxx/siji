import { useState, type CSSProperties } from 'react';
import { certCategories, certImage, certifications } from '../data/certifications';
import type { Screenshot } from '../data/projects';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';

const shots: Screenshot[] = certifications.map((c) => ({
  src: certImage(c),
  alt: `${c.title} certificate from ${c.issuer}, ${c.date}`,
  caption: `${c.title} · ${c.date}`,
  note: `${c.issuer} — ${c.detail}`,
}));

/** Small tilts and offsets so the cards look pinned up by hand; a card straightens on hover. */
const TILT = [
  [-4, 6],
  [3, -4],
  [-2, 3],
  [4, -6],
  [-3, 4],
  [2, -2],
] as const;

const groups = certCategories
  .map((name) => ({ name, items: certifications.flatMap((c, index) => (c.category === name ? [{ c, index }] : [])) }))
  .filter((g) => g.items.length > 0);

/**
 * Certificate wall: one row of cards per category. Each card opens its
 * certificate in the on-page viewer; Verify goes to the issuer's own page.
 */
export function Certifications() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="cert-wall">
        {groups.map((g) => (
          <div key={g.name} className="rv2">
            <h3 className="mono cert-group">{g.name}</h3>
            <ul className="cert-grid">
              {g.items.map(({ c, index }, i) => {
                const [rot, ty] = TILT[i % TILT.length]!;
                return (
                  <li key={c.image} className="cert-card" style={{ '--rot': `${rot}deg`, '--ty': `${ty}px` } as CSSProperties}>
                    <img className="cert-logo" src={c.logo} alt="" width={36} height={36} loading="lazy" />
                    <h4 className="cert-title">
                      <button type="button" className="cert-open" onClick={() => setOpen(index)}>
                        {c.title}
                      </button>
                    </h4>
                    <p className="mono cert-issuer">
                      {c.issuer} · {c.date.slice(-4)}
                    </p>
                    <div className="mono cert-actions">
                      <span aria-hidden="true">
                        <Icon name="eye" size={11} /> View
                      </span>
                      {c.verifyUrl && (
                        <a className="cert-verify" href={c.verifyUrl} target="_blank" rel="noreferrer" aria-label={`Verify ${c.title} on ${c.issuer}`}>
                          Verify <Icon name="arrowUpRight" size={11} />
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {open !== null && <Lightbox shots={shots} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
