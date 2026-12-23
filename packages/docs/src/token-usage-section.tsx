import type { TokenUsage } from './token-usage';

const toKebab = (name: string) =>
  name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const TokenUsageSection = ({
  name,
  usage,
}: {
  name: string;
  usage: TokenUsage[];
}) => (
  <section className="docs-section" aria-labelledby="docs-tokens">
    <h2 id="docs-tokens" className="docs-section-title">
      사용한 토큰
    </h2>
    {usage.map((item) => (
      <div key={item.name} className="docs-table-wrap">
        <table className="docs-table docs-token-table">
          <caption>
            {item.name === name ? (
              name
            ) : (
              <>
                함께 쓰는 <a href={`#/${item.name}`}>{item.name}</a>
              </>
            )}
          </caption>
          <thead>
            <tr>
              <th scope="col">종류</th>
              <th scope="col">토큰</th>
            </tr>
          </thead>
          <tbody>
            {item.groups.map(({ key, label, names }) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                <td>
                  <ul className="docs-tokens">
                    {names.map((token) => (
                      <li key={token}>
                        {key === 'color' ? (
                          <span
                            className="docs-swatch"
                            style={{
                              backgroundColor: `var(--seh-ui-color-${toKebab(token)})`,
                            }}
                          />
                        ) : null}
                        <code>{`${key}.${token}`}</code>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ))}
  </section>
);
