import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const wrapper = style({
  width: '100%',
  overflowX: 'auto',
});

export const root = style({
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: vars.fontSize.md,
  color: vars.color.text,
});

export const caption = style({
  padding: `${vars.spacing.sm} 0`,
  color: vars.color.textDim,
  fontSize: vars.fontSize.sm,
  textAlign: 'start',
});

export const header = style({
  backgroundColor: vars.color.surface,
});

export const row = style({
  borderBottom: `1px solid ${vars.color.border}`,
});

export const head = style({
  padding: `${vars.spacing.sm} ${vars.spacing.md}`,
  fontWeight: vars.fontWeight.semibold,
  textAlign: 'start',
  whiteSpace: 'nowrap',
});

export const cell = style({
  padding: `${vars.spacing.sm} ${vars.spacing.md}`,
  textAlign: 'start',
});
