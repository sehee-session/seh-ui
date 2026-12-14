import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build, type Rolldown } from 'vite';
import { expect, test } from 'vitest';

const root = fileURLToPath(new URL('.', import.meta.url));

test('package.json의 exports가 가리키는 파일이 빌드에서 나온다', async () => {
  const result = await build({
    root,
    configFile: `${root}vite.config.ts`,
    logLevel: 'silent',
    build: { write: false },
  });
  const outputs = [result].flat() as Rolldown.RolldownOutput[];
  const files = outputs.flatMap(({ output }) =>
    output.map(({ fileName }) => `./dist/${fileName}`),
  );
  const { exports } = JSON.parse(readFileSync(`${root}package.json`, 'utf8'));

  expect(files).toContain(exports['.'].default);
  expect(files).toContain(exports['./styles.css']);
}, 30_000);
