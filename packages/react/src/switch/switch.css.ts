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
    '&:has(> :disabled)': { color: vars.color.textDim, cursor: 'not-allowed' },
  },
});

export const track = style({
  appearance: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  boxSizing: 'border-box',
  width: vars.size['2xl'],
  height: vars.size.lg,
  margin: 0,
  padding: `0 ${vars.spacing.xs}`,
  border: '1px solid transparent',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.borderStrong,
  cursor: 'pointer',

  '::before': {
    content: '""',
    boxSizing: 'border-box',
    width: vars.size.md,
    height: vars.size.md,
    border: '1px solid transparent',
    borderRadius: vars.radius.full,
    backgroundColor: vars.color.bg,
  },

  ':checked': { backgroundColor: vars.color.accent },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '3px',
  },

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },

  selectors: {
    '&:checked::before': {
      transform: `translateX(calc(${vars.size.lg} - 2px))`,
    },
  },

  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: 'background-color 150ms ease',

      '::before': { transition: 'transform 150ms ease' },
    },
  },
});
