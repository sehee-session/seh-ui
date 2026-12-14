import { styleVariants } from '@vanilla-extract/css';
import { fieldSizes, fieldVariants } from '../styles/field.css';
import { vars } from '../styles/theme.css';

export const textareaSizes = styleVariants({
  sm: [fieldSizes.sm, { paddingBlock: vars.spacing.xs }],
  md: [fieldSizes.md, { paddingBlock: vars.spacing.sm }],
  lg: [fieldSizes.lg, { paddingBlock: vars.spacing.md }],
});

export const textareaVariants = styleVariants({
  border: [fieldVariants.border, { display: 'block', resize: 'vertical' }],
  underline: [fieldVariants.underline, { display: 'block', resize: 'none' }],
});
