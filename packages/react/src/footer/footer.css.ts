import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const root = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: vars.spacing.xl,
  boxSizing: 'border-box',
  width: '100%',
  padding: `${vars.spacing['2xl']} ${vars.spacing.lg}`,
  paddingBottom: `calc(${vars.spacing.xl} + env(safe-area-inset-bottom, 0px))`,
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.surface,
  color: vars.color.textDim,
  fontSize: vars.fontSize.sm,
  lineHeight: 1.6,
});

export const brand = style({
  display: 'flex',
  flex: '1 1 16rem',
  flexDirection: 'column',
  gap: vars.spacing.sm,
  minWidth: 0,
});

export const links = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.spacing.sm,
  minWidth: '8rem',
});

export const linksTitle = style({
  margin: 0,
  color: vars.color.text,
  fontWeight: vars.fontWeight.semibold,
});

export const link = style({
  borderRadius: vars.radius.sm,
  color: vars.color.textDim,
  textDecoration: 'none',
  overflowWrap: 'anywhere',
  transition: 'color 150ms ease',

  ':hover': {
    color: vars.color.accent,
    textDecoration: 'underline',
  },

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '3px',
  },
});

export const bottom = style({
  display: 'flex',
  flexBasis: '100%',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: vars.spacing.sm,
  paddingTop: vars.spacing.lg,
  borderTop: `1px solid ${vars.color.border}`,
  fontSize: vars.fontSize.xs,
});
