import { vars } from './theme.css';

type NestedOptions = {
  radius: keyof typeof vars.radius;
  padding: keyof typeof vars.spacing;
  border?: string;
};

export const nested = ({ radius, padding, border }: NestedOptions) => {
  const outerRadius = vars.radius[radius];
  const gap = vars.spacing[padding];
  const gaps = border ? `${gap} - ${border}` : gap;

  return {
    outer: {
      borderRadius: outerRadius,
      padding: gap,
      ...(border && { borderWidth: border }),
    },
    inner: {
      borderRadius: `max(0px, calc(${outerRadius} - ${gaps}))`,
    },
  };
};
