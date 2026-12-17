import { type ComponentProps, type SyntheticEvent } from 'react';
import { Typography } from '../typography/typography';
import * as styles from './card.css';

export type CardDirection = keyof typeof styles.rootDirections;

const join = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ');

type RootProps = ComponentProps<'div'> & {
  direction?: CardDirection;
};

const Root = ({ direction = 'vertical', className, ...props }: RootProps) => (
  <div
    {...props}
    className={join(styles.rootDirections[direction], className)}
  />
);

type ThumbnailProps = Omit<ComponentProps<'img'>, 'src'> & {
  src?: string | null;
  fallbackSrc?: string;
};

const Thumbnail = ({
  src,
  fallbackSrc,
  alt = '',
  className,
  onError,
  ...props
}: ThumbnailProps) => {
  const handleError = (event: SyntheticEvent<HTMLImageElement, Event>) => {
    onError?.(event);
    if (!fallbackSrc) return;
    event.currentTarget.src = fallbackSrc;
  };

  return (
    <img
      {...props}
      src={src || fallbackSrc}
      alt={alt}
      className={join(styles.thumbnail, className)}
      onError={handleError}
    />
  );
};

const Content = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.content, className)} />
);

type TypographyProps = ComponentProps<typeof Typography>;

const Title = ({
  as = 'h2',
  className,
  ...props
}: Omit<TypographyProps, 'variant'>) => (
  <Typography
    {...props}
    variant="h5"
    as={as}
    className={join(styles.title, className)}
  />
);

const Description = ({
  className,
  ...props
}: Omit<TypographyProps, 'variant' | 'as'>) => (
  <Typography
    {...props}
    variant="p"
    className={join(styles.description, className)}
  />
);

const Footer = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.footer, className)} />
);

const Actions = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={join(styles.footer, styles.actions, className)} />
);

export const Card = {
  Root,
  Thumbnail,
  Content,
  Title,
  Description,
  Footer,
  Actions,
};
