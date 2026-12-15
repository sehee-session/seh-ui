import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  fieldVariants,
  type FieldSize,
  type FieldVariant,
} from '../styles/field.css';
import { CheckIcon, ExpandIcon } from './icons';
import {
  type Pick,
  pickByText,
  pickFirst,
  pickLast,
  pickNext,
  pickPrevious,
  pickSelected,
} from './keyboard';
import { place } from './place';
import * as styles from './select.css';

export type SelectVariant = FieldVariant;
export type SelectSize = FieldSize;

export type SelectOption = {
  value: string | null;
  label: ReactNode;
};

type SelectContextValue = {
  items: SelectOption[];
  selected: string | null;
  select: (value: string | null) => void;
  disabled: boolean;
  open: boolean;
  close: () => void;
  activeId: string | undefined;
  setActiveId: (id: string | undefined) => void;
  highlight: (pick: Pick) => void;
  move: (pick: Pick) => void;
  initialPick: RefObject<Pick>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  popupRef: RefObject<HTMLDivElement | null>;
  labelId: string;
  listId: string;
};

const SelectContext = createContext<SelectContextValue | null>(null);

const useSelect = () => {
  const context = use(SelectContext);
  if (!context) throw new Error('Select.Root 안에서 사용해야 합니다.');
  return context;
};

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = {
  items: SelectOption[];
  disabled?: boolean;
  children: ReactNode;
} & (
  | {
      value: string | null;
      defaultValue?: never;
      onValueChange: (value: string | null) => void;
    }
  | {
      value?: never;
      defaultValue?: string | null;
      onValueChange?: (value: string | null) => void;
    }
);

const Root = ({
  items,
  value,
  defaultValue = null,
  onValueChange,
  disabled = false,
  children,
}: RootProps) => {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [requestedOpen, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>();
  const initialPick = useRef<Pick>(pickSelected);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const selected = value === undefined ? uncontrolled : value;
  const open = requestedOpen && !disabled;

  const select = (next: string | null) => {
    if (next === selected) return;
    setUncontrolled(next);
    onValueChange?.(next);
  };

  const close = () => {
    setOpen(false);
    setActiveId(undefined);
  };

  const highlight = (pick: Pick) => {
    const options = [
      ...(popupRef.current?.querySelectorAll<HTMLElement>(
        '[role="option"]:not([aria-disabled="true"])',
      ) ?? []),
    ];
    const active = options.findIndex((option) => option.id === activeId);
    const next = pick(options, active);

    setActiveId(next?.id);
    next?.scrollIntoView?.({ block: 'nearest' });
  };

  const move = (pick: Pick) => {
    if (open) return highlight(pick);

    initialPick.current = pick;
    setOpen(true);
  };

  return (
    <SelectContext
      value={{
        items,
        selected,
        select,
        disabled,
        open,
        close,
        activeId,
        setActiveId,
        highlight,
        move,
        initialPick,
        triggerRef,
        popupRef,
        labelId: `${id}-label`,
        listId: `${id}-list`,
      }}
    >
      {children}
    </SelectContext>
  );
};

const Label = ({ className, onClick, ...props }: ComponentProps<'span'>) => {
  const { labelId, triggerRef } = useSelect();

  return (
    <span
      {...props}
      id={labelId}
      className={join(styles.label, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) triggerRef.current?.focus();
      }}
    />
  );
};

const openKeys: Record<string, Pick> = {
  Enter: pickSelected,
  ' ': pickSelected,
  ArrowDown: pickSelected,
  ArrowUp: pickSelected,
  Home: pickFirst,
  End: pickLast,
};

const moveKeys: Record<string, Pick> = {
  ArrowDown: pickNext,
  ArrowUp: pickPrevious,
  Home: pickFirst,
  End: pickLast,
};

const searchTimeout = 500;

const useTriggerKeys = () => {
  const { open, close, move, popupRef, activeId } = useSelect();
  const search = useRef({ query: '', time: 0 });

  const commit = () => {
    const active = activeId ? document.getElementById(activeId) : null;
    if (active && popupRef.current?.contains(active)) active.click();
    else close();
  };

  return (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;

    if (key === 'Tab') return close();
    if (event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return;

    const now = Date.now();
    const searching = now - search.current.time < searchTimeout;

    if (key.length === 1 && !event.altKey && (key !== ' ' || searching)) {
      event.preventDefault();
      const query = (searching ? search.current.query : '') + key;
      search.current = { query, time: now };
      return move(pickByText(query));
    }

    search.current.time = 0;

    if (!open) {
      const pick = openKeys[key];
      if (!pick) return;

      event.preventDefault();
      return move(pick);
    }

    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      return close();
    }

    if (key === 'Enter' || key === ' ' || (key === 'ArrowUp' && event.altKey)) {
      event.preventDefault();
      return commit();
    }

    const pick = moveKeys[key];
    if (!pick) return;

    event.preventDefault();
    move(pick);
  };
};

