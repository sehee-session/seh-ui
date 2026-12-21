import {
  createVar,
  globalStyle,
  style,
  styleVariants,
} from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const height = createVar();
const iconSize = createVar();

const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.spacing.sm,
  boxSizing: 'border-box',
  height,
  border: '1px solid transparent',
  borderRadius: vars.radius.md,
  fontWeight: vars.fontWeight.medium,
  lineHeight: 1.5,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'background-color 150ms ease, opacity 150ms ease',

  ':focus-visible': {
    outline: `2px solid ${vars.color.accent}`,
    outlineOffset: '3px',
  },

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

globalStyle(`${base} > svg`, {
  width: iconSize,
  height: iconSize,
});

export const buttonSizes = styleVariants({
  sm: {
    vars: { [height]: vars.size.xl, [iconSize]: vars.size.sm },
    padding: `0 ${vars.spacing.sm}`,
    fontSize: vars.fontSize.xs,
  },

  md: {
    vars: {
      [height]: `calc(${vars.size.xl} * 1.25)`,
      [iconSize]: vars.size.md,
    },
    padding: `0 ${vars.spacing.md}`,
    fontSize: vars.fontSize.sm,
  },

  lg: {
    vars: { [height]: vars.size['2xl'], [iconSize]: vars.size.lg },
    padding: `0 ${vars.spacing.lg}`,
    fontSize: vars.fontSize.md,
  },
});

const filled = (color: string, textColor: string = vars.color.onAccent) => ({
  backgroundColor: color,
  borderColor: color,
  color: textColor,

  selectors: {
    '&:hover:not(:disabled)': { opacity: 0.9 },
  },
});

const ghost = style({
  backgroundColor: 'transparent',
  color: vars.color.text,

  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: vars.color.surface },
  },
});

export const buttonVariants = styleVariants({
  primary: [base, filled(vars.color.accent)],

  neutral: [base, filled(vars.color.text, vars.color.bg)],

  secondary: [
    base,
    {
      backgroundColor: vars.color.bg,
      borderColor: vars.color.borderStrong,
      color: vars.color.text,

      selectors: {
        '&:hover:not(:disabled)': { backgroundColor: vars.color.surface },
      },
    },
  ],

  ghost: [base, ghost],

  icon: [base, ghost, { padding: 0, width: height, border: 'none' }],

  danger: [base, filled(vars.color.danger)],
});
