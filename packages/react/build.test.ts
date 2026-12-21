import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build, type Rolldown } from 'vite';
import { beforeAll, expect, test } from 'vitest';

const root = fileURLToPath(new URL('.', import.meta.url));

let files: Rolldown.RolldownOutput['output'];

beforeAll(async () => {
  const result = await build({
    root,
    configFile: `${root}vite.config.ts`,
    logLevel: 'silent',
    build: { write: false },
  });
  const outputs = [result].flat() as Rolldown.RolldownOutput[];
  files = outputs.flatMap(({ output }) => output) as typeof files;
}, 30_000);

const readCss = (fileName: string) => {
  const file = files.find((output) => output.fileName === fileName);
  return file?.type === 'asset' ? String(file.source) : '';
};

test('package.json의 exports가 가리키는 파일이 빌드에서 나온다', () => {
  const fileNames = files.map(({ fileName }) => `./dist/${fileName}`);
  const { exports } = JSON.parse(readFileSync(`${root}package.json`, 'utf8'));

  expect(fileNames).toContain(exports['.'].default);
  expect(fileNames).toContain(exports['./styles.css']);
  expect(fileNames).toContain(exports['./global.css']);
});

test('global.css가 쓰는 변수는 모두 styles.css에 있다', () => {
  const used = [...readCss('global.css').matchAll(/var\((--[\w-]+)\)/g)].map(
    ([, name]) => name,
  );
  const styles = readCss('styles.css');

  expect(used).not.toHaveLength(0);
  expect(used.filter((name) => !styles.includes(`${name}:`))).toEqual([]);
});

test('data-theme과 OS 설정으로 테마가 바뀐다', () => {
  const styles = readCss('styles.css');

  expect(styles).toMatch(/\[data-theme=.?light.?\]/);
  expect(styles).toMatch(/\[data-theme=.?dark.?\]/);
  expect(styles).toMatch(
    /prefers-color-scheme:\s*dark[^{]*\{\s*:root:not\(\[data-theme\]\)/,
  );
});

test('global.css는 링크 밑줄을 없애지 않는다', () => {
  const css = readCss('global.css');

  expect(css).toContain(':where(a)');
  expect(css).not.toContain('text-decoration: none');
});

test('동작 줄이기 설정이면 Spinner 회전을 끈다', () => {
  const styles = readCss('styles.css');
  const keyframes = styles.match(
    /@keyframes (\w+) \{\s*to \{\s*transform: rotate\(360deg\)/,
  )?.[1];
  const rotating = styles.match(
    new RegExp(`(\\.\\w+) \\{[^}]*animation: ${keyframes} `),
  )?.[1];

  expect(rotating).toBeDefined();
  expect(styles).toMatch(
    new RegExp(
      `prefers-reduced-motion: reduce\\) \\{\\s*\\${rotating} \\{\\s*animation: none`,
    ),
  );
});

test('toast.warning 아이콘 규칙이 warning 색을 쓴다', () => {
  const chunk = files.find(({ fileName }) => fileName === 'toast/toast.css.js');
  const classNames =
    chunk?.type === 'chunk'
      ? chunk.code.match(/warning: "([^"]+)"/)?.[1].split(' ')
      : undefined;
  const styles = readCss('styles.css');
  const usesWarning = (className: string) =>
    new RegExp(
      `\\.${className} \\{[^}]*color: var\\(--seh-ui-color-warning\\)`,
    ).test(styles);

  expect(classNames).toBeDefined();
  expect(classNames!.some(usesWarning)).toBe(true);
  expect(styles).toContain('--seh-ui-color-warning:');
});

test('Typography는 variant마다 font-size와 font-weight를 자동으로 적용한다', () => {
  const expected = {
    h1: ['4xl', 'bold'],
    h2: ['3xl', 'bold'],
    h3: ['2xl', 'semibold'],
    h4: ['xl', 'semibold'],
    h5: ['lg', 'medium'],
    h6: ['md', 'medium'],
    p: ['md', 'regular'],
  };
  const source = files.find(
    (output) => output.fileName === 'typography/typography.css.js',
  );
  const classNames = Object.fromEntries(
    [
      ...String(source?.type === 'chunk' ? source.code : '').matchAll(
        /(\w+): "([\w-]+)"/g,
      ),
    ].map(([, variant, className]) => [variant, className]),
  );
  const styles = readCss('styles.css');

  expect(Object.keys(classNames).sort()).toEqual(Object.keys(expected).sort());
  for (const [variant, [fontSize, fontWeight]] of Object.entries(expected)) {
    const rule = styles.match(
      new RegExp(`\\.${classNames[variant]} \\{([^}]*)\\}`),
    );

    expect(rule?.[1]).toContain(
      `font-size: var(--seh-ui-font-size-${fontSize});`,
    );
    expect(rule?.[1]).toContain(
      `font-weight: var(--seh-ui-font-weight-${fontWeight});`,
    );
  }
});

test('neutral 버튼은 text를 배경으로, bg를 글자로 쓴다', () => {
  const variants = files.find(
    ({ fileName }) => fileName === 'button/button.css.js',
  );
  const className = String(
    variants?.type === 'chunk' ? variants.code : '',
  ).match(/neutral:\s*"(\w+)/)?.[1];
  const rule = readCss('styles.css').match(
    new RegExp(`\\.${className}\\s*\\{([^}]*)\\}`),
  )?.[1];

  expect(className).toBeDefined();
  expect(rule).toMatch(/background-color:\s*var\(--seh-ui-color-text\)/);
  expect(rule).toMatch(/border-color:\s*var\(--seh-ui-color-text\)/);
  expect(rule).toMatch(/(?<![-\w])color:\s*var\(--seh-ui-color-bg\)/);
});
