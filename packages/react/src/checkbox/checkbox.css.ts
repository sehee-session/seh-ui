import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const root = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
  color: vars.color.text,
  lineHeight: 1.5,
  cursor: 'pointer',

  selectors: {
    '&:has(:disabled)': { opacity: 0.5, cursor: 'not-allowed' },
  },
});

const invalid = '&[aria-invalid]:not([aria-invalid="false"])';

export const box = style({
  appearance: 'none',
  display: 'inline-grid',
  placeContent: 'center',
  flexShrink: 0,
  boxSizing: 'border-box',
  width: vars.size.md,
  height: vars.size.md,
  margin: 0,
  border: `1px solid ${vars.color.borderStrong}`,
  borderRadius: vars.radius.sm,
  backgroundColor: 'transparent',
  cursor: 'inherit',
  transition: 'background-color 150ms ease, border-color 150ms ease',

  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '2px',
    },
    [invalid]: { borderColor: vars.color.danger },
    '&:checked, &:indeterminate': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accent,
    },
    '&:checked::after': {
      content: '""',
      width: `calc(${vars.size.md} * 0.3)`,
      height: `calc(${vars.size.md} * 0.6)`,
      border: `solid ${vars.color.onAccent}`,
      borderWidth: '0 2px 2px 0',
      transform: 'translateY(-10%) rotate(45deg)',
    },
    '&:indeterminate::after': {
      content: '""',
      width: `calc(${vars.size.md} * 0.6)`,
      height: 0,
      border: `solid ${vars.color.onAccent}`,
      borderWidth: '2px 0 0',
      transform: 'none',
    },
  },
});
