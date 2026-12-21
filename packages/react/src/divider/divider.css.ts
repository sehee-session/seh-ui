import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  flexShrink: 0,
  boxSizing: 'border-box',
  margin: 0,
  border: 0,
  backgroundColor: vars.color.border,
});

export const dividerOrientations = styleVariants({
  horizontal: [base, { width: '100%', height: '1px' }],
  vertical: [base, { alignSelf: 'stretch', width: '1px', minHeight: '1em' }],
});
