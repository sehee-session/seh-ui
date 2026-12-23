import { styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const text = (fontSize: string, fontWeight: string) => ({
  margin: 0,
  fontSize,
  fontWeight,
});

export const typographyVariants = styleVariants({
  h1: text(vars.fontSize['4xl'], vars.fontWeight.bold),
  h2: text(vars.fontSize['3xl'], vars.fontWeight.bold),
  h3: text(vars.fontSize['2xl'], vars.fontWeight.semibold),
  h4: text(vars.fontSize.xl, vars.fontWeight.semibold),
  h5: text(vars.fontSize.lg, vars.fontWeight.medium),
  h6: text(vars.fontSize.md, vars.fontWeight.medium),
  p: text(vars.fontSize.md, vars.fontWeight.regular),
});
