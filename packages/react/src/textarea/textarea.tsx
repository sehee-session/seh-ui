import type { ComponentProps } from 'react';
import type { FieldSize, FieldVariant } from '../styles/field.css';
import { textareaSizes, textareaVariants } from './textarea.css';
import { join } from '../utils/join';

export type TextareaVariant = FieldVariant;
export type TextareaSize = FieldSize;

type TextareaProps = ComponentProps<'textarea'> & {
  variant?: TextareaVariant;
  size?: TextareaSize;
};

export const Textarea = ({
  variant = 'border',
  size = 'md',
  className,
  ...props
}: TextareaProps) => (
  <textarea
    {...props}
    className={join(textareaSizes[size], textareaVariants[variant], className)}
  />
);
