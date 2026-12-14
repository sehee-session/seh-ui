import {
  cloneElement,
  type MouseEvent,
  type ReactElement,
  type RefObject,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Button, type ButtonVariant } from '../button/button';
import * as styles from './confirm.css';

export type ConfirmVariant = Extract<
  ButtonVariant,
  'primary' | 'secondary' | 'danger'
>;

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  'aria-haspopup'?: 'dialog';
};

type ConfirmProps = (
  | {
      trigger: ReactElement<TriggerProps>;
      open?: never;
      onOpenChange?: never;
    }
  | {
      trigger?: never;
      open: boolean;
      onOpenChange: (open: boolean) => void;
    }
) & {
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: ConfirmVariant;
  onConfirm: () => void | Promise<void>;
};

type DialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  description: string;
  confirmText: string;
  cancelText: string;
  confirmVariant: ConfirmVariant;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

const Dialog = ({
  dialogRef,
  title,
  description,
  confirmText,
  cancelText,
  confirmVariant,
  isPending,
  onCancel,
  onConfirm,
}: DialogProps) => {
  const id = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    cancelRef.current!.focus();
    return () => dialog.close();
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className={styles.dialog}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        onCancel();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClose={(event) => {
        const dialog = event.currentTarget;
        if (dialog.open) return;
        if (isPending) dialog.showModal();
        else onCancel();
      }}
    >
      <div className={styles.content}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        <p id={`${id}-description`} className={styles.description}>
          {description}
        </p>
      </div>
      <div className={styles.actions}>
        <Button
          ref={cancelRef}
          variant="secondary"
          disabled={isPending}
          onClick={onCancel}
        >
          {cancelText}
        </Button>
        <Button
          variant={confirmVariant}
          disabled={isPending}
          onClick={onConfirm}
        >
          {isPending ? '처리 중...' : confirmText}
        </Button>
      </div>
    </dialog>
  );
};

export const Confirm = ({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  confirmText = '확인',
  cancelText = '취소',
  confirmVariant = 'primary',
  onConfirm,
}: ConfirmProps) => {
  const [innerOpen, setInnerOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const setOpen = onOpenChange ?? setInnerOpen;

  const cancel = () => {
    if (!isPending) setOpen(false);
  };

  const confirm = async () => {
    if (isPending) return;

    dialogRef.current!.focus();
    setIsPending(true);

    try {
      await onConfirm();
      setInnerOpen(false);
    } catch {
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      {trigger &&
        cloneElement(trigger, {
          'aria-haspopup': 'dialog',
          onClick: (event: MouseEvent<HTMLElement>) => {
            trigger.props.onClick?.(event);
            if (event.defaultPrevented) return;
            event.currentTarget.focus();
            setInnerOpen(true);
          },
        })}
      {(open ?? innerOpen) && (
        <Dialog
          dialogRef={dialogRef}
          title={title}
          description={description}
          confirmText={confirmText}
          cancelText={cancelText}
          confirmVariant={confirmVariant}
          isPending={isPending}
          onCancel={cancel}
          onConfirm={confirm}
        />
      )}
    </>
  );
};
