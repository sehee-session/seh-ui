import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const label = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
  color: vars.color.text,
  fontSize: vars.fontSize.sm,
  cursor: 'pointer',

  selectors: {
    '&:has(input:disabled)': {
      color: vars.color.textDim,
      cursor: 'not-allowed',
    },
  },
});

export const root = style({
  position: 'relative',
  display: 'inline-flex',
  flexShrink: 0,
  width: vars.size['2xl'],
  height: vars.size.lg,
});

export const input = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  margin: 0,
  opacity: 0,
  cursor: 'inherit',
  zIndex: 1,

  ':disabled': { cursor: 'not-allowed' },
});

export const track = style({
  display: 'inline-flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  width: '100%',
  height: '100%',
  padding: `0 ${vars.spacing.xs}`,
  border: '1px solid transparent',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.borderStrong,
  pointerEvents: 'none',

  selectors: {
    [`${input}:checked + &`]: { backgroundColor: vars.color.accent },
    [`${input}:focus-visible + &`]: {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '3px',
    },
    [`${input}:disabled + &`]: { opacity: 0.5 },
  },

  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: 'background-color 150ms ease',
    },
  },
});

export const thumb = style({
  boxSizing: 'border-box',
  width: vars.size.md,
  height: vars.size.md,
  border: '1px solid transparent',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.bg,

  selectors: {
    [`${input}:checked + ${track} > &`]: {
      transform: `translateX(calc(${vars.size.lg} - 2px))`,
    },
  },

  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: 'transform 150ms ease',
    },
  },
});
