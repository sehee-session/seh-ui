import type * as React from 'react';
import * as styles from './visually-hidden.css';
import { join } from '../utils/join';

export const VisuallyHidden = ({
  className,
  ...props
}: React.ComponentProps<'span'>) => (
  <span {...props} className={join(styles.visuallyHidden, className)} />
);
