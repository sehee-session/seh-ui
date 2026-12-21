import type { ComponentProps } from 'react';
import { VisuallyHidden } from '../visually-hidden/visually-hidden';
import { arc, circle, spinnerSizes, track } from './spinner.css';
import { join } from '../utils/join';

export type SpinnerSize = keyof typeof spinnerSizes;

type SpinnerProps = Omit<ComponentProps<'span'>, 'children'> & {
  size?: SpinnerSize;
  label?: string;
};

const RADIUS = 100 / (2 * Math.PI);

export const Spinner = ({
  size = 'md',
  label = '불러오는 중',
  className,
  ...props
}: SpinnerProps) => (
  <span
    {...props}
    role="status"
    className={join(spinnerSizes[size], className)}
  >
    <svg className={circle} viewBox="0 0 36 36" aria-hidden>
      <circle className={track} cx="18" cy="18" r={RADIUS} />
      <circle className={arc} cx="18" cy="18" r={RADIUS} />
    </svg>
    <VisuallyHidden>{label}</VisuallyHidden>
  </span>
);
