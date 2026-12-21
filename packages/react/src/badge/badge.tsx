import type { ComponentProps } from 'react';
import { badgeSizes, badgeVariants } from './badge.css';
import { join } from '../utils/join';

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
    className={join(badgeVariants[variant], badgeSizes[size], className)}
  />
);
