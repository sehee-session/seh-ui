import { Children, type ComponentProps, Fragment, isValidElement } from 'react';
import { Divider } from '../divider/divider';
import * as styles from './stack.css';
import { join } from '../utils/join';

export type StackGap = keyof typeof styles.gaps;

type StackProps = ComponentProps<'div'> & {
  gap?: StackGap;
  divider?: boolean;
};

type StackRootProps = StackProps & {
  direction: keyof typeof styles.directions;
};

const Stack = ({
  direction,
  gap = 'md',
  divider = false,
  className,
  children,
  ...props
}: StackRootProps) => (
  <div
    {...props}
    className={join(styles.directions[direction], styles.gaps[gap], className)}
  >
    {divider
      ? Children.toArray(children).map((child, index) => (
          <Fragment key={isValidElement(child) ? child.key : index}>
            {index > 0 &&
              (direction === 'vertical' ? (
                <Divider decorative />
              ) : (
                <Divider orientation="vertical" decorative />
              ))}
            {child}
          </Fragment>
        ))
      : children}
  </div>
);

export const VStack = (props: StackProps) => (
  <Stack {...props} direction="vertical" />
);

export const HStack = (props: StackProps) => (
  <Stack {...props} direction="horizontal" />
);
