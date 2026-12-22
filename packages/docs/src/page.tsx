import type { ComponentType } from 'react';

import { tokenize } from './highlight';
import {
  a11yGroups,
  checkLevelLabel,
  type PageMeta,
  type PropRow,
} from './page-meta';

type PageProps = {
  name: string;
  Example: ComponentType;
  source: string;
  meta?: PageMeta;
};

const PropsTable = ({
  caption,
  rows,
}: {
  caption: string;
  rows: PropRow[];
}) => (
  <div className="docs-table-wrap">
    <table className="docs-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {['이름', '타입', '기본값', '설명'].map((head) => (
            <th key={head} scope="col">
              {head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, type, defaultValue, description }) => (
          <tr key={name}>
            <th scope="row">
              <code>{name}</code>
            </th>
            <td>
              <code>{type}</code>
            </td>
            <td>{defaultValue ? <code>{defaultValue}</code> : '-'}</td>
            <td>{description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Page = ({ name, Example, source, meta }: PageProps) => (
  <article className="docs-article">
    <h1 className="docs-page-title">{name}</h1>

    <section className="docs-section" aria-labelledby="docs-preview">
      <h2 id="docs-preview" className="docs-section-title">
        미리보기
      </h2>
      <div className="docs-preview">
        <Example />
      </div>
    </section>

    <section className="docs-section" aria-labelledby="docs-source">
      <h2 id="docs-source" className="docs-section-title">
        소스 코드
      </h2>
      <details className="docs-source">
        <summary>소스 코드 보기</summary>
        <pre
          className="docs-code"
          tabIndex={0}
          role="region"
          aria-label={`${name} 소스 코드`}
        >
          <code>
            {tokenize(source).map(({ kind, text }, index) =>
              kind === 'plain' ? (
                text
              ) : (
                <span key={index} className={`docs-token-${kind}`}>
                  {text}
                </span>
              ),
            )}
          </code>
        </pre>
      </details>
    </section>

    {meta?.props?.length ||
    meta?.usage?.length ||
    meta?.propTables?.length ||
    meta?.keyTable?.length ? (
      <section className="docs-section" aria-labelledby="docs-props">
        <h2 id="docs-props" className="docs-section-title">
          사용법
        </h2>
        {meta.usage?.map((text) => (
          <p key={text} className="docs-usage">
            {text}
          </p>
        ))}
        {meta.props?.length ? (
          <PropsTable caption="props" rows={meta.props} />
        ) : null}
        {meta.propTables?.map(({ title, rows }) => (
          <PropsTable key={title} caption={`props: ${title}`} rows={rows} />
        ))}
        {meta.keyTable?.length ? (
          <div className="docs-table-wrap">
            <table className="docs-table">
              <caption>키보드 동작</caption>
              <thead>
                <tr>
                  {['키', '동작', '확인 수준'].map((head) => (
                    <th key={head} scope="col">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {meta.keyTable.map(({ keys, action, level }) => (
                  <tr key={keys}>
                    <th scope="row">
                      <code>{keys}</code>
                    </th>
                    <td>{action}</td>
                    <td>
                      <span className="docs-level" data-level={level}>
                        {checkLevelLabel[level]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    ) : null}

    <section className="docs-section" aria-labelledby="docs-decisions">
      <h2 id="docs-decisions" className="docs-section-title">
        설계 결정
      </h2>
      {meta?.decisions?.length ? (
        <ul className="docs-list">
          {meta.decisions.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      ) : (
        <p className="docs-empty">아직 작성하지 않았습니다.</p>
      )}
    </section>

    <section className="docs-section" aria-labelledby="docs-a11y">
      <h2 id="docs-a11y" className="docs-section-title">
        접근성
      </h2>
      {a11yGroups.map(({ key, title }) => {
        const items = meta?.a11y?.[key];
        return (
          <div key={key} className="docs-a11y-group">
            <h3 className="docs-a11y-title">{title}</h3>
            {items?.length ? (
              <ul className="docs-list">
                {items.map(({ text, level }) => (
                  <li key={text}>
                    {text}{' '}
                    <span className="docs-level" data-level={level}>
                      {checkLevelLabel[level]}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="docs-empty">아직 작성하지 않았습니다.</p>
            )}
          </div>
        );
      })}
    </section>
  </article>
);
