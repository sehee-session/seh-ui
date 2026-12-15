import { type ComponentProps, type ReactNode, useId } from 'react';
import { Icon } from '../icon/icon';
import { Select } from '../select/select';
import { VisuallyHidden } from '../visually-hidden/visually-hidden';
import * as styles from './color-mode-toggle.css';

export type ColorMode = 'light' | 'dark' | 'system';

const modes: ColorMode[] = ['light', 'dark', 'system'];

const labels: Record<ColorMode, string> = {
  light: '라이트',
  dark: '다크',
  system: '기기 설정',
};

type ColorModeToggleProps = Omit<
  ComponentProps<typeof Select.Trigger>,
  'children' | 'variant' | 'placeholder' | 'icon' | 'size'
> & {
  mode: ColorMode;
  onModeChange: (mode: ColorMode) => void;
  size?: keyof typeof styles.triggerSizes;
  lightIcon?: ReactNode;
  darkIcon?: ReactNode;
  systemIcon?: ReactNode;
};

export const ColorModeToggle = ({
  mode,
  onModeChange,
  size = 'md',
  lightIcon = <Icon icon="sun" />,
  darkIcon = <Icon icon="moon" />,
  systemIcon = <Icon icon="monitor" />,
  className,
  disabled,
  'aria-describedby': ariaDescribedby,
  ...props
}: ColorModeToggleProps) => {
  const modeId = useId();
  const icons: Record<ColorMode, ReactNode> = {
    light: lightIcon,
    dark: darkIcon,
    system: systemIcon,
  };
  const items = modes.map((value) => ({ value, label: labels[value] }));

  return (
    <Select.Root
      items={items}
      value={mode}
      disabled={disabled}
      onValueChange={(value) => {
        const next = modes.find((candidate) => candidate === value);
        if (next) onModeChange(next);
      }}
    >
      <Select.Trigger
        aria-label="색상 모드"
        {...props}
        aria-describedby={[ariaDescribedby, modeId].filter(Boolean).join(' ')}
        size={size}
        className={[styles.triggerSizes[size], styles.trigger, className]
          .filter(Boolean)
          .join(' ')}
      >
        {icons[mode]}
        <VisuallyHidden id={modeId}>{labels[mode]}</VisuallyHidden>
      </Select.Trigger>
      <Select.Popup>
        {modes.map((value) => (
          <Select.Item key={value} value={value}>
            <span className={styles.option}>
              {icons[value]}
              {labels[value]}
            </span>
          </Select.Item>
        ))}
      </Select.Popup>
    </Select.Root>
  );
};
