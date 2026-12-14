import type { ComponentProps, ReactNode } from 'react';
import * as styles from './feedback.css';

type FeedbackProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  thumbnail?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export const Feedback = ({
  thumbnail,
  title,
  description,
  action,
  className,
  ...props
}: FeedbackProps) => (
  <div
    {...props}
    className={[styles.container, className].filter(Boolean).join(' ')}
  >
    {thumbnail && <div className={styles.thumbnail}>{thumbnail}</div>}

    <div className={styles.content}>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
    </div>

    {action && <div className={styles.action}>{action}</div>}
  </div>
);
