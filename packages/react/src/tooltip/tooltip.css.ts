import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const root = style({
  position: 'relative',
  display: 'inline-flex',
});

const base = style({
  position: 'absolute',
  zIndex: 1,
  boxSizing: 'border-box',
  width: 'max-content',
  maxWidth: '16rem',
  padding: `${vars.spacing.xs} ${vars.spacing.sm}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.text,
  color: vars.color.bg,
  fontSize: vars.fontSize.sm,
  lineHeight: 1.4,
  pointerEvents: 'none',

  selectors: {
    '&[hidden]': { display: 'none' },
  },
});

export const tooltipPlacements = styleVariants({
  top: [
    base,
    {
      bottom: `calc(100% + ${vars.spacing.xs})`,
      left: '50%',
      transform: 'translateX(-50%)',
    },
  ],
  bottom: [
    base,
    {
      top: `calc(100% + ${vars.spacing.xs})`,
      left: '50%',
      transform: 'translateX(-50%)',
    },
  ],
  left: [
    base,
    {
      right: `calc(100% + ${vars.spacing.xs})`,
      top: '50%',
      transform: 'translateY(-50%)',
    },
  ],
  right: [
    base,
    {
      left: `calc(100% + ${vars.spacing.xs})`,
      top: '50%',
      transform: 'translateY(-50%)',
    },
  ],
});
