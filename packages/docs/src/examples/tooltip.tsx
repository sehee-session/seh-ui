import { Button, Icon, Tooltip, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.spacing.lg,
  padding: vars.spacing.xl,
};

const placements = ['top', 'bottom', 'left', 'right'] as const;

const TooltipExample = () => (
  <div style={row}>
    {placements.map((placement) => (
      <Tooltip key={placement} content={placement} placement={placement}>
        <Button variant="secondary">{placement}</Button>
      </Tooltip>
    ))}
    <Tooltip content="설정" delay={300}>
      <Button variant="secondary" aria-label="설정">
        <Icon icon="sun" />
      </Button>
    </Tooltip>
  </div>
);

export default TooltipExample;
