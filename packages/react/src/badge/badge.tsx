import type { ComponentProps } from 'react';
import { badgeSizes, badgeVariants } from './badge.css';

export type BadgeVariant = keyof typeof badgeVariants;
export type BadgeSize = keyof typeof badgeSizes;

type BadgeProps = ComponentProps<'span'> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
};

export const Badge = ({
  variant = 'neutral',
  size = 'md',
  className,
  ...props
}: BadgeProps) => (
  <span
    {...props}
    className={[badgeVariants[variant], badgeSizes[size], className]
      .filter(Boolean)
      .join(' ')}
  />
);
