import type { ComponentProps, ReactNode } from 'react';
import { radio, radioLabel } from './radio.css';

type RadioProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  label?: ReactNode;
};

export const Radio = ({ label, className, ...props }: RadioProps) => {
  const input = (
    <input
      {...props}
      type="radio"
      className={[radio, className].filter(Boolean).join(' ')}
    />
  );

  if (label === undefined || label === null || label === false || label === '')
    return input;

  return (
    <label className={radioLabel}>
      {input}
      {label}
    </label>
  );
};
