import type { ComponentProps } from 'react';
import { buttonSizes, buttonVariants } from './button.css';
import { join } from '../utils/join';

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

type ButtonClassNameOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export const buttonClassName = ({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonClassNameOptions = {}) =>
  join(buttonSizes[size], buttonVariants[variant], className);

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const Button = ({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    {...props}
    type={type}
    className={buttonClassName({ variant, size, className })}
  />
);