type TriggerProps = Omit<ComponentProps<'button'>, 'value'> & {
  variant?: SelectVariant;
  size?: SelectSize;
  placeholder?: ReactNode;
  icon?: ReactNode;
};

const Trigger = ({
  ref,
  variant = 'border',
  size = 'md',
  placeholder,
  icon = <ExpandIcon />,
  className,
  children,
  disabled,
  onClick,
  onKeyDown,
  onKeyUp,
  onBlur,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...props
}: TriggerProps) => {
  const context = useSelect();
  const { items, selected, open, close, move, triggerRef } = context;
  const handleKeys = useTriggerKeys();
  const isDisabled = disabled || context.disabled;
  const item = items.find(({ value }) => value === selected);
  const label = item ? item.label : selected;

  useImperativeHandle(ref, () => triggerRef.current!, [triggerRef]);

  return (
    <button
      {...props}
      ref={triggerRef}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={open ? context.listId : undefined}
      aria-activedescendant={open ? context.activeId : undefined}
      aria-label={ariaLabel}
      aria-labelledby={
        ariaLabelledby ?? (ariaLabel ? undefined : context.labelId)
      }
      disabled={isDisabled}
      className={join(
        styles.triggerSizes[size],
        fieldVariants[variant],
        styles.trigger,
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;

        event.currentTarget.focus();
        if (open) close();
        else move(pickSelected);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) handleKeys(event);
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        if (event.key === ' ') event.preventDefault();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        close();
      }}
    >
      {children ?? (
        <>
          {label === null ? (
            <span className={styles.value} data-placeholder="">
              {placeholder}
            </span>
          ) : (
            <span className={styles.value}>{label}</span>
          )}
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        </>
      )}
    </button>
  );
};

const PopupList = ({
  ref,
  className,
  onMouseDown,
  ...props
}: ComponentProps<'div'>) => {
  const {
    close,
    highlight,
    initialPick,
    triggerRef,
    popupRef,
    labelId,
    listId,
  } = useSelect();
  const closeRef = useRef(close);

  useImperativeHandle(ref, () => popupRef.current!, [popupRef]);

  useLayoutEffect(() => {
    closeRef.current = close;

    const popup = popupRef.current!;
    if (popup.showPopover && !popup.hasAttribute('popover')) {
      popup.setAttribute('popover', 'manual');
      popup.showPopover();
    }
    if (triggerRef.current) place(triggerRef.current, popup);
  });

  useLayoutEffect(() => {
    highlight(initialPick.current);
  }, []);

  useEffect(() => {
    const popup = popupRef.current!;

    const reposition = (event: Event) => {
      if (event.target !== popup && triggerRef.current) {
        place(triggerRef.current, popup);
      }
    };
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (popup.contains(target) || triggerRef.current?.contains(target))
        return;
      closeRef.current();
    };

    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    document.addEventListener('pointerdown', closeOutside, true);

    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
      document.removeEventListener('pointerdown', closeOutside, true);
    };
  }, [popupRef, triggerRef]);

  return (
    <div
      aria-labelledby={labelId}
      {...props}
      ref={popupRef}
      id={listId}
      role="listbox"
      className={join(styles.popup, className)}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        event.preventDefault();
      }}
    />
  );
};

const Popup = (props: ComponentProps<'div'>) => {
  const { open } = useSelect();

  return open ? <PopupList {...props} /> : null;
};

type ItemProps = Omit<ComponentProps<'div'>, 'value'> & {
  value: string | null;
  disabled?: boolean;
  icon?: ReactNode;
};

const Item = ({
  value,
  disabled,
  icon = <CheckIcon />,
  className,
  children,
  onClick,
  onPointerMove,
  ...props
}: ItemProps) => {
  const { selected, select, close, activeId, setActiveId } = useSelect();
  const id = useId();
  const isSelected = selected === value;

  return (
    <div
      {...props}
      id={id}
      role="option"
      aria-selected={isSelected}
      aria-disabled={disabled || undefined}
      data-highlighted={activeId === id ? '' : undefined}
      className={join(styles.item, className)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || disabled) return;

        select(value);
        close();
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (!disabled && activeId !== id) setActiveId(id);
      }}
    >
      <span className={styles.itemIndicator} aria-hidden="true">
        {isSelected && icon}
      </span>
      <span className={styles.itemText}>{children}</span>
    </div>
  );
};

export const Select = { Root, Label, Trigger, Popup, Item };
