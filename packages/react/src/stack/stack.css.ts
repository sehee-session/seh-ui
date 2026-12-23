import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  display: 'flex',
});

export const directions = styleVariants({
  vertical: [base, { flexDirection: 'column' }],
  horizontal: [base, { flexDirection: 'row' }],
});

export const gaps = styleVariants(vars.spacing, (gap) => ({ gap }));

export const aligns = styleVariants({
  start: { alignItems: 'flex-start' },
  center: { alignItems: 'center' },
  end: { alignItems: 'flex-end' },
  stretch: { alignItems: 'stretch' },
  baseline: { alignItems: 'baseline' },
});

export const justifies = styleVariants({
  start: { justifyContent: 'flex-start' },
  center: { justifyContent: 'center' },
  end: { justifyContent: 'flex-end' },
  between: { justifyContent: 'space-between' },
});

export const wrapped = style({
  flexWrap: 'wrap',
});
