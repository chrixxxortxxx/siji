import { setSoundOn, useSoundOn } from '../lib/sound';
import { Icon } from './Icon';

/** Turns the click / hover sounds on or off. The speaker shows the current state, like a media player's. */
export function SoundToggle() {
  const on = useSoundOn();
  const label = on ? 'Turn sounds off' : 'Turn sounds on';

  return (
    <button type="button" className="hdr-btn" onClick={() => setSoundOn(!on)} aria-label={label} title={label}>
      <Icon name={on ? 'volume' : 'volumeOff'} size={16} />
    </button>
  );
}
