import { Button, Input, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const variants = ['border', 'underline'] as const;

const sizes = ['sm', 'md', 'lg'] as const;

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  maxWidth: '24rem',
  marginBottom: vars.spacing.xl,
};

const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
};

const InputExample = () => (
  <>
    {variants.map((variant) => (
      <div key={variant} style={column}>
        {sizes.map((size) => (
          <div key={size} style={row}>
            <Input
              variant={variant}
              size={size}
              aria-label={`${variant} ${size}`}
              placeholder={`${variant} ${size}`}
            />
            <Button size={size}>저장</Button>
          </div>
        ))}
        <Input
          variant={variant}
          aria-label={`${variant} 오류`}
          aria-invalid
          defaultValue="잘못된 값"
        />
        <Input
          variant={variant}
          aria-label={`${variant} 비활성`}
          disabled
          defaultValue="비활성"
        />
      </div>
    ))}
  </>
);

export default InputExample;
