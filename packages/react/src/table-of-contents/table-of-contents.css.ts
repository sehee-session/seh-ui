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
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const item = style({
  margin: 0,
});

const duration = '300ms';

export const rail = style({
  position: 'absolute',
  insetBlockStart: 0,
  insetInlineStart: 0,
  width: '100%',
  height: '100%',
  overflow: 'visible',
  pointerEvents: 'none',
});

export const railTrack = style({
  fill: 'none',
  stroke: vars.color.border,
  strokeWidth: 1,
});

export const railActive = style({
  fill: 'none',
  stroke: vars.color.text,
  strokeWidth: 1,

  selectors: {
    '&[data-animated]': {
      transition: `stroke-dasharray ${duration} ease, stroke-dashoffset ${duration} ease`,
    },
  },

  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const link = style({
  display: 'block',
  padding: `${vars.spacing.xs} ${vars.spacing.sm}`,
  color: vars.color.textDim,
  lineHeight: 1.4,
  textDecoration: 'none',
  transition: `color ${duration} ease`,

  ':hover': {
    color: vars.color.text,
  },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '-2px',
  },

  selectors: {
    '&[aria-current="location"], &[data-visible]': {
      color: vars.color.text,
      fontWeight: vars.fontWeight.medium,
    },
  },

  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const linkDepths = styleVariants({
  1: {
    paddingInlineStart: vars.spacing.md,
  },
  2: {
    paddingInlineStart: `calc(${vars.spacing.md} * 2)`,
  },
  3: {
    paddingInlineStart: `calc(${vars.spacing.md} * 3)`,
  },
});
