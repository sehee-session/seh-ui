import {
  darkColor,
  fontSize,
  fontWeight,
  lightColor,
  radius,
  shadow,
  size,
  spacing,
} from '@seh-ui/tokens';
import {
  assignVars,
  createGlobalTheme,
  createGlobalThemeContract,
  globalStyle,
} from '@vanilla-extract/css';

const tokens = {
  color: lightColor,
  spacing,
  size,
  fontSize,
  fontWeight,
  radius,
  shadow,
};

const toKebab = (name: string) =>
  name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const vars = createGlobalThemeContract(
  tokens,
  (_, path) => `seh-ui-${path.map(toKebab).join('-')}`,
);

createGlobalTheme(':root', vars, tokens);

const light = {
  colorScheme: 'light',
  vars: assignVars(vars.color, lightColor),
};

const dark = {
  colorScheme: 'dark',
  vars: assignVars(vars.color, darkColor),
};

globalStyle(':root', { colorScheme: 'light' });

globalStyle(':root:not([data-theme])', {
  '@media': { '(prefers-color-scheme: dark)': dark },
});

globalStyle('[data-theme="light"]', light);

globalStyle('[data-theme="dark"]', dark);
