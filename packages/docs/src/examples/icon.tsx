import { Button, Icon, type IconName, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

const names: IconName[] = [
  'close',
  'sun',
  'moon',
  'monitor',
  'expand',
  'check',
  'info',
  'success',
  'error',
  'warning',
  'prev',
  'next',
  'up',
  'down',
  'sort',
  'save',
  'write',
  'edit',
  'delete',
  'preview',
  'image',
  'copy',
  'copySuccess',
  'bold',
  'italic',
  'lineThrough',
  'code',
  'link',
  'ul',
  'ol',
  'table',
  'settings',
  'signOut',
  'withdrawal',
  'latest',
  'series',
  'story',
  'empty',
];

const sizes = ['sm', 'md', 'lg'] as const;

const Heart = (props: ComponentProps<'svg'>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 20 12 20z" />
  </svg>
);

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const IconExample = () => (
  <>
    <div style={row}>
      {names.map((name) => (
        <Icon key={name} icon={name} size="lg" label={name} />
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Icon key={size} icon="success" size={size} />
      ))}
      <Icon icon="error" style={{ color: vars.color.danger }} />
      <Icon icon={Heart} size="lg" style={{ color: vars.color.accent }} />
    </div>
    <div style={row}>
      <Button variant="secondary">
        <Icon icon="check" />
        저장
      </Button>
      <Button variant="icon" aria-label="닫기">
        <Icon icon="close" />
      </Button>
    </div>
  </>
);

export default IconExample;
