import { type ComponentProps } from 'react';
import * as styles from './appbar.css';

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

const Root = ({ className, ...props }: ComponentProps<'header'>) => (
  <header {...props} className={join(styles.root, className)} />
);

const Leading = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.leading, className)} />
);

const Title = ({ className, ...props }: ComponentProps<'span'>) => (
  <span {...props} className={join(styles.title, className)} />
);

const Actions = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.actions, className)} />
);

export const Appbar = { Root, Leading, Title, Actions };
