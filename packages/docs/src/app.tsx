import { type ComponentType, useEffect, useState } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>(
  './examples/*.tsx',
  { eager: true },
);

const examples = Object.entries(modules).map(([path, module]) => ({
  name: path.replace('./examples/', '').replace('.tsx', ''),
  Example: module.default,
}));

export const App = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <main>
      <h1>seh-ui</h1>
      <button
        type="button"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? '다크 모드' : '라이트 모드'}
      </button>
      {examples.length === 0 && <p>아직 예시가 없습니다.</p>}
      {examples.map(({ name, Example }) => (
        <section key={name}>
          <h2>{name}</h2>
          <Example />
        </section>
      ))}
    </main>
  );
};
