import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.sm,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  fontSize: vars.fontSize.sm,
});

export const item = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.sm,

  selectors: {
    '&:not(:first-child)::before': {
      content: '"/" / ""',
      color: vars.color.textDim,
    },
  },
});

export const link = style({
  color: vars.color.textDim,
  textDecoration: 'none',

  ':hover': {
    color: vars.color.text,
    textDecoration: 'underline',
  },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '2px',
    borderRadius: vars.radius.sm,
  },
});

export const page = style({
  color: vars.color.text,
  fontWeight: vars.fontWeight.medium,
});
