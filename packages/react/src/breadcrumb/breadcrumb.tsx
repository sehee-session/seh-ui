import type { ComponentProps } from 'react';
import * as styles from './breadcrumb.css';

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = ComponentProps<'nav'> & {
  listClassName?: string;
};

const Root = ({
  'aria-label': ariaLabel = '현재 위치',
  className,
  listClassName,
  children,
  ...props
}: RootProps) => (
  <nav {...props} aria-label={ariaLabel} className={className}>
    <ol className={join(styles.list, listClassName)}>{children}</ol>
  </nav>
);

const Item = ({ className, ...props }: ComponentProps<'li'>) => (
  <li {...props} className={join(styles.item, className)} />
);

const Link = ({ className, ...props }: ComponentProps<'a'>) => (
  <a {...props} className={join(styles.link, className)} />
);

const Page = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    {...props}
    aria-current="page"
    className={join(styles.page, className)}
  />
);

export const Breadcrumb = { Root, Item, Link, Page };
