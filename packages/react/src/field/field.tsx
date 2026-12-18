import {
  type ComponentProps,
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  use,
  useId,
  useLayoutEffect,
  useState,
} from 'react';
import * as styles from './field.css';

type FieldContextValue = {
  controlId: string;
  descriptionId: string;
  errorId: string;
  invalid: boolean;
  disabled: boolean;
  hasDescription: boolean;
  hasError: boolean;
  setHasDescription: (value: boolean) => void;
  setHasError: (value: boolean) => void;
};

const FieldContext = createContext<FieldContextValue | null>(null);

const useField = () => {
  const context = use(FieldContext);
  if (!context) throw new Error('Field.Root 안에서 사용해야 합니다.');
  return context;
};

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = ComponentProps<'div'> & {
  invalid?: boolean;
  disabled?: boolean;
};

const Root = ({
  invalid = false,
  disabled = false,
  className,
  ...props
}: RootProps) => {
  const id = useId();
  const [hasDescription, setHasDescription] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <FieldContext
      value={{
        controlId: `${id}-control`,
        descriptionId: `${id}-description`,
        errorId: `${id}-error`,
        invalid,
        disabled,
        hasDescription,
        hasError,
        setHasDescription,
        setHasError,
      }}
    >
      <div
        {...props}
        data-disabled={disabled || undefined}
        data-invalid={invalid || undefined}
        className={join(styles.root, className)}
      />
    </FieldContext>
  );
};

const Label = ({ className, ...props }: ComponentProps<'label'>) => {
  const { controlId } = useField();

  return (
    <label
      htmlFor={controlId}
      {...props}
      className={join(styles.label, className)}
    />
  );
};

type ControlProps = {
  children: ReactElement<{
    id?: string;
    disabled?: boolean;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
  }>;
};

const Control = ({ children }: ControlProps) => {
  const {
    controlId,
    descriptionId,
    errorId,
    invalid,
    disabled,
    hasDescription,
    hasError,
  } = useField();

  if (!isValidElement(children)) {
    throw new Error('Field.Control에는 요소 하나를 넣어야 합니다.');
  }

  const describedby = [
    children.props['aria-describedby'],
    hasDescription && descriptionId,
    invalid && hasError && errorId,
  ]
    .filter(Boolean)
    .join(' ');

  return cloneElement(children, {
    id: controlId,
    'aria-describedby': describedby || undefined,
    'aria-invalid': invalid || undefined,
    disabled: disabled || children.props.disabled,
  });
};

const Description = ({ className, ...props }: ComponentProps<'p'>) => {
  const { descriptionId, setHasDescription } = useField();

  useLayoutEffect(() => {
    setHasDescription(true);
    return () => setHasDescription(false);
  }, [setHasDescription]);

  return (
    <p
      id={descriptionId}
      {...props}
      className={join(styles.description, className)}
    />
  );
};

const ErrorMessage = ({ className, ...props }: ComponentProps<'p'>) => {
  const { errorId, invalid, setHasError } = useField();

  useLayoutEffect(() => {
    setHasError(true);
    return () => setHasError(false);
  }, [setHasError]);

  if (!invalid) return null;

  return (
    <p
      id={errorId}
      role="alert"
      {...props}
      className={join(styles.error, className)}
    />
  );
};

export const Field = {
  Root,
  Label,
  Control,
  Description,
  Error: ErrorMessage,
};
