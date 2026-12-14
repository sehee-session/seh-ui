import { styleVariants } from '@vanilla-extract/css';
import { fieldSizes } from '../styles/field.css';
import { vars } from '../styles/theme.css';

export const inputSizes = styleVariants({
  sm: [fieldSizes.sm, { height: vars.size.xl }],
  md: [fieldSizes.md, { height: `calc(${vars.size.xl} * 1.25)` }],
  lg: [fieldSizes.lg, { height: vars.size['2xl'] }],
});
