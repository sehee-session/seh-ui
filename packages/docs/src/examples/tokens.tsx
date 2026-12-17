import { nested, vars } from '@seh-ui/react';
import { gray, green, orange, rose, yellow } from '@seh-ui/tokens';
import type { CSSProperties, ReactNode } from 'react';

const scales = { gray, orange, rose, green, yellow };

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
