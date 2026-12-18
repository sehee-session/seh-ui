import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  borderRadius: vars.radius.full,
  backgroundColor: vars.color.surface,
  color: vars.color.text,
  fontWeight: vars.fontWeight.medium,
  lineHeight: 1,
  userSelect: 'none',
});

export const avatarSizes = styleVariants({
  sm: [
    base,
    { width: vars.size.xl, height: vars.size.xl, fontSize: vars.fontSize.sm },
  ],
  md: [
    base,
    {
      width: vars.size['2xl'],
      height: vars.size['2xl'],
      fontSize: vars.fontSize.lg,
    },
  ],
  lg: [
    base,
    {
      width: vars.size['3xl'],
      height: vars.size['3xl'],
      fontSize: vars.fontSize['2xl'],
    },
  ],
});

export const image = style({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});
