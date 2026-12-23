import * as React from 'react';
import * as styles from './footer.css';
import { join } from '../utils/join';

const Root = ({ className, ...props }: React.ComponentProps<'footer'>) => (
  <footer {...props} className={join(styles.root, className)} />
);

const Brand = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.brand, className)} />
);

type LinksProps = Omit<React.ComponentProps<'nav'>, 'title'> & {
  title?: string;
};

const Links = ({ title, className, children, ...props }: LinksProps) => {
  const titleId = React.useId();

  return (
    <nav
      aria-labelledby={title ? titleId : undefined}
      {...props}
      className={join(styles.links, className)}
    >
      {title && (
        <p id={titleId} className={styles.linksTitle}>
          {title}
        </p>
      )}
      {children}
    </nav>
  );
};

const Link = ({ className, ...props }: React.ComponentProps<'a'>) => (
  <a {...props} className={join(styles.link, className)} />
);

const Bottom = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.bottom, className)} />
);

export const Footer = {
  Root,
  Brand,
  Links,
  Link,
  Bottom,
};
