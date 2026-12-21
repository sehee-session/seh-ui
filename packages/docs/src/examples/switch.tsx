import { Switch, vars } from '@seh-ui/react';
import { useState } from 'react';

const SwitchExample = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: vars.spacing.md,
        marginBottom: vars.spacing.xl,
      }}
    >
      <Switch
        label={`알림 ${isOn ? '켜짐' : '꺼짐'}`}
        checked={isOn}
        onChange={(event) => setIsOn(event.target.checked)}
      />
      <Switch label="자동 저장" defaultChecked />
      <Switch label="비활성 (꺼짐)" disabled />
      <Switch label="비활성 (켜짐)" disabled defaultChecked />
      <Switch aria-label="라벨 없는 스위치" />
    </div>
  );
};

export default SwitchExample;
