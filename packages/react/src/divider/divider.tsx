import type { ComponentProps } from 'react';
import { dividerOrientations } from './divider.css';

export type DividerOrientation = keyof typeof dividerOrientations;

type DividerProps = Omit<ComponentProps<'div'>, 'children' | 'role'> & {
  orientation?: DividerOrientation;
  decorative?: boolean;
};

export const Divider = ({
  orientation = 'horizontal',
  decorative = false,
  className,
  ...props
}: DividerProps) => (
  <div
    {...props}
    {...(decorative
      ? { role: 'none' }
      : { role: 'separator', 'aria-orientation': orientation })}
    className={[dividerOrientations[orientation], className]
      .filter(Boolean)
      .join(' ')}
  />
);
