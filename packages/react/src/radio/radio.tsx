import type { ComponentProps, ReactNode } from 'react';
import { radio, radioLabel } from './radio.css';
import { join } from '../utils/join';

type RadioProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  label?: ReactNode;
};

export const Radio = ({ label, className, ...props }: RadioProps) => {
  const input = (
    <input {...props} type="radio" className={join(radio, className)} />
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
