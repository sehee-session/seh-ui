import type { ComponentProps } from 'react';
import { bar, indeterminateBar, progressSizes } from './progress.css';

export type ProgressSize = keyof typeof progressSizes;

type ProgressProps = Omit<ComponentProps<'div'>, 'children' | 'role'> & {
  value?: number;
  max?: number;
  size?: ProgressSize;
};

const DEFAULT_MAX = 100;

export const Progress = ({
  value,
  max: maxProp = DEFAULT_MAX,
  size = 'md',
  className,
  ...props
}: ProgressProps) => {
  const max = Number.isFinite(maxProp) && maxProp > 0 ? maxProp : DEFAULT_MAX;
  const indeterminate = value === undefined;
  const current = indeterminate ? 0 : Math.min(Math.max(value, 0), max);
  const ratio = (current / max) * 100;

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
