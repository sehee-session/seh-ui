import { Button, Spinner, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const sizes = ['sm', 'md', 'lg'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const SpinnerExample = () => (
  <>
    <div style={row}>
      {sizes.map((size) => (
        <Spinner key={size} size={size} />
      ))}
      <Spinner size="lg" style={{ color: vars.color.accent }} />
      <Spinner
        label="크게 보기"
        style={{ width: vars.size['3xl'], height: vars.size['3xl'] }}
      />
    </div>
    <div style={row}>
      <Button disabled>
        <Spinner aria-hidden />
        저장
      </Button>
      <Button variant="secondary" disabled>
        <Spinner size="sm" aria-hidden />
        불러오기
      </Button>
    </div>
  </>
);

export default SpinnerExample;
