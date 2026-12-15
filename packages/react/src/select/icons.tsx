import type { ComponentProps } from 'react';

const Svg = (props: ComponentProps<'svg'>) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...props}
  />
);

export const ExpandIcon = () => (
  <Svg>
    <path d="m4 6 4 4 4-4" />
  </Svg>
);

export const CheckIcon = () => (
  <Svg>
    <path d="m3 8.5 3.5 3.5L13 4.5" />
  </Svg>
);
