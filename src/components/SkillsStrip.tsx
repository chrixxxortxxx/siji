import type { CSSProperties } from 'react';
import { skillsRowA, skillsRowB, type TechName } from '../data/techIcons';
import { TechLogo } from './TechLogo';

/** Repeat enough times that a -50% → 0 translate loops seamlessly. */
const REPEATS = 4;

function Lane({ names, far, duration }: { names: TechName[]; far?: boolean; duration: number }) {
  const cells = Array.from({ length: REPEATS }, (_, k) => names.map((n, i) => ({ n, i, key: `${k}-${n}` }))).flat();
  return (
    <div className={`lane${far ? ' far' : ''}`}>
      <div className="track" style={{ animationDuration: `${duration}s` }}>
        {cells.map(({ n, i, key }) => (
          <div key={key} className="cell" data-hover-sound style={{ animationDelay: `${-((i * 0.75) % 6)}s` } as CSSProperties}>
            <div className="tile">
              <TechLogo name={n} size={34} labelled />
            </div>
            <span className="tip">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsStrip() {
  return (
    <div className="stage" aria-label="Technologies I use">
      <div className="tilt">
        <Lane names={skillsRowA} duration={46} />
        <Lane names={skillsRowB} duration={64} far />
      </div>
    </div>
  );
}
