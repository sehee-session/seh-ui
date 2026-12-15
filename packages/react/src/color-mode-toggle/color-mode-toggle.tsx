import type { ComponentProps, ReactNode } from 'react';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';

export type ColorMode = 'light' | 'dark' | 'system';

const order: ColorMode[] = ['light', 'dark', 'system'];

const labels: Record<ColorMode, string> = {
  light: '라이트 모드로 전환',
  dark: '다크 모드로 전환',
  system: '기기 설정 따르기로 전환',
};

type ColorModeToggleProps = Omit<
  ComponentProps<typeof Button>,
  'variant' | 'children'
> & {
  mode: ColorMode;
  onModeChange: (mode: ColorMode) => void;
  lightIcon?: ReactNode;
  darkIcon?: ReactNode;
  systemIcon?: ReactNode;
};

export const ColorModeToggle = ({
  mode,
  onModeChange,
  lightIcon = <Icon icon="sun" />,
  darkIcon = <Icon icon="moon" />,
  systemIcon = <Icon icon="monitor" />,
  onClick,
  ...props
}: ColorModeToggleProps) => {
  const next = order[(order.indexOf(mode) + 1) % order.length];
  const icons: Record<ColorMode, ReactNode> = {
    light: lightIcon,
    dark: darkIcon,
    system: systemIcon,
  };

  return (
    <Button
      aria-label={labels[next]}
      {...props}
      variant="icon"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onModeChange(next);
      }}
    >
      {icons[mode]}
    </Button>
  );
};
