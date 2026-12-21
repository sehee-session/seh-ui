import { Radio, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const group: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.spacing.sm,
  margin: 0,
  marginBottom: vars.spacing.lg,
  padding: 0,
  border: 'none',
};

const RadioExample = () => (
  <>
    <fieldset style={group}>
      <legend>배송 방법</legend>
      <Radio name="delivery" value="parcel" label="택배" defaultChecked />
      <Radio name="delivery" value="quick" label="퀵서비스" />
      <Radio name="delivery" value="pickup" label="방문 수령" />
      <Radio name="delivery" value="abroad" label="해외 배송" disabled />
    </fieldset>
    <fieldset style={group}>
      <legend>오류와 비활성</legend>
      <Radio name="invalid" label="선택이 필요해요" aria-invalid />
      <Radio name="disabled" label="선택된 비활성" disabled defaultChecked />
    </fieldset>
  </>
);

export default RadioExample;
