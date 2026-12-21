import type { ComponentProps, ReactNode } from 'react';
import * as styles from './switch.css';
import { join } from '../utils/join';

export type SwitchProps = Omit<
  ComponentProps<'input'>,
  'type' | 'role' | 'size' | 'children'
> & {
  label?: ReactNode;
};

export const Switch = ({ label, className, ...props }: SwitchProps) => {
  const control = (
    <span className={join(styles.root, className)}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        className={styles.input}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
    </span>
  );

  if (label == null) return control;

  return (
    <label className={styles.label}>
      {control}
      {label}
    </label>
  );
};
