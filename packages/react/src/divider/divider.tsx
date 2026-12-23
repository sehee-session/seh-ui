import type * as React from 'react';
import { dividerOrientations } from './divider.css';
import { join } from '../utils/join';

export type DividerOrientation = keyof typeof dividerOrientations;

type DividerBaseProps = {
  decorative?: boolean;
};

type HorizontalDividerProps = Omit<
  React.ComponentProps<'hr'>,
  'children' | 'role'
> &
  DividerBaseProps & {
    orientation?: 'horizontal';
  };

type VerticalDividerProps = Omit<
  React.ComponentProps<'div'>,
  'children' | 'role'
> &
  DividerBaseProps & {
    orientation: 'vertical';
  };

type DividerProps = HorizontalDividerProps | VerticalDividerProps;

export const Divider = (props: DividerProps) => {
  if (props.orientation === 'vertical') {
    const { orientation, decorative = false, className, ...rest } = props;

    return (
      <div
        {...rest}
        {...(decorative
          ? { role: 'none' }
          : { role: 'separator', 'aria-orientation': orientation })}
        className={join(dividerOrientations[orientation], className)}
      />
    );
  }

  const {
    orientation = 'horizontal',
    decorative = false,
    className,
    ...rest
  } = props;

  return (
    <hr
      {...rest}
      {...(decorative ? { role: 'none' } : {})}
      className={join(dividerOrientations[orientation], className)}
    />
  );
};
