import { techIcons, type TechName } from '../data/techIcons';

interface TechLogoProps {
  name: TechName;
  size?: number;
  /** Decorative logos sit beside their name; labelled ones stand alone. */
  labelled?: boolean;
}

export function TechLogo({ name, size = 14, labelled = false }: TechLogoProps) {
  const icon = techIcons[name];
  const viewBox = 'viewBox' in icon ? icon.viewBox : '0 0 24 24';
  const fillRule = 'fillRule' in icon ? icon.fillRule : 'nonzero';
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      {...(labelled ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
    >
      <path d={icon.path} fill={icon.color} fillRule={fillRule} />
    </svg>
  );
}

export function TechList({ names }: { names: readonly TechName[] }) {
  return (
    <>
      {names.map((n) => (
        <span key={n} className="tech-item">
          <TechLogo name={n} />
          {n}
        </span>
      ))}
    </>
  );
}
