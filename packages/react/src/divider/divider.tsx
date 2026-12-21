import type { ComponentProps } from 'react';
import { dividerOrientations } from './divider.css';

export type DividerOrientation = keyof typeof dividerOrientations;

type DividerBaseProps = {
  decorative?: boolean;
};

type HorizontalDividerProps = Omit<ComponentProps<'hr'>, 'children' | 'role'> &
  DividerBaseProps & {
    orientation?: 'horizontal';
  };

type VerticalDividerProps = Omit<ComponentProps<'div'>, 'children' | 'role'> &
  DividerBaseProps & {
    orientation: 'vertical';
  };

type DividerProps = HorizontalDividerProps | VerticalDividerProps;

const joinClassName = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(' ');

export const Divider = (props: DividerProps) => {
  if (props.orientation === 'vertical') {
    const { orientation, decorative = false, className, ...rest } = props;

    return (
      <div
        {...rest}
        {...(decorative
          ? { role: 'none' }
          : { role: 'separator', 'aria-orientation': orientation })}
        className={joinClassName(dividerOrientations[orientation], className)}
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
      className={joinClassName(dividerOrientations[orientation], className)}
    />
  );
};
