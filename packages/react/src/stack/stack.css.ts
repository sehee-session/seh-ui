import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  display: 'flex',
});

export const directions = styleVariants({
  vertical: [base, { flexDirection: 'column' }],
  horizontal: [base, { flexDirection: 'row', alignItems: 'center' }],
});

export const gaps = styleVariants(vars.spacing, (gap) => ({ gap }));
