import { createHighlighterCore } from '@shikijs/core';
import { createJavaScriptRegexEngine } from '@shikijs/engine-javascript';

export const THEMES = {
  light: 'github-light-high-contrast',
  dark: 'github-dark-high-contrast',
} as const;

export type HighlightedToken = {
  content: string;
  light?: string;
  dark?: string;
};

export type HighlightedLine = HighlightedToken[];

let highlighter: ReturnType<typeof createHighlighterCore> | undefined;

const load = () => {
  highlighter ??= createHighlighterCore({
    themes: [
      import('@shikijs/themes/github-light-high-contrast'),
      import('@shikijs/themes/github-dark-high-contrast'),
    ],
    langs: [import('@shikijs/langs/tsx')],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
};

export const highlight = async (source: string): Promise<HighlightedLine[]> => {
  const core = await load();
  return core
    .codeToTokensWithThemes(source, { lang: 'tsx', themes: THEMES })
    .map((line) =>
      line.map(({ content, variants }) => ({
        content,
        light: variants.light?.color,
        dark: variants.dark?.color,
      })),
    );
};
