import { useState } from 'react';
import { certImage, certifications, certThumb } from '../data/certifications';
import type { Screenshot } from '../data/projects';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';

const shots: Screenshot[] = certifications.map((c) => ({
  src: certImage(c),
  alt: `${c.title} certificate, ${c.issuer}, ${c.date}`,
  caption: `${c.title} · ${c.issuer}`,
}));

/** Certificate cards; a thumbnail opens the full certificate in the on-page viewer. */
export function Certifications() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="certs">
        {certifications.map((c, i) => (
          <li key={c.image} className="cert rv2">
            <button type="button" className="cert-thumb" onClick={() => setOpen(i)} aria-label={`View the ${c.title} certificate`}>
              <img src={certThumb(c)} alt="" loading="lazy" />
            </button>
            <div className="cert-body">
              <h3>{c.title}</h3>
              <p className="mono cert-meta">
                {c.issuer} · {c.date}
              </p>
              <p className="cert-detail">{c.detail}</p>
              {c.verifyUrl && (
                <a href={c.verifyUrl} className="mono cert-verify" target="_blank" rel="noreferrer">
                  Verify <Icon name="arrowUpRight" size={12} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      {open !== null && <Lightbox shots={shots} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
