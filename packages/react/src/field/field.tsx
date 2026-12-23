import * as React from 'react';
import * as styles from './field.css';
import { join } from '../utils/join';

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

const FieldContext = React.createContext<FieldContextValue | null>(null);

const useField = () => {
  const context = React.use(FieldContext);
  if (!context) throw new Error('Field.Root 안에서 사용해야 합니다.');
  return context;
};

type RootProps = React.ComponentProps<'div'> & {
  invalid?: boolean;
  disabled?: boolean;
};

const Root = ({
  invalid = false,
  disabled = false,
  className,
  ...props
}: RootProps) => {
  const id = React.useId();
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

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

const Label = ({ className, ...props }: React.ComponentProps<'label'>) => {
  const { controlId } = useField();

  return (
    <label
      {...props}
      htmlFor={controlId}
      className={join(styles.label, className)}
    />
  );
};

type ControlProps = {
  children: React.ReactElement<{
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

  if (!React.isValidElement(children)) {
    throw new Error('Field.Control에는 요소 하나를 넣어야 합니다.');
  }

  const describedby = join(
    children.props['aria-describedby'],
    hasDescription && descriptionId,
    invalid && hasError && errorId,
  );

  return React.cloneElement(children, {
    id: controlId,
    'aria-describedby': describedby || undefined,
    'aria-invalid': invalid || undefined,
    disabled: disabled || children.props.disabled,
  });
};

const Description = ({ className, ...props }: React.ComponentProps<'p'>) => {
  const { descriptionId, setHasDescription } = useField();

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

const ErrorMessage = ({ className, ...props }: React.ComponentProps<'p'>) => {
  const { errorId, invalid, setHasError } = useField();

  React.useLayoutEffect(() => {
    setHasError(true);
    return () => setHasError(false);
  }, [setHasError]);

  if (!invalid) return null;

  return (
    <p
      {...props}
      id={errorId}
      role="alert"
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
