import { Appbar } from '@seh-ui/react';
import {
  type ComponentType,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { Home } from './home';
import { useHashRoute } from './route';
import { Page } from './page';
import type { PageMeta } from './page-meta';
import { Sidebar } from './sidebar';

const modules = import.meta.glob<{
  default: ComponentType;
  meta?: PageMeta;
}>('./examples/*.tsx', { eager: true });

const sources = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  import: 'default',
  query: '?raw',
});

const examples = Object.entries(modules).map(([path, module]) => ({
  name: path.replace('./examples/', '').replace('.tsx', ''),
  Example: module.default,
  meta: module.meta,
  source: sources[path] ?? '',
}));

const names = examples.map(({ name }) => name);

const mobileQuery = '(max-width: 768px)';

const subscribeMobile = (onChange: () => void) => {
  const query = window.matchMedia?.(mobileQuery);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};

const getMobile = () => window.matchMedia?.(mobileQuery).matches ?? false;

export const App = () => {
  const mobile = useSyncExternalStore(subscribeMobile, getMobile);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const current = useHashRoute(names);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mounted = useRef(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = header.current!;
    const observer = new MutationObserver(() => {
      const hidden = Math.abs(
        parseFloat(node.style.translate.split(' ')[1] ?? '0'),
      );
      node.parentElement!.style.setProperty(
        '--docs-header-hidden',
        `${hidden}px`,
      );
    });
    observer.observe(node, { attributeFilter: ['style'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.title = current ? `${current} - seh-ui` : 'seh-ui';
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo(0, 0);
    const heading = document.querySelector<HTMLElement>('main h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus();
  }, [current]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [current]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const currentExample = examples.find(({ name }) => name === current);

  return (
    <div className="docs-layout">
      <Appbar.Root
        ref={header}
        className="docs-header"
        hideOnScroll={mobile && !menuOpen}
      >
        <button
          ref={menuButton}
          type="button"
          className="docs-menu"
          aria-expanded={menuOpen}
          aria-controls="docs-sidebar"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '메뉴 닫기' : '메뉴'}
        </button>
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
      </Appbar.Root>
      <Sidebar
        id="docs-sidebar"
        names={names}
        current={current}
        open={menuOpen}
      />
      <main className="docs-main" inert={menuOpen}>
        {currentExample ? (
          <Page
            key={currentExample.name}
            name={currentExample.name}
            Example={currentExample.Example}
            source={currentExample.source}
            meta={currentExample.meta}
          />
        ) : (
          <Home names={names} />
        )}
      </main>
    </div>
  );
};
