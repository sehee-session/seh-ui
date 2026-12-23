import { type ComponentProps, useImperativeHandle, useRef } from 'react';
import * as styles from './appbar.css';
import { useHideOnScroll } from './use-hide-on-scroll';
import { join } from '../utils/join';

type RootProps = ComponentProps<'header'> & {
  hideOnScroll?: boolean;
};

const Root = ({
  className,
  hideOnScroll = false,
  ref,
  ...props
}: RootProps) => {
  const innerRef = useRef<HTMLElement>(null);
  useImperativeHandle(ref, () => innerRef.current!, []);
  useHideOnScroll(innerRef, hideOnScroll);

  return (
    <header
      {...props}
      ref={innerRef}
      className={join(styles.root, className)}
    />
  );
};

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
