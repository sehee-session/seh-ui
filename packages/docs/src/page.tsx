import { Tabs } from '@seh-ui/react';
import { type ComponentType, useState } from 'react';

import {
  a11yGroups,
  checkLevelLabel,
  type PageMeta,
  type PropRow,
} from './page-meta';
import { getSections, getTabs, hasProps, type PageTab } from './page-sections';
import { PageToc } from './page-toc';
import { SourceCode } from './source-code';
import { getTokenUsage } from './token-usage';
import { TokenUsageSection } from './token-usage-section';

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
    <table className="docs-table docs-props-table" role="table">
      <caption>{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          {['이름', '타입', '기본값', '설명'].map((head) => (
            <th key={head} scope="col" role="columnheader">
              {head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(({ name, type, defaultValue, description }) => (
          <tr key={name} role="row">
            <th scope="row" role="rowheader">
              <code>{name}</code>
            </th>
            <td role="cell" data-label="타입">
              <code>{type}</code>
            </td>
            <td role="cell" data-label="기본값">
              {defaultValue ? <code>{defaultValue}</code> : '-'}
            </td>
            <td role="cell" data-label="설명">
              {description}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Page = ({ name, Example, source, meta }: PageProps) => {
  const tokens = getTokenUsage(name);
  const [tab, setTab] = useState<PageTab>('preview');
  const sections = getSections(tab);

  return (
    <div className="docs-page">
      <article className="docs-article">
        <h1 className="docs-page-title">{name}</h1>

        <Tabs.Root
          value={tab}
          onValueChange={(next) => setTab(next as PageTab)}
        >
          <Tabs.List aria-label={`${name} 문서`}>
            {getTabs(tokens.length > 0).map(({ value, label }) => (
              <Tabs.Tab key={value} value={value}>
                {label}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          <Tabs.Panel value="preview" className="docs-panel">
            <section className="docs-section" aria-labelledby="docs-preview">
              <h2 id="docs-preview" className="docs-sr-only">
                미리보기
              </h2>
              <div className="docs-preview">
                <Example />
              </div>
            </section>

            {hasProps(meta) ? (
              <section className="docs-section" aria-labelledby="docs-props">
                <h2 id="docs-props" className="docs-sr-only">
                  Props
                </h2>
                {meta.props?.length ? (
                  <PropsTable caption="props" rows={meta.props} />
                ) : null}
                {meta.propTables?.map(({ title, rows }) => (
                  <PropsTable
                    key={title}
                    caption={`props: ${title}`}
                    rows={rows}
                  />
                ))}
              </section>
            ) : null}

            <section className="docs-section" aria-labelledby="docs-source">
              <h2 id="docs-source" className="docs-section-title">
                소스 코드
              </h2>
              <details className="docs-source">
                <summary>소스 코드 보기</summary>
                <SourceCode source={source} label={`${name} 소스 코드`} />
              </details>
            </section>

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
                <p className="docs-empty">아직 작성하지 않았어요.</p>
              )}
            </section>
          </Tabs.Panel>

          {tokens.length ? (
            <Tabs.Panel value="tokens" className="docs-panel">
              <TokenUsageSection name={name} usage={tokens} />
            </Tabs.Panel>
          ) : null}

          <Tabs.Panel value="a11y" className="docs-panel">
            <section className="docs-section" aria-labelledby="docs-a11y">
              <h2 id="docs-a11y" className="docs-sr-only">
                접근성
              </h2>
              {a11yGroups.map(({ key, title }) => {
                const items = meta?.a11y?.[key];
                return (
                  <div key={key} className="docs-a11y-group">
                    <h3 id={`docs-a11y-${key}`} className="docs-a11y-title">
                      {title}
                    </h3>
                    {key === 'keyboard' && meta?.keyTable?.length ? (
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
                                  <span
                                    className="docs-level"
                                    data-level={level}
                                  >
                                    {checkLevelLabel[level]}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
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
                      <p className="docs-empty">아직 작성하지 않았어요.</p>
                    )}
                  </div>
                );
              })}
            </section>
          </Tabs.Panel>
        </Tabs.Root>
      </article>
      {sections.length ? (
        <PageToc key={`${name}-${tab}`} sections={sections} />
      ) : null}
    </div>
  );
};
