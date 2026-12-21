import { type ComponentType, useEffect, useState } from 'react';

import { Sidebar } from './sidebar';

const modules = import.meta.glob<{ default: ComponentType }>(
  './examples/*.tsx',
  { eager: true },
);

const examples = Object.entries(modules).map(([path, module]) => ({
  name: path.replace('./examples/', '').replace('.tsx', ''),
  Example: module.default,
}));

const names = examples.map(({ name }) => name);

export const App = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [current, setCurrent] = useState(names[0] ?? '');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const currentExample = examples.find(({ name }) => name === current);

  return (
    <div className="docs-layout">
      <header className="docs-header">
        <span className="docs-logo">seh-ui</span>
        <button
          type="button"
          className="docs-theme"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? '다크 모드' : '라이트 모드'}
        </button>
      </header>
      <Sidebar names={names} current={current} onSelect={setCurrent} />
      <main className="docs-main">
        {currentExample ? (
          <article className="docs-article">
            <h1 className="docs-page-title">{currentExample.name}</h1>
            <currentExample.Example />
          </article>
        ) : (
          <p>아직 예시가 없습니다.</p>
        )}
      </main>
    </div>
  );
};
