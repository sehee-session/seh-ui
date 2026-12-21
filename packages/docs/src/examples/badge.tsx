import { Badge, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const variants = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;

const sizes = ['sm', 'md'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.md,
};

const BadgeExample = () => (
  <>
    {sizes.map((size) => (
      <div key={size} style={row}>
        {variants.map((variant) => (
          <Badge key={variant} variant={variant} size={size}>
            {variant}
          </Badge>
        ))}
      </div>
    ))}
  </>
);

export default BadgeExample;
