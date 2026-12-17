import { gray, green, orange, red, yellow } from './scale';

type ColorTokens = Record<
  | 'bg'
  | 'surface'
  | 'border'
  | 'borderStrong'
  | 'text'
  | 'textDim'
  | 'accent'
  | 'onAccent'
  | 'danger'
  | 'success'
  | 'warning',
  string
>;

export const lightColor: ColorTokens = {
  bg: gray[50],
  surface: gray[100],
  border: gray[200],
  borderStrong: gray[500],
  text: gray[900],
  textDim: gray[600],
  accent: orange[700],
  onAccent: '#fafafa',
  danger: red[700],
  success: green[700],
  warning: yellow[700],
};

export const darkColor: ColorTokens = {
  bg: gray[1000],
  surface: gray[950],
  border: gray[800],
  borderStrong: gray[600],
  text: gray[300],
  textDim: gray[500],
  accent: orange[500],
  onAccent: '#050505',
  danger: red[500],
  success: green[600],
  warning: yellow[500],
};
