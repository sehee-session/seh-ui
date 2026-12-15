export type Pick = (
  options: HTMLElement[],
  active: number,
) => HTMLElement | undefined;

export const pickSelected: Pick = (options) =>
  options.find((option) => option.getAttribute('aria-selected') === 'true') ??
  options[0];

export const pickFirst: Pick = (options) => options[0];

export const pickLast: Pick = (options) => options[options.length - 1];

export const pickNext: Pick = (options, active) =>
  options[Math.min(active + 1, options.length - 1)];

export const pickPrevious: Pick = (options, active) =>
  options[Math.max(active - 1, 0)];

const initials = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';

const toInitial = (letter: string) => {
  const offset = letter.charCodeAt(0) - '가'.charCodeAt(0);
  return initials[Math.floor(offset / 588)] ?? letter;
};

const startsWith = (text: string, query: string) => {
  const source = [...query].every((letter) => initials.includes(letter))
    ? [...text].map(toInitial).join('')
    : text;

  return source.trim().toLocaleLowerCase().startsWith(query);
};

export const pickByText =
  (query: string): Pick =>
  (options, active) => {
    const letters = [...query.toLocaleLowerCase()];
    const repeated = letters.every((letter) => letter === letters[0]);
    const term = repeated ? letters[0] : letters.join('');
    const start = repeated ? active + 1 : Math.max(active, 0);

    const match = [...options.slice(start), ...options.slice(0, start)].find(
      (option) => startsWith(option.lastElementChild?.textContent ?? '', term),
    );

    return match ?? options[active] ?? pickSelected(options, active);
  };
