import {
  createVar,
  globalStyle,
  style,
  styleVariants,
} from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const box = createVar();
const glyph = createVar();

export const triggerSizes = styleVariants({
  sm: { vars: { [box]: vars.size.xl, [glyph]: vars.size.sm } },
  md: {
    vars: { [box]: `calc(${vars.size.xl} * 1.25)`, [glyph]: vars.size.md },
  },
  lg: { vars: { [box]: vars.size['2xl'], [glyph]: vars.size.lg } },
});

export const trigger = style({});

globalStyle(`button.${trigger}`, {
  justifyContent: 'center',
  width: box,
  height: box,
  padding: 0,
  border: 'none',
  borderRadius: vars.radius.md,
  color: vars.color.text,
  transition: 'background-color 150ms ease',
});

globalStyle(`button.${trigger}:hover:not(:disabled)`, {
  backgroundColor: vars.color.surface,
});

globalStyle(`button.${trigger}:focus-visible`, {
  outline: `2px solid ${vars.color.accent}`,
  outlineOffset: '3px',
});

globalStyle(`button.${trigger} > svg`, {
  width: glyph,
  height: glyph,
});

export const option = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
});
