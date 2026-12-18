import type { ComponentProps, ReactNode } from 'react';
import * as styles from './switch.css';

export type SwitchProps = Omit<
  ComponentProps<'input'>,
  'type' | 'role' | 'size' | 'children'
> & {
  label?: ReactNode;
};

export const Switch = ({ label, className, ...props }: SwitchProps) => {
  const input = (
    <input
      {...props}
      type="checkbox"
      role="switch"
      className={[styles.track, className].filter(Boolean).join(' ')}
    />
  );

  if (label == null) return input;

  return (
    <label className={styles.label}>
      {input}
      {label}
    </label>
  );
};
