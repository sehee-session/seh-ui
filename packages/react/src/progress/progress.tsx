import type { ComponentProps } from 'react';
import { bar, indeterminateBar, progressSizes } from './progress.css';

export type ProgressSize = keyof typeof progressSizes;

type ProgressProps = Omit<ComponentProps<'div'>, 'children' | 'role'> & {
  value?: number;
  max?: number;
  size?: ProgressSize;
};

export const Progress = ({
  value,
  max = 100,
  size = 'md',
  className,
  ...props
}: ProgressProps) => {
  const indeterminate = value === undefined;
  const current = indeterminate ? 0 : Math.min(Math.max(value, 0), max);
  const ratio = max > 0 ? (current / max) * 100 : 0;

  return (
    <div
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : current}
      className={[progressSizes[size], className].filter(Boolean).join(' ')}
    >
      <div
        className={[bar, indeterminate && indeterminateBar]
          .filter(Boolean)
          .join(' ')}
        style={indeterminate ? undefined : { width: `${ratio}%` }}
      />
    </div>
  );
};
