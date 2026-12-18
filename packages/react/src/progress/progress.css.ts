import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const reducedMotion = '(prefers-reduced-motion: reduce)';

const slide = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(250%)' },
});

const pulse = keyframes({
  '50%': { opacity: 0.35 },
});

const base = style({
  position: 'relative',
  boxSizing: 'border-box',
  width: '100%',
  overflow: 'hidden',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.border,
});

export const progressSizes = styleVariants({
  sm: [base, { height: vars.spacing.xs }],
  md: [base, { height: vars.spacing.sm }],
  lg: [base, { height: vars.size.md }],
});

export const bar = style({
  height: '100%',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.accent,
  transition: 'width 0.2s ease',

  '@media': {
    [reducedMotion]: { transition: 'none' },
  },
});

export const indeterminateBar = style({
  width: '40%',
  animation: `${slide} 1.4s cubic-bezier(0.37, 0, 0.63, 1) infinite`,

  '@media': {
    [reducedMotion]: {
      width: '100%',
      animation: `${pulse} 2s ease-in-out infinite`,
    },
  },
});
