export type TokenKind = 'comment' | 'string' | 'keyword' | 'number' | 'plain';

export type Token = { kind: TokenKind; text: string };

const KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'default',
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'type',
  'typeof',
  'as',
  'new',
  'null',
  'undefined',
  'true',
  'false',
  'async',
  'await',
  'for',
  'of',
  'in',
]);

const PATTERN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;

export const tokenize = (source: string): Token[] => {
  const tokens: Token[] = [];
  const push = (kind: TokenKind, text: string) => {
    if (!text) return;
    const last = tokens[tokens.length - 1];
    if (last && last.kind === kind) last.text += text;
    else tokens.push({ kind, text });
  };

  let cursor = 0;
  for (const match of source.matchAll(PATTERN)) {
    push('plain', source.slice(cursor, match.index));
    const [text, comment, string, number, word] = match;
    if (comment) push('comment', text);
    else if (string) push('string', text);
    else if (number) push('number', text);
    else if (word) push(KEYWORDS.has(word) ? 'keyword' : 'plain', text);
    cursor = match.index + text.length;
  }
  push('plain', source.slice(cursor));
  return tokens;
};
