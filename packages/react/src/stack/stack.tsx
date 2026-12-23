import * as React from 'react';
import { Divider } from '../divider/divider';
import * as styles from './stack.css';
import { join } from '../utils/join';

export type StackGap = keyof typeof styles.gaps;

export type StackAlign = keyof typeof styles.aligns;

export type StackJustify = keyof typeof styles.justifies;

export type StackElement =
  'div' | 'section' | 'header' | 'footer' | 'main' | 'nav' | 'form';

type StackOwnProps = {
  gap?: StackGap;
  align?: StackAlign;
  justify?: StackJustify;
  wrap?: boolean;
  divider?: boolean;
};

type ElementProps =
  | (React.ComponentProps<'div'> & { as?: 'div' })
  | {
      [
        Element in Exclude<StackElement, 'div'>
      ]: React.ComponentProps<Element> & {
        as: Element;
      };
    }[Exclude<StackElement, 'div'>];

type StackProps = ElementProps & StackOwnProps;

type StackRootProps = StackProps & {
  direction: keyof typeof styles.directions;
};

const Stack = ({
  as = 'div',
  direction,
  gap = 'md',
  align = direction === 'horizontal' ? 'center' : 'stretch',
  justify = 'start',
  wrap = false,
  divider = false,
  className,
  children,
  ...props
}: StackRootProps) => {
  const Element = as as React.ElementType;

  return (
    <Element
      {...props}
      className={join(
        styles.directions[direction],
        styles.gaps[gap],
        styles.aligns[align],
        styles.justifies[justify],
        wrap && styles.wrapped,
        className,
      )}
    >
      {divider
        ? React.Children.toArray(children).map((child, index) => (
            <React.Fragment
              key={React.isValidElement(child) ? child.key : index}
            >
              {index > 0 &&
                (direction === 'vertical' ? (
                  <Divider decorative />
                ) : (
                  <Divider orientation="vertical" decorative />
                ))}
              {child}
            </React.Fragment>
          ))
        : children}
    </Element>
  );
};

export const VStack = (props: StackProps) => (
  <Stack {...props} direction="vertical" />
);

export const HStack = (props: StackProps) => (
  <Stack {...props} direction="horizontal" />
);
