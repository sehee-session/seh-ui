import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { fieldSizes } from '../styles/field.css';
import { vars } from '../styles/theme.css';

export const label = style({
  display: 'block',
  color: vars.color.textDim,
  fontSize: vars.fontSize.sm,
});

export const triggerSizes = styleVariants({
  sm: [fieldSizes.sm, { height: vars.size.xl }],
  md: [fieldSizes.md, { height: `calc(${vars.size.xl} * 1.25)` }],
  lg: [fieldSizes.lg, { height: vars.size['2xl'] }],
});

export const trigger = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.spacing.sm,
  textAlign: 'left',
  cursor: 'pointer',

  selectors: {
    '&[aria-expanded="true"]': { borderColor: vars.color.accent },
  },
});

export const value = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',

  selectors: {
    '&[data-placeholder]': { color: vars.color.textDim },
  },
});

export const icon = style({
  display: 'flex',
  flexShrink: 0,
  marginLeft: 'auto',
  color: vars.color.textDim,

  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: 'transform 150ms ease',
    },
  },

  selectors: {
    '[aria-expanded="true"] > &': { transform: 'rotate(180deg)' },
  },
});

export const popup = style({
  position: 'fixed',
  inset: 'auto',
  zIndex: 10,
  boxSizing: 'border-box',
  margin: 0,
  padding: vars.spacing.xs,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  backgroundColor: vars.color.bg,
  color: vars.color.text,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  boxShadow: vars.shadow.md,
});

export const item = style({
  display: 'grid',
  gridTemplateColumns: `${vars.size.md} minmax(0, 1fr)`,
  alignItems: 'center',
  gap: vars.spacing.sm,
  padding: `${vars.spacing.xs} ${vars.spacing.sm}`,
  borderRadius: vars.radius.sm,
  fontSize: vars.fontSize.md,
  cursor: 'pointer',
  userSelect: 'none',

  selectors: {
    '&[data-highlighted]': { backgroundColor: vars.color.surface },
    '&[aria-selected="true"]': { color: vars.color.accent },
    '&[aria-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
  },
});

export const itemIndicator = style({
  display: 'flex',
  height: vars.size.md,
});

export const itemText = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

globalStyle(`${icon} > svg, ${itemIndicator} > svg`, {
  width: vars.size.md,
  height: vars.size.md,
});
