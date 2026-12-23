import type * as React from 'react';
import type { ToastType } from './toast-store';

export type ToastIcons = Partial<
  Record<Exclude<ToastType, 'default'> | 'close', React.ReactNode>
>;

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {children}
  </svg>
);

export const defaultIcons: Required<ToastIcons> = {
  info: (
    <Svg>
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 7.5v3.5M8 5h.01" />
    </Svg>
  ),
  success: (
    <Svg>
      <circle cx="8" cy="8" r="6.5" />
      <path d="m5.25 8.25 2 2 3.5-4" />
    </Svg>
  ),
  error: (
    <Svg>
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 5v3.5M8 11h.01" />
    </Svg>
  ),
  warning: (
    <Svg>
      <path d="M8 2 1.5 13.5h13L8 2Z" />
      <path d="M8 6.5V9M8 11.5h.01" />
    </Svg>
  ),
  loading: (
    <Svg>
      <path d="M14.5 8A6.5 6.5 0 1 1 8 1.5" />
    </Svg>
  ),
  close: (
    <Svg>
      <path d="m4 4 8 8M12 4l-8 8" />
    </Svg>
  ),
};
