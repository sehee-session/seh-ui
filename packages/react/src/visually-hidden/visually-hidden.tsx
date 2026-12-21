import type { ComponentProps } from 'react';
import * as styles from './visually-hidden.css';
import { join } from '../utils/join';

export const VisuallyHidden = ({
  className,
  ...props
}: ComponentProps<'span'>) => (
  <span {...props} className={join(styles.visuallyHidden, className)} />
);
