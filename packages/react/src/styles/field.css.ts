import { createVar, style, styleVariants } from '@vanilla-extract/css';
import { vars } from './theme.css';

export const inset = createVar();

const base = style({
  boxSizing: 'border-box',
  width: '100%',
  padding: `0 ${inset}`,
  border: `1px solid ${vars.color.borderStrong}`,
  backgroundColor: 'transparent',
  color: vars.color.text,
  fontFamily: 'inherit',
  lineHeight: 1.5,
  caretColor: vars.color.accent,
  transition: 'border-color 150ms ease',

  '::placeholder': {
    color: vars.color.textDim,
    opacity: 1,
  },

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

const invalid = '&[aria-invalid]:not([aria-invalid="false"])';

export const fieldVariants = styleVariants({
  border: [
    base,
    {
      borderRadius: vars.radius.md,

      selectors: {
        '&:focus-visible': {
          borderColor: vars.color.accent,
          outline: `2px solid ${vars.color.accent}`,
          outlineOffset: '-1px',
        },
        [invalid]: { borderColor: vars.color.danger },
        [`${invalid}:focus-visible`]: { outlineColor: vars.color.danger },
      },
    },
  ],

  underline: [
    base,
    {
      borderWidth: '0 0 2px',
      borderRadius: 0,
      paddingInline: vars.spacing.sm,
      fontWeight: vars.fontWeight.medium,

      selectors: {
        '&:focus-visible': {
          borderColor: vars.color.accent,
          outline: '2px solid transparent',
        },
        [invalid]: { borderColor: vars.color.danger },
      },
    },
  ],
});

const touchReadable = (fontSize: string) => ({
  fontSize,
  '@media': { '(pointer: coarse)': { fontSize: vars.fontSize.md } },
});

export const fieldSizes = {
  sm: {
    vars: { [inset]: vars.spacing.sm },
    ...touchReadable(vars.fontSize.xs),
  },
  md: {
    vars: { [inset]: vars.spacing.md },
    ...touchReadable(vars.fontSize.sm),
  },
  lg: { vars: { [inset]: vars.spacing.lg }, fontSize: vars.fontSize.md },
};

export type FieldVariant = keyof typeof fieldVariants;
export type FieldSize = keyof typeof fieldSizes;
