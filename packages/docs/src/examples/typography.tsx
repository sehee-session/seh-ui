import { Typography, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'] as const;

const column: CSSProperties = {
  display: 'grid',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const TypographyExample = () => (
  <>
    <div style={column}>
      {variants.map((variant) => (
        <Typography key={variant} variant={variant}>
          {variant} · 다람쥐 헌 쳇바퀴에 타고파
        </Typography>
      ))}
    </div>
    <Typography variant="h4" as="h2">
      h2 태그, h4 모양
    </Typography>
  </>
);

export default TypographyExample;
