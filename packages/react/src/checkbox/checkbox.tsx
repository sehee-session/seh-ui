import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ComponentProps,
} from 'react';
import { box, root } from './checkbox.css';
import { join } from '../utils/join';

export type CheckboxProps = Omit<ComponentProps<'input'>, 'type' | 'size'> & {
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
  const inputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => inputRef.current!, []);

  useLayoutEffect(() => {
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
