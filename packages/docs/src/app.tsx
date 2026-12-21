import { type ComponentType, useEffect, useState } from 'react';

import { useHashRoute } from './route';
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
  const current = useHashRoute(names);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const currentExample = examples.find(({ name }) => name === current);

  return (
    <div className="docs-layout">
      <header className="docs-header">
        <a href="#/" className="docs-logo">
          seh-ui
        </a>
        <button
          type="button"
          className="docs-theme"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? '다크 모드' : '라이트 모드'}
        </button>
      </header>
      <Sidebar names={names} current={current} />
      <main className="docs-main">
        {currentExample ? (
          <article className="docs-article">
            <h1 className="docs-page-title">{currentExample.name}</h1>
            <currentExample.Example />
          </article>
        ) : (
          <article className="docs-article">
            <h1 className="docs-page-title">seh-ui</h1>
            <p>왼쪽 목록에서 컴포넌트를 골라 보세요.</p>
          </article>
        )}
      </main>
    </div>
  );
};
