import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  flexShrink: 0,
  verticalAlign: 'middle',
});

export const iconSizes = styleVariants({
  sm: [base, { width: vars.size.sm, height: vars.size.sm }],
  md: [base, { width: vars.size.md, height: vars.size.md }],
  lg: [base, { width: vars.size.lg, height: vars.size.lg }],
});
