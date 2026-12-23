import * as React from 'react';
import { box, root } from './checkbox.css';
import { join } from '../utils/join';

export type CheckboxProps = Omit<
  React.ComponentProps<'input'>,
  'type' | 'size'
> & {
  indeterminate?: boolean;
};

export const Checkbox = ({
  indeterminate = false,
  className,
  children,
  onChange,
  ref,
  ...props
}: CheckboxProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useImperativeHandle(ref, () => inputRef.current!, []);

  React.useLayoutEffect(() => {
    inputRef.current!.indeterminate = indeterminate;
  });

  return (
    <label className={join(root, className)}>
      <input
        {...props}
        ref={inputRef}
        type="checkbox"
        className={box}
        onChange={(event) => {
          event.currentTarget.indeterminate = indeterminate;
          onChange?.(event);
        }}
      />
      {children}
    </label>
  );
};
