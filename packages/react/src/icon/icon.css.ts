import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const rotate = keyframes({
  to: { transform: 'rotate(360deg)' },
});

const base = style({
  flexShrink: 0,
  verticalAlign: 'middle',
});

export const iconSizes = styleVariants({
  sm: [base, { width: vars.size.sm, height: vars.size.sm }],
  md: [base, { width: vars.size.md, height: vars.size.md }],
  lg: [base, { width: vars.size.lg, height: vars.size.lg }],
});

export const spin = style({
  animation: `${rotate} 1s linear infinite`,

  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});
