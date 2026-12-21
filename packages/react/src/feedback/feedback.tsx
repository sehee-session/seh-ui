import type { ComponentProps, ReactNode } from 'react';
import { typographyVariants } from '../typography/typography.css';
import * as styles from './feedback.css';
import { join } from '../utils/join';

type FeedbackProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  thumbnail?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

const hasNode = (node: ReactNode) =>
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
