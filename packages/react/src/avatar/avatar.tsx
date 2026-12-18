import { type ComponentProps, useState } from 'react';
import { avatarSizes, image } from './avatar.css';

export type AvatarSize = keyof typeof avatarSizes;

type AvatarProps = Omit<ComponentProps<'span'>, 'children'> & {
  name: string;
  src?: string | null;
  size?: AvatarSize;
};

const toInitial = (name: string) =>
  Array.from(name.trim().normalize('NFC'))[0]?.toUpperCase();

export const Avatar = ({
  name,
  src,
  size = 'md',
  className,
  ...props
}: AvatarProps) => {
  const [failedSrc, setFailedSrc] = useState<string>();

  return (
    <span
      role="img"
      aria-label={name}
      {...props}
      className={[avatarSizes[size], className].filter(Boolean).join(' ')}
    >
      {src && src !== failedSrc ? (
        <img
          className={image}
          src={src}
          alt=""
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span aria-hidden>{toInitial(name)}</span>
      )}
    </span>
  );
};
