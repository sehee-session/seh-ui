import { Avatar, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const sizes = ['sm', 'md', 'lg'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const photo = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="#9db8b1"/><circle cx="48" cy="38" r="18" fill="#fff"/><circle cx="48" cy="96" r="34" fill="#fff"/></svg>',
)}`;

const AvatarExample = () => (
  <>
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} name="희희" src={photo} />
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} name="희희" />
      ))}
      <Avatar name="sehee" />
      <Avatar name="깨진 이미지" src="data:image/png;base64,broken" />
    </div>
  </>
);

export default AvatarExample;
