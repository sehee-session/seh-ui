import { nested, vars } from '@seh-ui/react';
import {
  darkColor,
  fontSize,
  gray,
  green,
  lightColor,
  orange,
  radius,
  rose,
  shadow,
  size,
  spacing,
  yellow,
} from '@seh-ui/tokens';
import type { CSSProperties, ReactNode } from 'react';

import { checkLevelLabel, type PageMeta } from '../page-meta';
import { rowsFor, themes } from '../contrast-rows';

const scales = { gray, orange, rose, green, yellow };

const scaleName = (value: string) => {
  for (const [family, steps] of Object.entries(scales)) {
    for (const [step, stepValue] of Object.entries(steps)) {
      if (stepValue === value) return `${family}[${step}]`;
    }
  }
  return '';
};

const Swatch = ({ value }: { value: string }) => (
  <span className="docs-swatch" style={{ backgroundColor: value }} />
);

const Table = ({
  caption,
  head,
  children,
}: {
  caption: string;
  head: string[];
  children: ReactNode;
}) => (
  <div className="docs-table-wrap">
    <table className="docs-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((text) => (
            <th key={text} scope="col">
              {text}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

const Entries = ({
  caption,
  values,
  unit,
}: {
  caption: string;
  values: Record<string, string>;
  unit: string;
}) => (
  <Table caption={caption} head={['이름', '값', unit]}>
    {Object.entries(values).map(([name, value]) => (
      <tr key={name}>
        <th scope="row">{name}</th>
        <td>
          <code>{value}</code>
        </td>
        <td>
          <code>{`--seh-ui-${unit}-${name}`}</code>
        </td>
      </tr>
    ))}
  </Table>
);

const ColorTables = () => (
  <>
    <Table caption="scale 팔레트" head={['scale', '단계와 값']}>
      {Object.entries(scales).map(([family, steps]) => (
        <tr key={family}>
          <th scope="row">{family}</th>
          <td>
            {Object.entries(steps).map(([step, value]) => (
              <span key={step} style={{ marginRight: vars.spacing.md }}>
                <Swatch value={value} />
                <code>{`${step} ${value}`}</code>
              </span>
            ))}
          </td>
        </tr>
      ))}
    </Table>
    <Table caption="semantic 토큰" head={['토큰', '라이트', '다크']}>
      {Object.keys(lightColor).map((name) => {
        const key = name as keyof typeof lightColor;
        return (
          <tr key={name}>
            <th scope="row">{name}</th>
            {[lightColor, darkColor].map((color, index) => (
              <td key={index}>
                <Swatch value={color[key]} />
                <code>{`${scaleName(color[key])} ${color[key]}`}</code>
              </td>
            ))}
          </tr>
        );
      })}
    </Table>
  </>
);

const ContrastTables = () => (
  <>
    <p className="docs-note">
      대비는 토큰 패키지의 contrast 함수(WCAG 상대 휘도)로 계산합니다.
      color.test.ts가 검사하는 쌍만 &quot;자동 검사&quot;로 표시하고, 테스트에
      없는 쌍은 &quot;미확인&quot;으로 표시합니다.
    </p>
    {themes.map(({ name, color }) => (
      <Table
        key={name}
        caption={`${name} 색 대비`}
        head={['글자·전경', '배경', '구분', '대비', '기준', '확인']}
      >
        {rowsFor(color).map((row) => (
          <tr key={`${row.fg}-${row.bg}-${row.min}`}>
            <th scope="row">
              <Swatch value={color[row.fg]} />
              {row.fg}
            </th>
            <td>
              <Swatch value={color[row.bg]} />
              {row.bg}
            </td>
            <td>{row.kind}</td>
            <td>{`${row.ratio.toFixed(2)}:1`}</td>
            <td>{`${row.min}:1 ${row.pass ? '이상' : '미만'}`}</td>
            <td>
              <span
                className="docs-level"
                data-level={row.tested ? 'auto' : 'none'}
              >
                {checkLevelLabel[row.tested ? 'auto' : 'none']}
              </span>
            </td>
          </tr>
        ))}
      </Table>
    ))}
  </>
);

const SizeTables = () => (
  <>
    <p className="docs-note">
      spacing은 padding·margin·gap에만 쓰고, 너비·높이 같은 치수는 size를
      씁니다.
    </p>
    <Entries caption="spacing" values={spacing} unit="spacing" />
    <Entries caption="size" values={size} unit="size" />
    <Entries caption="fontSize" values={fontSize} unit="font-size" />
    <Entries caption="radius" values={radius} unit="radius" />
    <Entries caption="shadow" values={shadow} unit="shadow" />
  </>
);

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: vars.spacing.md,
};

const label: CSSProperties = {
  display: 'block',
  color: vars.color.textDim,
  fontSize: vars.fontSize.xs,
};

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ marginBottom: vars.spacing.xl }}>
    <h3 style={{ fontSize: vars.fontSize.lg }}>{title}</h3>
    <div style={row}>{children}</div>
  </div>
);

