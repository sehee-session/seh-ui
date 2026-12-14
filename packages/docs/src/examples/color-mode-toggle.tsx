import { type ColorMode, ColorModeToggle, vars } from '@seh-ui/react';
import { useState } from 'react';

const sizes = ['sm', 'md', 'lg'] as const;

const ColorModeToggleExample = () => {
  const [mode, setMode] = useState<ColorMode>('light');

  return (
    <div
      data-theme={mode}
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
      <ColorModeToggle
        mode={mode}
        onModeChange={setMode}
        lightIcon="☀"
        darkIcon="☾"
      />
    </div>
  );
};

export default ColorModeToggleExample;
