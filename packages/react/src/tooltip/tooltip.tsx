import {
  type ComponentProps,
  cloneElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import * as styles from './tooltip.css';

export type TooltipPlacement = keyof typeof styles.tooltipPlacements;

type TooltipProps = Omit<ComponentProps<'span'>, 'content' | 'children'> & {
  content: ReactNode;
  children: ReactElement<{ 'aria-describedby'?: string }>;
  placement?: TooltipPlacement;
  delay?: number;
};

export const Tooltip = ({
  content,
  children,
  placement = 'top',
  delay = 0,
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: TooltipProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hovered = useRef(false);
  const focused = useRef(false);

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  const show = () => {
    clearTimeout(timer.current);
    if (delay > 0) timer.current = setTimeout(() => setOpen(true), delay);
    else setOpen(true);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        hovered.current = true;
        show();
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        hovered.current = false;
        if (!focused.current) hide();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        focused.current = true;
        show();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        focused.current = false;
        if (!hovered.current) hide();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'Escape') hide();
      }}
    >
      {cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id]
          .filter(Boolean)
          .join(' '),
      })}
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className={styles.tooltipPlacements[placement]}
      >
        {content}
      </span>
    </span>
  );
};
