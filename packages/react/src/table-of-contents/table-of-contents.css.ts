import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.sm,
  fontSize: vars.fontSize.sm,
});

export const title = style({
  margin: 0,
  color: vars.color.textDim,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.medium,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  borderInlineStart: `1px solid ${vars.color.border}`,
});

export const item = style({
  margin: 0,
});

export const link = style({
  display: 'block',
  marginInlineStart: '-1px',
  padding: `${vars.spacing.xs} ${vars.spacing.sm}`,
  borderInlineStart: '1px solid transparent',
  color: vars.color.textDim,
  lineHeight: 1.4,
  textDecoration: 'none',

  ':hover': {
    color: vars.color.text,
  },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '-2px',
  },

  selectors: {
    '&[aria-current="location"]': {
      borderInlineStartColor: vars.color.text,
      color: vars.color.text,
      fontWeight: vars.fontWeight.medium,
    },
  },
});

export const linkDepths = styleVariants({
  1: { paddingInlineStart: vars.spacing.sm },
  2: { paddingInlineStart: vars.spacing.md },
  3: { paddingInlineStart: vars.spacing.lg },
});
