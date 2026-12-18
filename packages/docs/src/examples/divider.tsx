import { Divider, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.md,
  height: vars.size['2xl'],
};

const DividerExample = () => (
  <>
    <p>위</p>
    <Divider />
    <p>아래</p>
    <div style={row}>
      <span>왼쪽</span>
      <Divider orientation="vertical" />
      <span>오른쪽</span>
    </div>
  </>
);

export default DividerExample;
