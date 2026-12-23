import * as React from 'react';

import type { HighlightedLine } from './highlight';

type SourceCodeProps = {
  source: string;
  label: string;
};

type TokenStyle = React.CSSProperties & {
  '--docs-token-light'?: string;
  '--docs-token-dark'?: string;
};

export const SourceCode = ({ source, label }: SourceCodeProps) => {
  const [done, setDone] = React.useState<{
    source: string;
    lines: HighlightedLine[];
  }>();

  React.useEffect(() => {
    let active = true;
    import('./highlight')
      .then(({ highlight }) => highlight(source))
      .then((lines) => {
        if (active) setDone({ source, lines });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [source]);

  const lines = done?.source === source ? done.lines : undefined;

  return (
    <pre className="docs-code" tabIndex={0} role="region" aria-label={label}>
      <code>
        {lines
          ? lines.map((line, row) => (
              <span key={row}>
                {line.map(({ content, light, dark }, column) => {
                  const style: TokenStyle = {
                    '--docs-token-light': light,
                    '--docs-token-dark': dark,
                  };
                  return (
                    <span key={column} className="docs-token" style={style}>
                      {content}
                    </span>
                  );
                })}
                {row < lines.length - 1 ? '\n' : null}
              </span>
            ))
          : source}
      </code>
    </pre>
  );
};
