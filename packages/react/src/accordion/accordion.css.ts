import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  borderTop: `1px solid ${vars.color.border}`,
});

export const item = style({
  borderBottom: `1px solid ${vars.color.border}`,
});

export const heading = style({
  display: 'flex',
  margin: 0,
});

export const trigger = style({
  display: 'flex',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.spacing.md,
  boxSizing: 'border-box',
  padding: `${vars.spacing.md} 0`,
  border: 0,
  background: 'none',
  color: vars.color.text,
  font: 'inherit',
  fontSize: vars.fontSize.md,
  fontWeight: vars.fontWeight.medium,
  textAlign: 'start',
  cursor: 'pointer',

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '2px',
  },

  ':disabled': {
    color: vars.color.textDim,
    cursor: 'not-allowed',
  },
});

export const chevron = style({
  flexShrink: 0,
  transition: 'transform 0.2s ease',

  '@media': {
    '(prefers-reduced-motion: reduce)': { transition: 'none' },
  },

  selectors: {
    [`${trigger}[aria-expanded="true"] &`]: {
      transform: 'rotate(180deg)',
    },
  },
});

export const panel = style({
  padding: `0 0 ${vars.spacing.md}`,
  color: vars.color.textDim,
  fontSize: vars.fontSize.md,

  selectors: {
    '&[hidden]': { display: 'none' },
  },
});
