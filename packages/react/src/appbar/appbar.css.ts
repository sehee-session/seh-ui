import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const inset = (side: 'top' | 'right' | 'left', space: string) =>
  `calc(${space} + env(safe-area-inset-${side}, 0px))`;

export const root = style({
  position: 'sticky',
  top: 0,
  zIndex: 20,
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  width: '100%',
  minHeight: vars.size['3xl'],
  paddingTop: inset('top', vars.spacing.sm),
  paddingRight: inset('right', vars.spacing.md),
  paddingBottom: vars.spacing.sm,
  paddingLeft: inset('left', vars.spacing.md),
  backgroundColor: vars.color.bg,
  color: vars.color.text,
});

const heading = style({
  fontSize: vars.fontSize.xl,
  fontWeight: vars.fontWeight.bold,
  letterSpacing: '-0.04em',
});

const leadingLayout = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  gap: vars.spacing.xs,
});

export const leading = style([heading, leadingLayout]);

export const title = style([
  heading,
  {
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
]);

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  gap: vars.spacing.sm,
  marginLeft: 'auto',
  paddingLeft: vars.spacing.sm,
});

const target = `:where(.${leadingLayout}, .${actions}) > :where(a, button)`;

globalStyle(target, { position: 'relative' });

globalStyle(`${target}::after`, {
  content: '""',
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: '100%',
  height: '100%',
  minWidth: vars.size['2xl'],
  minHeight: vars.size['2xl'],
  transform: 'translate(-50%, -50%)',
});
