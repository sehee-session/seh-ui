import type { ComponentProps } from 'react';
import {
  fieldVariants,
  type FieldSize,
  type FieldVariant,
} from '../styles/field.css';
import { inputSizes } from './input.css';

export type InputVariant = FieldVariant;
export type InputSize = FieldSize;

type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  variant?: InputVariant;
  size?: InputSize;
};

export const Input = ({
  variant = 'border',
  size = 'md',
  className,
  ...props
}: InputProps) => (
  <input
    {...props}
    className={[inputSizes[size], fieldVariants[variant], className]
      .filter(Boolean)
      .join(' ')}
  />
);
