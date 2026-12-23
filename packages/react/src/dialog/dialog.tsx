import * as React from 'react';
import { Button } from '../button/button';
import * as styles from './dialog.css';
import { join } from '../utils/join';

type DialogContextValue = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
  hasTitle: boolean;
  hasDescription: boolean;
  setHasTitle: (value: boolean) => void;
  setHasDescription: (value: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

const useDialog = () => {
  const context = React.use(DialogContext);
  if (!context) throw new Error('Dialog.Root 안에서 사용해야 합니다.');
  return context;
};

type RootProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: React.ReactNode;
};

const Root = ({ open, onOpenChange, children }: RootProps) => {
  const id = React.useId();
  const [hasTitle, setHasTitle] = React.useState(false);
  const [hasDescription, setHasDescription] = React.useState(false);

  return (
    <DialogContext
      value={{
        open,
        onOpenChange,
        titleId: `${id}-title`,
        descriptionId: `${id}-description`,
        hasTitle,
        hasDescription,
        setHasTitle,
        setHasDescription,
      }}
    >
      {children}
    </DialogContext>
  );
};

type ContentProps = Omit<React.ComponentProps<'dialog'>, 'open'> & {
  closeOnBackdropClick?: boolean;
};

const Content = ({
  closeOnBackdropClick = true,
  className,
  children,
  ref,
  ...props
}: ContentProps) => {
  const {
    open,
    onOpenChange,
    titleId,
    descriptionId,
    hasTitle,
    hasDescription,
  } = useDialog();
  const innerRef = React.useRef<HTMLDialogElement>(null);

  React.useLayoutEffect(() => {
    if (!open) return;
    const dialog = innerRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      tabIndex={-1}
      aria-labelledby={hasTitle ? titleId : undefined}
      aria-describedby={hasDescription ? descriptionId : undefined}
      {...props}
      ref={(node) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={join(styles.dialog, className)}
      onCancel={(event) => {
        props.onCancel?.(event);
        const vetoed = event.defaultPrevented;
        event.preventDefault();
        if (!vetoed) onOpenChange(false);
      }}
      onClose={(event) => {
        props.onClose?.(event);
        if (!event.currentTarget.open) onOpenChange(false);
      }}
      onClick={(event) => {
        props.onClick?.(event);
        if (
          closeOnBackdropClick &&
          event.target === event.currentTarget &&
          !event.defaultPrevented
        ) {
          onOpenChange(false);
        }
      }}
    >
      <div className={styles.body}>{children}</div>
    </dialog>
  );
};

const Title = ({ className, ...props }: React.ComponentProps<'h2'>) => {
  const { titleId, setHasTitle } = useDialog();

  React.useLayoutEffect(() => {
    setHasTitle(true);
    return () => setHasTitle(false);
  }, [setHasTitle]);

  return (
    <h2 {...props} id={titleId} className={join(styles.title, className)} />
  );
};

const Description = ({ className, ...props }: React.ComponentProps<'p'>) => {
  const { descriptionId, setHasDescription } = useDialog();

  React.useLayoutEffect(() => {
    setHasDescription(true);
    return () => setHasDescription(false);
  }, [setHasDescription]);

  return (
    <p
      {...props}
      id={descriptionId}
      className={join(styles.description, className)}
    />
  );
};

const Actions = ({ className, ...props }: React.ComponentProps<'div'>) => (
  <div {...props} className={join(styles.actions, className)} />
);

const Close = ({
  variant = 'secondary',
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) => {
  const { onOpenChange } = useDialog();

  return (
    <Button
      variant={variant}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onOpenChange(false);
      }}
    />
  );
};

export const Dialog = { Root, Content, Title, Description, Actions, Close };
