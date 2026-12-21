import { Button, buttonClassName, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const variants = [
  'primary',
  'neutral',
  'secondary',
  'ghost',
  'danger',
] as const;

const sizes = ['sm', 'md', 'lg'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.md,
};

const Plus = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden>
    <path d="M8 3v10M3 8h10" strokeWidth="1.5" />
  </svg>
);

const ButtonExample = () => (
  <>
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
      <Button variant="icon" aria-label="추가">
        <Plus />
      </Button>
    </div>
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
      <Button variant="icon" aria-label="추가" disabled>
        <Plus />
      </Button>
    </div>
    {sizes.map((size) => (
      <div key={size} style={row}>
        <Button size={size}>{size}</Button>
        <Button size={size} variant="secondary">
          <Plus />
          {size}
        </Button>
        <Button size={size} variant="icon" aria-label={`추가 ${size}`}>
          <Plus />
        </Button>
      </div>
    ))}
    <div style={row}>
      <a href="#/button" className={buttonClassName()}>
        링크 버튼
      </a>
      <a href="#/button" className={buttonClassName({ variant: 'secondary' })}>
        <Plus />
        아이콘과 글자
      </a>
    </div>
  </>
);

export default ButtonExample;
