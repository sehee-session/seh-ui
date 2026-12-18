import { Progress, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
};

const ProgressExample = () => (
  <div style={column}>
    <Progress value={40} size="sm" aria-label="작게" />
    <Progress value={40} aria-label="기본" />
    <Progress value={7} max={10} size="lg" aria-label="크게" />
    <Progress aria-label="불러오는 중" />
  </div>
);

export default ProgressExample;
