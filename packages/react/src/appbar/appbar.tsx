import * as React from 'react';
import * as styles from './appbar.css';
import { useHideOnScroll } from './use-hide-on-scroll';
import { join } from '../utils/join';

type RootProps = React.ComponentProps<'header'> & {
  hideOnScroll?: boolean;
};

const Root = ({
  className,
  hideOnScroll = false,
  ref,
  ...props
}: RootProps) => {
  const innerRef = React.useRef<HTMLElement>(null);
  React.useImperativeHandle(ref, () => innerRef.current!, []);
  useHideOnScroll(innerRef, hideOnScroll);

  return (
    <header
      {...props}
      ref={innerRef}
      className={join(styles.root, className)}
    />
  );
};

const Leading = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.leading, className)} />
);

const Title = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span {...props} className={join(styles.title, className)} />
);

const Actions = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.actions, className)} />
);

export const Appbar = { Root, Leading, Title, Actions };
