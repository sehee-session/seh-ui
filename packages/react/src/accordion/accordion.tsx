import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  use,
  useId,
  useState,
} from 'react';
import { Icon } from '../icon/icon';
import * as styles from './accordion.css';

type AccordionContextValue = {
  isOpen: (value: string) => boolean;
  toggle: (value: string) => void;
  triggerId: (value: string) => string;
  panelId: (value: string) => string;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

const useAccordion = () => {
  const context = use(AccordionContext);
  if (!context) throw new Error('Accordion.Root 안에서 사용해야 합니다.');
  return context;
};

const ItemContext = createContext<{ value: string; disabled: boolean } | null>(
  null,
);

const useItem = () => {
  const context = use(ItemContext);
  if (!context) throw new Error('Accordion.Item 안에서 사용해야 합니다.');
  return context;
};

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = Omit<ComponentProps<'div'>, 'defaultValue'> & {
  type?: 'single' | 'multiple';
} & (
    | {
        value: string[];
        defaultValue?: never;
        onValueChange: (value: string[]) => void;
      }
    | {
        value?: never;
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

const Root = ({
  type = 'single',
  value,
  defaultValue = [],
  onValueChange,
  className,
  ...props
}: RootProps) => {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const opened = value ?? uncontrolled;

  const toggle = (item: string) => {
    const isOpen = opened.includes(item);
    const next = isOpen
      ? opened.filter((candidate) => candidate !== item)
      : type === 'single'
        ? [item]
        : [...opened, item];
    setUncontrolled(next);
    onValueChange?.(next);
  };

  return (
    <AccordionContext
      value={{
        isOpen: (item) => opened.includes(item),
        toggle,
        triggerId: (item) => `${id}-trigger-${encodeURIComponent(item)}`,
        panelId: (item) => `${id}-panel-${encodeURIComponent(item)}`,
      }}
    >
      <div
        {...props}
        data-accordion-root=""
        className={join(styles.root, className)}
      />
    </AccordionContext>
  );
};

type ItemProps = ComponentProps<'div'> & {
  value: string;
  disabled?: boolean;
};

const Item = ({ value, disabled = false, className, ...props }: ItemProps) => {
  const { isOpen } = useAccordion();

  return (
    <ItemContext value={{ value, disabled }}>
      <div
        {...props}
        data-state={isOpen(value) ? 'open' : 'closed'}
        className={join(styles.item, className)}
      />
    </ItemContext>
  );
};

const moves: Record<string, (index: number, length: number) => number> = {
  ArrowUp: (index, length) => (index - 1 + length) % length,
  ArrowDown: (index, length) => (index + 1) % length,
  Home: () => 0,
  End: (_, length) => length - 1,
};

const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
  const move = moves[event.key];
  if (!move || event.altKey || event.ctrlKey || event.metaKey) return;

  const root = event.currentTarget.closest('[data-accordion-root]');
  const triggers = [
    ...(root?.querySelectorAll<HTMLButtonElement>(
      '[data-accordion-trigger]:not(:disabled)',
    ) ?? []),
  ].filter((trigger) => trigger.closest('[data-accordion-root]') === root);
  const index = triggers.indexOf(event.currentTarget);
  if (index === -1) return;

  event.preventDefault();
  triggers[move(index, triggers.length)].focus();
};

type TriggerProps = ComponentProps<'button'> & {
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};

const Trigger = ({
  headingLevel = 3,
  className,
  children,
  disabled: triggerDisabled,
  onKeyDown,
  onClick,
  ...props
}: TriggerProps) => {
  const { isOpen, toggle, triggerId, panelId } = useAccordion();
  const { value, disabled } = useItem();

  return (
    <div role="heading" aria-level={headingLevel} className={styles.heading}>
      <button
        type="button"
        {...props}
        disabled={disabled || triggerDisabled}
        id={triggerId(value)}
        aria-expanded={isOpen(value)}
        aria-controls={panelId(value)}
        data-accordion-trigger=""
        className={join(styles.trigger, className)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) toggle(value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) moveFocus(event);
        }}
      >
        {children}
        <Icon icon="expand" className={styles.chevron} />
      </button>
    </div>
  );
};

const Panel = ({ className, ...props }: ComponentProps<'div'>) => {
  const { isOpen, triggerId, panelId } = useAccordion();
  const { value } = useItem();

  return (
    <div
      {...props}
      id={panelId(value)}
      role="region"
      aria-labelledby={triggerId(value)}
      hidden={!isOpen(value)}
      className={join(styles.panel, className)}
    />
  );
};

export const Accordion = { Root, Item, Trigger, Panel };
