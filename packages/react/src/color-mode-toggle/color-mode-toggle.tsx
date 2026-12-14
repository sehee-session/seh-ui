import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../button/button';
import { MoonIcon, SunIcon } from './icons';

export type ColorMode = 'light' | 'dark';

type ColorModeToggleProps = Omit<
  ComponentProps<typeof Button>,
  'variant' | 'children'
> & {
  mode: ColorMode;
  onModeChange: (mode: ColorMode) => void;
  lightIcon?: ReactNode;
  darkIcon?: ReactNode;
};

export const ColorModeToggle = ({
  mode,
  onModeChange,
  lightIcon = <SunIcon />,
  darkIcon = <MoonIcon />,
  onClick,
  ...props
}: ColorModeToggleProps) => {
  const next = mode === 'light' ? 'dark' : 'light';

  return (
    <Button
      aria-label={next === 'dark' ? '다크 모드로 전환' : '라이트 모드로 전환'}
      {...props}
      variant="icon"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onModeChange(next);
      }}
    >
      {mode === 'light' ? lightIcon : darkIcon}
    </Button>
  );
};
