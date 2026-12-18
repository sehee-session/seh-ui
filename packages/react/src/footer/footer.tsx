import { useId, type ComponentProps } from 'react';
import * as styles from './footer.css';

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

const Root = ({ className, ...props }: ComponentProps<'footer'>) => (
  <footer {...props} className={join(styles.root, className)} />
);

const Brand = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.brand, className)} />
);

type LinksProps = Omit<ComponentProps<'nav'>, 'title'> & {
  title?: string;
};

const Links = ({ title, className, children, ...props }: LinksProps) => {
  const titleId = useId();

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

const Link = ({ className, ...props }: ComponentProps<'a'>) => (
  <a {...props} className={join(styles.link, className)} />
);

const Bottom = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.bottom, className)} />
);

export const Footer = {
  Root,
  Brand,
  Links,
  Link,
  Bottom,
};
