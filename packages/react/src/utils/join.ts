export const join = (...classNames: (string | false | null | undefined)[]) =>
  classNames.filter(Boolean).join(' ');
