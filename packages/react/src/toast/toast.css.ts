import {
  globalStyle,
  keyframes,
  style,
  styleVariants,
} from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';
import { TOAST_EXIT_MS } from './toast-store';

const reducedMotion = '(prefers-reduced-motion: reduce)';
const peek = '0.6rem';
const offscreen = `translateY(calc(-100% - ${vars.spacing.md}))`;

const slideIn = keyframes({
  from: { opacity: 0, transform: offscreen },
});

const slideOut = keyframes({
  to: { opacity: 0, transform: offscreen },
});

const iconIn = keyframes({
  from: { opacity: 0, transform: 'scale(0.8)' },
});

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const viewport = style({
  position: 'fixed',
  top: vars.spacing.lg,
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 9999,
  boxSizing: 'border-box',
  width: `calc(100% - ${vars.spacing.xl})`,
  maxWidth: '24rem',
  padding: vars.spacing.sm,
  pointerEvents: 'none',
});

export const toast = style({
  position: 'absolute',
  top: vars.spacing.sm,
  left: vars.spacing.sm,
  right: vars.spacing.sm,
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.md,
  boxSizing: 'border-box',
  padding: vars.spacing.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  background: vars.color.bg,
  color: vars.color.text,
  boxShadow: vars.shadow.md,
  zIndex: 'calc(10 - var(--toast-index))',
  transform: `translateX(var(--toast-swipe-x, 0px)) translateY(calc(var(--toast-index) * ${peek})) scale(calc(1 - var(--toast-index) * 0.05))`,
  transformOrigin: 'bottom center',
  pointerEvents: 'auto',
  touchAction: 'pan-y',
  animation: `${slideIn} ${TOAST_EXIT_MS}ms ease-out backwards`,
  transition: `transform ${TOAST_EXIT_MS}ms ease, opacity ${TOAST_EXIT_MS}ms ease`,

  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      right: 0,
      top: '100%',
      height: vars.spacing.sm,
    },

    '&[data-state="closing"]': {
      animation: `${slideOut} ${TOAST_EXIT_MS}ms ease-in both`,
      pointerEvents: 'none',
    },

    '&[data-swiping]': {
      transition: 'none',
      userSelect: 'none',
    },

    '&[data-state="closing"][data-swiped]': {
      animation: 'none',
      opacity: 0,
    },

    '&[data-hidden]': {
      opacity: 0,
      pointerEvents: 'none',
    },
  },

  '@media': {
    [reducedMotion]: {
      animation: 'none',
      transition: 'none',

      selectors: {
        '&[data-state="closing"]': {
          animation: 'none',
          opacity: 0,
        },
      },
    },
  },
});

globalStyle(
  `${viewport}:hover > ${toast}:not([data-hidden]), ${viewport}:focus-within > ${toast}:not([data-hidden])`,
  {
    transform: `translateX(var(--toast-swipe-x, 0px)) translateY(calc(var(--toast-offset) * 1px + var(--toast-index) * ${vars.spacing.sm})) scale(1)`,
  },
);

const icon = style({
  display: 'inline-flex',
  flexShrink: 0,
  animation: `${iconIn} ${TOAST_EXIT_MS}ms ease backwards`,

  '@media': {
    [reducedMotion]: { animation: 'none' },
  },
});

globalStyle(`${icon} > svg`, {
  width: vars.size.md,
  height: vars.size.md,
});

export const iconVariants = styleVariants({
  info: [icon, { color: vars.color.text }],
  success: [icon, { color: vars.color.success }],
  error: [icon, { color: vars.color.danger }],
  warning: [icon, { color: vars.color.warning }],
  loading: [
    icon,
    {
      animation: `${spin} 1s linear infinite`,

      '@media': {
        [reducedMotion]: { animation: 'none' },
      },
    },
  ],
});

export const content = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: vars.spacing.xs,
  minWidth: 0,
});

export const message = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  lineHeight: 1.5,
  wordBreak: 'break-word',
});

export const description = style({
  fontSize: vars.fontSize.xs,
  color: vars.color.textDim,
  lineHeight: 1.5,
  wordBreak: 'break-word',
});

globalStyle(`${description} a`, {
  textDecoration: 'underline',
  fontWeight: vars.fontWeight.medium,
});
