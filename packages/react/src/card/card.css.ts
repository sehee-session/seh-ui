import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const rootBase = style({
  width: '100%',
  overflow: 'hidden',
});

export const rootDirections = styleVariants({
  vertical: [rootBase, { display: 'flex', flexDirection: 'column' }],
  horizontal: [
    rootBase,
    {
      display: 'grid',
      gridTemplateColumns: '10rem minmax(0, 1fr)',
      alignItems: 'center',
      '@media': {
        'screen and (max-width: 600px)': {
          gridTemplateColumns: '7rem minmax(0, 1fr)',
        },
      },
    },
  ],
});

export const thumbnail = style({
  display: 'block',
  width: '100%',
  aspectRatio: '16 / 9',
  objectFit: 'cover',
});

export const content = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.sm,
  padding: vars.spacing.md,
});

const clamp = (lines: number) =>
  style({
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: lines,
    WebkitBoxOrient: 'vertical',
  });

export const title = style([
  clamp(1),
  {
    color: vars.color.text,
    lineHeight: 1.4,
  },
]);

export const description = style([
  clamp(2),
  {
    color: vars.color.textDim,
    lineHeight: 1.6,
  },
]);

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
  gridColumn: '1 / -1',
  padding: `0 ${vars.spacing.md} ${vars.spacing.md}`,
  color: vars.color.textDim,
  fontSize: vars.fontSize.xs,
});

export const actions = style({
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
});
