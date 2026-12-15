import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import * as styles from './tabs.css';

export type TabsVariant = keyof typeof styles.tabVariants;

type TabsContextValue = {
  variant: TabsVariant;
  selected: string;
  select: (value: string) => void;
  tabId: (value: string) => string;
  panelId: (value: string) => string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const context = use(TabsContext);
  if (!context) throw new Error('Tabs.Root 안에서 사용해야 합니다.');
  return context;
};

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = Omit<ComponentProps<'div'>, 'defaultValue'> & {
  variant?: TabsVariant;
} & (
    | {
        value: string;
        defaultValue?: never;
        onValueChange: (value: string) => void;
      }
    | {
        value?: never;
        defaultValue: string;
        onValueChange?: (value: string) => void;
      }
  );

const Root = ({
  variant = 'underline',
  value,
  defaultValue,
  onValueChange,
  ...props
}: RootProps) => {
  const id = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? '');
  const selected = value ?? uncontrolled;

  const select = (next: string) => {
    if (next === selected) return;
    setUncontrolled(next);
    onValueChange?.(next);
  };

  const tabId = (tab: string) => `${id}-tab-${encodeURIComponent(tab)}`;
  const panelId = (tab: string) => `${id}-panel-${encodeURIComponent(tab)}`;

  return (
    <TabsContext value={{ variant, selected, select, tabId, panelId }}>
      <div {...props} />
    </TabsContext>
  );
};

const moves: Record<string, (index: number, length: number) => number> = {
  ArrowLeft: (index, length) => (index - 1 + length) % length,
  ArrowRight: (index, length) => (index + 1) % length,
  Home: () => 0,
  End: (_, length) => length - 1,
};

const moveFocus = (event: KeyboardEvent<HTMLDivElement>) => {
  const move = moves[event.key];
  if (!move || event.altKey || event.ctrlKey || event.metaKey) return;

  const tabs = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]:not(:disabled)',
    ),
  ];
  const index = tabs.indexOf(event.target as HTMLButtonElement);
  if (index === -1) return;

  event.preventDefault();
  const next = tabs[move(index, tabs.length)];
  next.focus();
  next.click();
};

const placeIndicator = (list: HTMLElement, indicator: HTMLElement) => {
  const tab = list.querySelector<HTMLElement>(
    '[role="tab"][aria-selected="true"]',
  );
  const width = tab?.offsetWidth ?? 0;

  indicator.toggleAttribute(
    'data-ready',
    parseFloat(indicator.style.width) > 0,
  );
  indicator.style.left = `${tab?.offsetLeft ?? 0}px`;
  indicator.style.width = `${width}px`;
  list.toggleAttribute('data-indicator', width > 0);
};

const syncTabStop = (list: HTMLElement) => {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const enabled = tabs.filter((tab) => !tab.disabled);
  const stop =
    enabled.find((tab) => tab.getAttribute('aria-selected') === 'true') ??
    enabled[0];

  tabs.forEach((tab) => {
    tab.tabIndex = tab === stop ? 0 : -1;
  });
};

const Indicator = () => {
  const { variant } = useTabs();
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const indicator = ref.current!;
    const list = indicator.parentElement!;
    const place = () => placeIndicator(list, indicator);

    syncTabStop(list);
    place();
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(place);
    [list, ...list.querySelectorAll('[role="tab"]')].forEach((element) =>
      observer.observe(element),
    );
    return () => observer.disconnect();
  });

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={styles.indicatorVariants[variant]}
    />
  );
};

const List = ({
  className,
  onKeyDown,
  children,
  ...props
}: ComponentProps<'div'>) => {
  const { variant } = useTabs();

  return (
    <div
      {...props}
      role="tablist"
      className={join(styles.listVariants[variant], className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) moveFocus(event);
      }}
    >
      {children}
      <Indicator />
    </div>
  );
};

type TabProps = Omit<ComponentProps<'button'>, 'value'> & {
  value: string;
};

const Tab = ({
  value,
  className,
  onClick,
  type = 'button',
  ...props
}: TabProps) => {
  const { variant, selected, select, tabId, panelId } = useTabs();
  const isSelected = selected === value;

  return (
    <button
      {...props}
      type={type}
      role="tab"
      id={tabId(value)}
      aria-selected={isSelected}
      aria-controls={panelId(value)}
      tabIndex={isSelected ? 0 : -1}
      className={join(styles.tabVariants[variant], className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) select(value);
      }}
    />
  );
};

type PanelProps = ComponentProps<'div'> & {
  value: string;
};

const Panel = ({ value, className, children, ...props }: PanelProps) => {
  const { selected, tabId, panelId } = useTabs();
  const isSelected = selected === value;

  return (
    <div
      tabIndex={0}
      {...props}
      role="tabpanel"
      id={panelId(value)}
      aria-labelledby={tabId(value)}
      hidden={!isSelected}
      className={join(styles.panel, className)}
    >
      {isSelected && children}
    </div>
  );
};

export const Tabs = { Root, List, Tab, Panel };
