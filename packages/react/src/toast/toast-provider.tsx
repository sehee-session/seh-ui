import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Button } from '../button/button';
import { defaultIcons, type ToastIcons } from './icons';
import {
  getServerSnapshot,
  getSnapshot,
  MAX_VISIBLE_TOASTS,
  pauseToasts,
  removeToast,
  resumeToasts,
  subscribe,
  type ToastItem,
} from './toast-store';
import * as styles from './toast.css';
import { join } from '../utils/join';

const SWIPE_THRESHOLD = 80;

const hasContent = (node: ReactNode) =>
  node != null && node !== false && node !== true && node !== '';

type ToastProviderProps = {
  icons?: ToastIcons;
  closeLabel?: string;
  className?: string;
};

export const ToastProvider = ({
  icons,
  closeLabel = '토스트 닫기',
  className,
}: ToastProviderProps) => {
  const toasts = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [heights, setHeights] = useState<Record<string, number>>({});
  const viewportRef = useRef<HTMLDivElement>(null);
  const pauseReasons = useRef({ hovered: false, focused: false });
  const mergedIcons = { ...defaultIcons, ...icons };

  const handleHeightChange = useCallback(
    (id: string, height: number | null) => {
      setHeights((previous) => {
        if (height === null) {
          const { [id]: _removed, ...rest } = previous;
          return rest;
        }

        return previous[id] === height
          ? previous
          : { ...previous, [id]: height };
      });
    },
    [],
  );

  const syncPause = useCallback(() => {
    const { hovered, focused } = pauseReasons.current;

    if (hovered || focused) {
      pauseToasts();
    } else {
      resumeToasts();
    }
  }, []);

  useEffect(() => {
    const reasons = pauseReasons.current;

    if (toasts.length === 0) {
      reasons.hovered = false;
    }

    if (!viewportRef.current?.contains(document.activeElement)) {
      reasons.focused = false;
    }

    syncPause();
  }, [toasts, syncPause]);

  let index = 0;
  let offset = 0;

  return (
    <div
      ref={viewportRef}
      aria-live="polite"
      className={join(styles.viewport, className)}
      onPointerEnter={() => {
        pauseReasons.current.hovered = true;
        syncPause();
      }}
      onPointerLeave={() => {
        pauseReasons.current.hovered = false;
        syncPause();
      }}
      onFocus={() => {
        pauseReasons.current.focused = true;
        syncPause();
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;

        pauseReasons.current.focused = false;
        syncPause();
      }}
    >
      {toasts.map((toast) => {
        const item = (
          <Toast
            key={toast.id}
            toast={toast}
            index={index}
            offset={offset}
            icons={mergedIcons}
            closeLabel={closeLabel}
            onHeightChange={handleHeightChange}
          />
        );

        if (toast.visible) {
          index += 1;
          offset += heights[toast.id] ?? 0;
        }

        return item;
      })}
    </div>
  );
};

type ToastProps = {
  toast: ToastItem;
  index: number;
  offset: number;
  icons: ToastIcons;
  closeLabel: string;
  onHeightChange: (id: string, height: number | null) => void;
};

const Toast = ({
  toast,
  index,
  offset,
  icons,
  closeLabel,
  onHeightChange,
}: ToastProps) => {
  const { id, type, message, description, visible } = toast;
  const hidden = index >= MAX_VISIBLE_TOASTS;
  const ref = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [swiped, setSwiped] = useState<'left' | 'right' | null>(null);

  if (visible && swiped) {
    setSwiped(null);
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (hidden || !visible) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if ((event.target as Element).closest('a, button')) return;

    startX.current = event.clientX;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDrag(0);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;

    setDrag(event.clientX - startX.current);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;

    const distance = event.clientX - startX.current;

    startX.current = null;
    setDrag(null);

    if (event.type === 'pointerup' && Math.abs(distance) >= SWIPE_THRESHOLD) {
      setSwiped(distance < 0 ? 'left' : 'right');
      removeToast(id);
    }
  };

  const swipeX = swiped
    ? swiped === 'left'
      ? '-120%'
      : '120%'
    : `${drag ?? 0}px`;

  useEffect(() => {
    const element = ref.current;

    if (!element || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() =>
      onHeightChange(id, element.offsetHeight),
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      onHeightChange(id, null);
    };
  }, [id, onHeightChange]);

  return (
    <div
      ref={ref}
      role={type === 'error' ? 'alert' : undefined}
      className={styles.toast}
      style={
        {
          '--toast-index': Math.min(index, MAX_VISIBLE_TOASTS),
          '--toast-offset': offset,
          '--toast-swipe-x': swipeX,
        } as CSSProperties
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      data-swiping={drag !== null || undefined}
      data-swiped={swiped ?? undefined}
      data-type={type}
      data-state={visible ? 'open' : 'closing'}
      data-hidden={hidden || undefined}
      inert={hidden || undefined}
    >
      {type !== 'default' && (
        <span key={type} className={styles.iconVariants[type]} aria-hidden>
          {icons[type]}
        </span>
      )}

      <div className={styles.content}>
        <div className={styles.message}>{message}</div>

        {hasContent(description) && (
          <div className={styles.description}>{description}</div>
        )}
      </div>

      <Button
        variant="icon"
        size="sm"
        aria-label={closeLabel}
        onClick={() => removeToast(id)}
      >
        {icons.close}
      </Button>
    </div>
  );
};
