import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const dialog = style({
  boxSizing: 'border-box',
  width: `min(32rem, calc(100% - ${vars.spacing.xl}))`,
  maxHeight: `calc(100% - ${vars.spacing.xl})`,
  margin: 'auto',
  padding: 0,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  boxShadow: vars.shadow.lg,
  backgroundColor: vars.color.bg,
  color: vars.color.text,
  textAlign: 'start',
  whiteSpace: 'normal',
  overscrollBehavior: 'contain',

  '::backdrop': {
    backgroundColor: 'rgb(0 0 0 / 0.5)',
  },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
  },
});

globalStyle(`:root:has(${dialog}[open])`, { overflow: 'hidden' });

export const body = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  padding: vars.spacing.lg,
});

export const title = style({
  margin: 0,
  fontSize: vars.fontSize.lg,
  fontWeight: vars.fontWeight.bold,
});

export const description = style({
  margin: 0,
  fontSize: vars.fontSize.md,
  color: vars.color.textDim,
});

export const actions = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: vars.spacing.sm,
});
