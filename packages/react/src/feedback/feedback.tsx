import type { ComponentProps, ReactNode } from 'react';
import { Typography } from '../typography/typography';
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
      <Typography variant="h6" as="p" className={styles.title}>
        {title}
      </Typography>
      {description && (
        <Typography className={styles.description}>{description}</Typography>
      )}
    </div>

    {action && <div className={styles.action}>{action}</div>}
  </div>
);
