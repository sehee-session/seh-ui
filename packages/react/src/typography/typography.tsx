import type { ComponentProps } from 'react';
import { typographyVariants } from './typography.css';
import { join } from '../utils/join';

export type TypographyVariant = keyof typeof typographyVariants;

type TypographyProps = ComponentProps<'p'> & {
  variant?: TypographyVariant;
  as?: TypographyVariant;
};

export const Typography = ({
  variant = 'p',
  as: Tag = variant,
  className,
  ...props
}: TypographyProps) => (
  <Tag {...props} className={join(typographyVariants[variant], className)} />
);
