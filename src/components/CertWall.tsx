import { useState, type CSSProperties } from 'react';
import { certCategories, certDate, certImage, certYear, type Certification } from '../data/certifications';
import type { Screenshot } from '../data/projects';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';

/** Small tilts and offsets so the cards look pinned up by hand; a card straightens on hover. */
const TILT = [
  [-4, 6],
  [3, -4],
  [-2, 3],
  [4, -6],
  [-3, 4],
  [2, -2],
] as const;

const tilt = (i: number) => {
  const [rot, ty] = TILT[i % TILT.length]!;
  return { '--rot': `${rot}deg`, '--ty': `${ty}px` } as CSSProperties;
};

interface CertWallProps {
  certs: Certification[];
  /** Split into rows under category labels (the full page); otherwise one plain grid (home). */
  grouped?: boolean;
  /** A short row centred on the page (home), instead of the left-aligned grid. */
  centered?: boolean;
}

/**
 * Certificate cards, slightly tilted and overlapping. A card opens its
 * certificate in the on-page viewer; Verify goes to the issuer's own page.
 */
export function CertWall({ certs, grouped = false, centered = false }: CertWallProps) {
  const [open, setOpen] = useState<number | null>(null);

  const groups = grouped
    ? certCategories.map((name) => ({ name, items: certs.filter((c) => c.category === name) })).filter((g) => g.items.length)
    : [{ name: null, items: certs }];
  // Viewer order matches reading order, so its arrows step through the cards as laid out.
  const ordered = groups.flatMap((g) => g.items);
  const shots: Screenshot[] = ordered.map((c) => ({
    src: certImage(c),
    alt: `${c.title} certificate from ${c.issuer}, ${certDate(c)}`,
    caption: `${c.title} · ${certDate(c)}`,
    note: `${c.issuer} — ${c.detail}`,
  }));

  return (
    <>
      <div className="cert-wall">
        {groups.map((g) => (
          <div key={g.name ?? 'all'} className="rv2">
            {g.name && <h2 className="mono cert-group">{g.name}</h2>}
            <ul className={`cert-grid${centered ? ' cert-row' : ''}`}>
              {g.items.map((c, i) => (
                <li key={c.image} className="cert-card" style={tilt(i)}>
                  <img className="cert-logo" src={c.logo} alt="" width={36} height={36} loading="lazy" />
                  <h3 className="cert-title">
                    <button type="button" className="cert-open" onClick={() => setOpen(ordered.indexOf(c))}>
                      {c.title}
                    </button>
                  </h3>
                  <p className="mono cert-issuer">
                    {c.issuer} · {certYear(c)}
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
              ))}
            </ul>
          </div>
        ))}
      </div>

      {open !== null && <Lightbox shots={shots} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
