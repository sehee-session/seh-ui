import { groupNames } from './nav';

type SidebarProps = {
  names: string[];
  current: string;
  onSelect: (name: string) => void;
};

export const Sidebar = ({ names, current, onSelect }: SidebarProps) => (
  <nav className="docs-sidebar" aria-label="문서">
    {groupNames(names)
      .filter(({ names: items }) => items.length > 0)
      .map(({ title, names: items }) => (
        <section key={title} className="docs-nav-group">
          <h2 className="docs-nav-title">{title}</h2>
          <ul className="docs-nav">
            {items.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  className="docs-nav-item"
                  aria-current={name === current ? 'page' : undefined}
                  onClick={() => onSelect(name)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
  </nav>
);