const Item = ({ name, children }: { name: string; children: ReactNode }) => (
  <div>
    {children}
    <span style={label}>{name}</span>
  </div>
);

const box: CSSProperties = {
  width: '4rem',
  height: '4rem',
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
};

const rounded = nested({ radius: 'lg', padding: 'xs', border: '1px' });

const frame: CSSProperties = {
  ...rounded.outer,
  width: '10rem',
  borderStyle: 'solid',
  borderColor: vars.color.border,
  backgroundColor: vars.color.surface,
};

const inner: CSSProperties = {
  height: '4rem',
  backgroundColor: vars.color.accent,
};

const Tokens = () => (
  <>
    <ColorTables />
    <ContrastTables />
    <SizeTables />
    <Group title="color">
      {Object.entries(vars.color).map(([name, value]) => (
        <Item key={name} name={name}>
          <div style={{ ...box, backgroundColor: value }} />
        </Item>
      ))}
    </Group>
    {Object.entries(scales).map(([family, steps]) => (
      <Group key={family} title={`color scale · ${family}`}>
        {Object.entries(steps).map(([step, value]) => (
          <Item key={step} name={`${step} ${value}`}>
            <div style={{ ...box, backgroundColor: value }} />
          </Item>
        ))}
      </Group>
    ))}
    <Group title="spacing">
      {Object.entries(vars.spacing).map(([name, value]) => (
        <Item key={name} name={name}>
          <div
            style={{
              width: value,
              height: '1rem',
              backgroundColor: vars.color.accent,
            }}
          />
        </Item>
      ))}
    </Group>
    <Group title="size">
      {Object.entries(vars.size).map(([name, value]) => (
        <Item key={name} name={name}>
          <div
            style={{
              width: value,
              height: value,
              backgroundColor: vars.color.accent,
            }}
          />
        </Item>
      ))}
    </Group>
    <Group title="fontSize">
      {Object.entries(vars.fontSize).map(([name, value]) => (
        <Item key={name} name={name}>
          <span style={{ fontSize: value }}>가나 Ab</span>
        </Item>
      ))}
    </Group>
    <Group title="fontWeight">
      {Object.entries(vars.fontWeight).map(([name, value]) => (
        <Item key={name} name={name}>
          <span style={{ fontWeight: value }}>가나 Ab</span>
        </Item>
      ))}
    </Group>
    <Group title="radius">
      {Object.entries(vars.radius).map(([name, value]) => (
        <Item key={name} name={name}>
          <div style={{ ...box, borderRadius: value }} />
        </Item>
      ))}
    </Group>
    <Group title="shadow">
      {Object.entries(vars.shadow).map(([name, value]) => (
        <Item key={name} name={name}>
          <div style={{ ...box, boxShadow: value }} />
        </Item>
      ))}
    </Group>
    <Group title="nested">
      <Item name="그대로">
        <div style={frame}>
          <div style={{ ...inner, borderRadius: vars.radius.lg }} />
        </div>
      </Item>
      <Item name="nested">
        <div style={frame}>
          <div style={{ ...inner, ...rounded.inner }} />
        </div>
      </Item>
    </Group>
  </>
);

export default Tokens;

export const meta: PageMeta = {
  decisions: [
    '색은 scale(팔레트)과 semantic(용도 이름)으로 나눕니다. 컴포넌트가 orange[700] 같은 색 사실 대신 accent 같은 용도 이름을 쓰면, 다크 모드나 브랜드색을 바꿀 때 토큰 한 곳만 고치면 되고 코드를 읽을 때 의도가 보입니다.',
    '색이 적고 다크 모드가 없다면 나누지 않아도 됩니다. 이 시스템은 라이트와 다크를 모두 지원하므로 나눕니다.',
    'spacing은 padding·margin·gap에만 쓰고, 너비·높이 같은 치수는 size를 씁니다.',
    '라이트와 다크의 semantic 값은 모두 scale 안의 값입니다(color.test.ts가 검사).',
  ],
  a11y: {
    keyboard: [
      {
        text: '이 페이지의 표는 정적 내용이라 키보드로 조작하는 요소가 없습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '표는 caption과 열·행 머리글(th)을 갖습니다. 스크린 리더로 읽어 보지는 않았습니다.',
        level: 'none',
      },
      {
        text: '대비 결과는 색이 아니라 "이상/미만" 글자로 표시합니다.',
        level: 'auto',
      },
    ],
    contrast: [
      {
        text: 'text·textDim·accent·danger·success 글자와 onAccent 글자, warning·borderStrong 아이콘·테두리 대비는 color.test.ts가 라이트·다크 모두 검사합니다.',
        level: 'auto',
      },
      {
        text: 'warning 글자 4.5:1, border 대비 등 테스트에 없는 쌍은 값만 보여 주고 판정하지 않습니다.',
        level: 'none',
      },
    ],
  },
};
