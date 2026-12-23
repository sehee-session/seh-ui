import {
  fontSize,
  fontWeight,
  lightColor,
  radius,
  shadow,
  size,
  spacing,
} from '@seh-ui/tokens';

const sources = import.meta.glob<string>(
  ['../../react/src/**/*.{ts,tsx}', '!**/*.test.{ts,tsx}'],
  { eager: true, import: 'default', query: '?raw' },
);

const root = '../../react/src/';

const files = new Map(
  Object.entries(sources).map(([path, source]) => [
    path.slice(root.length),
    source,
  ]),
);

const groups = [
  { key: 'color', label: '색', tokens: lightColor },
  { key: 'spacing', label: '간격', tokens: spacing },
  { key: 'size', label: '크기', tokens: size },
  { key: 'fontSize', label: '글자 크기', tokens: fontSize },
  { key: 'fontWeight', label: '글자 굵기', tokens: fontWeight },
  { key: 'radius', label: '모서리', tokens: radius },
  { key: 'shadow', label: '그림자', tokens: shadow },
];

const tokenPattern = new RegExp(
  `\\bvars\\.(${groups.map(({ key }) => key).join('|')})\\b(?:\\.(\\w+)|\\['([^']+)'\\])?`,
  'g',
);

const importPattern = /^import (?!type )[^;]*?from '(\.[^']+)';/gm;

const resolve = (from: string, specifier: string) => {
  const path = new URL(specifier, `file:///${from}`).pathname.slice(1);
  return [`${path}.ts`, `${path}.tsx`].find((file) => files.has(file));
};

export type TokenGroup = {
  key: string;
  label: string;
  names: string[];
};

export type TokenUsage = {
  name: string;
  groups: TokenGroup[];
};

const scan = (name: string) => {
  const queue = [...files.keys()].filter((file) => file.startsWith(`${name}/`));
  const seen = new Set(queue);
  const found = new Set<string>();
  const dependencies = new Set<string>();

  for (const file of queue) {
    const source = files.get(file)!;

    for (const [, group, dotted, quoted] of source.matchAll(tokenPattern)) {
      const key = dotted ?? quoted;
      const keys = key
        ? [key]
        : Object.keys(groups.find((item) => item.key === group)!.tokens);
      keys.forEach((item) => found.add(`${group}.${item}`));
    }

    for (const [, specifier] of source.matchAll(importPattern)) {
      const next = resolve(file, specifier!);
      if (!next || seen.has(next) || next === 'styles/theme.css.ts') continue;
      const folder = next.split('/')[0]!;
      if (folder !== name && folder !== 'styles' && folder !== 'utils') {
        dependencies.add(folder);
        continue;
      }
      seen.add(next);
      queue.push(next);
    }
  }

  return {
    dependencies,
    groups: groups
      .map(({ key, label, tokens }) => ({
        key,
        label,
        names: Object.keys(tokens).filter((item) =>
          found.has(`${key}.${item}`),
        ),
      }))
      .filter(({ names }) => names.length),
  };
};

export const getTokenUsage = (name: string): TokenUsage[] => {
  const queue = [name];
  const usage: TokenUsage[] = [];

  for (const current of queue) {
    const { groups: used, dependencies } = scan(current);
    if (used.length) usage.push({ name: current, groups: used });
    dependencies.forEach((item) => {
      if (!queue.includes(item)) queue.push(item);
    });
  }

  return usage;
};
