import { groupNames } from './nav';
import { toHref } from './route';

type SidebarProps = {
  names: string[];
  current: string;
  open: boolean;
  id: string;
};

export const Sidebar = ({ names, current, open, id }: SidebarProps) => (
  <nav id={id} className="docs-sidebar" aria-label="문서" data-open={open}>
    {groupNames(names)
      .filter(({ names: items }) => items.length > 0)
      .map(({ title, names: items }) => (
        <section key={title} className="docs-nav-group">
          <h2 className="docs-nav-title">{title}</h2>
          <ul className="docs-nav">
            {items.map((name) => (
              <li key={name}>
                <a
                  href={toHref(name)}
                  className="docs-nav-item"
                  aria-current={name === current ? 'page' : undefined}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
  </nav>
);
