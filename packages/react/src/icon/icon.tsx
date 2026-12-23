import type * as React from 'react';
import { glyphs } from './glyphs';
import { iconSizes } from './icon.css';
import { join } from '../utils/join';

export type IconName = keyof typeof glyphs;
export type IconSize = keyof typeof iconSizes;

type IconProps = Omit<
  React.ComponentProps<'svg'>,
  'children' | 'aria-label'
> & {
  icon: IconName | React.ComponentType<React.ComponentProps<'svg'>>;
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
  const svgProps: React.ComponentProps<'svg'> = {
    'aria-hidden': label ? undefined : true,
    role: label ? 'img' : undefined,
    'aria-label': label,
    ...props,
    className: join(iconSizes[size], className),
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
