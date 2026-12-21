import type { ComponentProps } from 'react';
import {
  fieldVariants,
  type FieldSize,
  type FieldVariant,
} from '../styles/field.css';
import { inputSizes } from './input.css';
import { join } from '../utils/join';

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
    className={join(inputSizes[size], fieldVariants[variant], className)}
  />
);
