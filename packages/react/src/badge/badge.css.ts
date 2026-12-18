import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.xs,
  boxSizing: 'border-box',
  border: '1px solid transparent',
  borderRadius: vars.radius.full,
  fontWeight: vars.fontWeight.medium,
  lineHeight: 1,
  whiteSpace: 'nowrap',
  verticalAlign: 'middle',
});

const filled = (color: string) => ({
  backgroundColor: color,
  color: vars.color.onAccent,
});

export const badgeVariants = styleVariants({
  neutral: [
    base,
    {
      backgroundColor: vars.color.surface,
      borderColor: vars.color.border,
      color: vars.color.text,
    },
  ],
  accent: [base, filled(vars.color.accent)],
  success: [base, filled(vars.color.success)],
  warning: [base, filled(vars.color.warning)],
  danger: [base, filled(vars.color.danger)],
});

export const badgeSizes = styleVariants({
  sm: {
    height: `calc(${vars.size.md} * 1.25)`,
    padding: `0 ${vars.spacing.sm}`,
    fontSize: vars.fontSize.xs,
  },

  md: {
    height: vars.size.lg,
    padding: `0 ${vars.spacing.sm}`,
    fontSize: vars.fontSize.sm,
  },
});
