import type * as React from 'react';
import { radio, radioLabel } from './radio.css';
import { join } from '../utils/join';

type RadioProps = Omit<React.ComponentProps<'input'>, 'type' | 'children'> & {
  label?: React.ReactNode;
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
