import type { ComponentProps, ComponentType } from 'react';
import { iconSizes, spin } from './icon.css';

const glyphs = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />,
  expand: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16h.01" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 4.5L2.7 17.5a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
  loading: <path d="M21 12a9 9 0 1 1-6.2-8.6" />,
};

export type IconName = keyof typeof glyphs;
export type IconSize = keyof typeof iconSizes;

type IconProps = Omit<ComponentProps<'svg'>, 'children' | 'aria-label'> & {
  icon: IconName | ComponentType<ComponentProps<'svg'>>;
  size?: IconSize;
  label?: string;
};

export const Icon = ({
  icon,
  size = 'md',
  label,
  className,
  ...props
}: IconProps) => {
  const svgProps: ComponentProps<'svg'> = {
    'aria-hidden': label ? undefined : true,
    role: label ? 'img' : undefined,
    'aria-label': label,
    ...props,
    className: [iconSizes[size], icon === 'loading' && spin, className]
      .filter(Boolean)
      .join(' '),
  };

  if (typeof icon !== 'string') {
    const CustomIcon = icon;
    return <CustomIcon {...svgProps} />;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...svgProps}
    >
      {glyphs[icon]}
    </svg>
  );
};
