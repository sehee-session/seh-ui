import { type ColorMode, ColorModeToggle, vars } from '@seh-ui/react';
import { useEffect, useState } from 'react';

const sizes = ['sm', 'md', 'lg'] as const;

const ColorModeToggleExample = () => {
  const [mode, setMode] = useState<ColorMode>('light');
  const [isSystemDark, setIsSystemDark] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setIsSystemDark(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const theme = mode === 'system' ? (isSystemDark ? 'dark' : 'light') : mode;

  return (
    <div
      data-theme={theme}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: vars.spacing.sm,
        padding: vars.spacing.md,
        backgroundColor: vars.color.bg,
        color: vars.color.text,
      }}
    >
      {sizes.map((size) => (
        <ColorModeToggle
          key={size}
          size={size}
          mode={mode}
          onModeChange={setMode}
        />
      ))}
      <span>{mode}</span>
    </div>
  );
};

export default ColorModeToggleExample;
