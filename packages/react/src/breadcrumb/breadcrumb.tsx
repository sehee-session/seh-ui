import type * as React from 'react';
import * as styles from './breadcrumb.css';
import { join } from '../utils/join';

type RootProps = React.ComponentProps<'nav'> & {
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

const Item = ({ className, ...props }: React.ComponentProps<'li'>) => (
  <li {...props} className={join(styles.item, className)} />
);

const Link = ({ className, ...props }: React.ComponentProps<'a'>) => (
  <a {...props} className={join(styles.link, className)} />
);

const Page = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    {...props}
    aria-current="page"
    className={join(styles.page, className)}
  />
);

export const Breadcrumb = { Root, Item, Link, Page };
