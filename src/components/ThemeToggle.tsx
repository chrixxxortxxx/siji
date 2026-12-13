import { setTheme, useTheme } from '../lib/theme';
import { Icon } from './Icon';

/**
 * Light/dark switch. It shows the theme you would switch *to*: a moon on the
 * light page, a sun on the dark one. Both icons stay in the DOM so the swap
 * can rotate one out and the other in.
 */
export function ThemeToggle() {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} theme`;

  return (
    <button type="button" className="theme-btn" onClick={() => setTheme(next)} aria-label={label} title={label}>
      <span className="tt tt-moon">
        <Icon name="moon" size={16} />
      </span>
      <span className="tt tt-sun">
        <Icon name="sun" size={17} />
      </span>
    </button>
  );
}
