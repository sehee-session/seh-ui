import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const list = style({
  position: 'relative',
  isolation: 'isolate',
  display: 'flex',
  alignItems: 'center',
});

export const listVariants = styleVariants({
  underline: [
    list,
    {
      gap: vars.spacing.lg,
      borderBottom: `1px solid ${vars.color.border}`,
    },
  ],

  border: [list, { alignItems: 'stretch' }],
});

const tab = style({
  appearance: 'none',
  border: '1px solid transparent',
  background: 'transparent',
  color: vars.color.textDim,
  fontSize: vars.fontSize.md,
  fontWeight: vars.fontWeight.semibold,
  lineHeight: 1.5,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'color 200ms ease, background-color 150ms ease',

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '-2px',
  },

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },

  selectors: {
    '&[aria-selected="true"]': { color: vars.color.accent },
  },
});

export const tabVariants = styleVariants({
  underline: [
    tab,
    {
      borderWidth: '0 0 2px',
      marginBottom: '-1px',
      padding: vars.spacing.sm,

      selectors: {
        '&[aria-selected="true"]': { borderBottomColor: vars.color.accent },
        '[data-indicator] &[aria-selected="true"]': {
          borderBottomColor: 'transparent',
        },
      },
    },
  ],

  border: [
    tab,
    {
      flex: 1,
      borderColor: vars.color.border,
      borderRadius: 0,
      padding: `${vars.spacing.sm} ${vars.spacing.md}`,

      selectors: {
        '&:not(:first-child)': { borderLeftWidth: 0 },
        '&:hover:not(:disabled):not([aria-selected="true"])': {
          backgroundColor: vars.color.surface,
        },
        '&[aria-selected="true"]': {
          backgroundColor: vars.color.accent,
          borderColor: vars.color.accent,
          color: vars.color.onAccent,
        },
        '[data-indicator] &[aria-selected="true"]': {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
        },
        '&[aria-selected="true"]:focus-visible': {
          outlineColor: vars.color.onAccent,
          outlineOffset: '-4px',
        },
      },
    },
  ],
});

const indicator = style({
  position: 'absolute',
  zIndex: -1,
  left: 0,
  width: 0,
  pointerEvents: 'none',
  backgroundColor: vars.color.accent,

  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      selectors: {
        '&[data-ready]': { transition: 'left 200ms ease, width 200ms ease' },
      },
    },
  },
});

export const indicatorVariants = styleVariants({
  underline: [indicator, { bottom: '-1px', height: '2px' }],
  border: [indicator, { top: 0, bottom: 0 }],
});

export const panel = style({
  paddingTop: vars.spacing.lg,

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
  },

  selectors: {
    '&[hidden]': { display: 'none' },
  },
});
