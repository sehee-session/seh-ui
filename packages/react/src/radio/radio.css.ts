import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const invalid = '&[aria-invalid]:not([aria-invalid="false"])';

export const radio = style({
  appearance: 'none',
  flexShrink: 0,
  boxSizing: 'border-box',
  width: vars.size.md,
  height: vars.size.md,
  margin: 0,
  border: `1px solid ${vars.color.borderStrong}`,
  borderRadius: vars.radius.full,
  backgroundColor: 'transparent',
  cursor: 'pointer',
  transition: 'border-color 150ms ease, box-shadow 150ms ease',

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '2px',
  },

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },

  selectors: {
    '&:checked': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accent,
      boxShadow: `inset 0 0 0 calc(${vars.size.md} / 5) ${vars.color.bg}`,
    },
    [invalid]: { borderColor: vars.color.danger },
  },

  '@media': {
    '(forced-colors: active)': { appearance: 'auto' },
  },
});

export const radioLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
  color: vars.color.text,
  fontSize: vars.fontSize.sm,
  lineHeight: 1.5,
  cursor: 'pointer',

  selectors: {
    '&:has(:disabled)': { color: vars.color.textDim, cursor: 'not-allowed' },
  },
});
