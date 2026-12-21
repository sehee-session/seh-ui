import { type ComponentProps, useState } from 'react';
import { avatarSizes, image } from './avatar.css';
import { join } from '../utils/join';

export type AvatarSize = keyof typeof avatarSizes;

type AvatarProps = Omit<ComponentProps<'span'>, 'children'> & {
  name: string;
  src?: string | null;
  size?: AvatarSize;
};

const firstGrapheme = (text: string) => {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segments = new Intl.Segmenter(undefined, {
      granularity: 'grapheme',
    }).segment(text);
    return segments[Symbol.iterator]().next().value?.segment;
  }
  return Array.from(text)[0];
};

const toInitial = (name: string) =>
  firstGrapheme(name.trim().normalize('NFC'))?.toUpperCase();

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
      className={join(avatarSizes[size], className)}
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
