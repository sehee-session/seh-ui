import type * as React from 'react';
import { typographyVariants } from '../typography/typography.css';
import * as styles from './feedback.css';
import { join } from '../utils/join';

type FeedbackProps = Omit<React.ComponentProps<'div'>, 'title' | 'children'> & {
  thumbnail?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

const hasNode = (node: React.ReactNode) =>
  node !== null &&
  node !== undefined &&
  typeof node !== 'boolean' &&
  node !== '';

export const Feedback = ({
  thumbnail,
  title,
  description,
  action,
  className,
  ...props
}: FeedbackProps) => (
  <div {...props} className={join(styles.container, className)}>
    {hasNode(thumbnail) && <div className={styles.thumbnail}>{thumbnail}</div>}

    <div className={styles.content}>
      <div className={join(typographyVariants.h6, styles.title)}>{title}</div>
      {hasNode(description) && (
        <div className={join(typographyVariants.p, styles.description)}>
          {description}
        </div>
      )}
    </div>

    {hasNode(action) && <div className={styles.action}>{action}</div>}
  </div>
);
