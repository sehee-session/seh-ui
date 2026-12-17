import { styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const text = (
  fontSize: keyof typeof vars.fontSize,
  fontWeight: keyof typeof vars.fontWeight,
) => ({
  margin: 0,
  fontSize: vars.fontSize[fontSize],
  fontWeight: vars.fontWeight[fontWeight],
});

export const typographyVariants = styleVariants({
  h1: text('4xl', 'bold'),
  h2: text('3xl', 'bold'),
  h3: text('2xl', 'semibold'),
  h4: text('xl', 'semibold'),
  h5: text('lg', 'medium'),
  h6: text('md', 'medium'),
  p: text('md', 'regular'),
});
