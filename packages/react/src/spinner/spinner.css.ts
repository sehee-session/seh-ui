import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const reducedMotion = '(prefers-reduced-motion: reduce)';

const rotate = keyframes({
  to: { transform: 'rotate(360deg)' },
});

const stretch = keyframes({
  '0%': { strokeDasharray: '5 95', strokeDashoffset: '0' },
  '50%': { strokeDasharray: '70 30', strokeDashoffset: '-15' },
  '100%': { strokeDasharray: '5 95', strokeDashoffset: '-100' },
});

const pulse = keyframes({
  '50%': { opacity: 0.35 },
});

const base = style({
  position: 'relative',
  display: 'inline-flex',
  flexShrink: 0,
  verticalAlign: 'middle',
});

export const spinnerSizes = styleVariants({
  sm: [base, { width: vars.size.sm, height: vars.size.sm }],
  md: [base, { width: vars.size.md, height: vars.size.md }],
  lg: [base, { width: vars.size.lg, height: vars.size.lg }],
});

export const circle = style({
  width: '100%',
  height: '100%',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3.6,
  animation: `${rotate} 2s linear infinite`,

  '@media': {
    [reducedMotion]: { animation: 'none' },
  },
});

export const track = style({
  opacity: 0.2,
});

export const arc = style({
  strokeLinecap: 'round',
  strokeDasharray: '5 95',
  animation: `${stretch} 1.5s cubic-bezier(0.37, 0, 0.63, 1) infinite`,

  '@media': {
    [reducedMotion]: {
      strokeDasharray: '25 75',
      animation: `${pulse} 2s ease-in-out infinite`,
    },
  },
});
