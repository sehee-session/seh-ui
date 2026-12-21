import { Switch, vars } from '@seh-ui/react';
import { useState, type ComponentProps } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type SwitchProps = ComponentProps<typeof Switch>;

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

export const meta: PageMeta = {
  usage: [
    'label prop에 글자를 주면 스위치를 label 요소로 감싸 글자를 눌러도 켜지고 꺼집니다. label이 null이나 undefined면 label 요소 없이 스위치만 그려지므로 aria-label로 이름을 주어야 합니다.',
    '켜짐 여부는 checked와 onChange로 제어하거나 defaultChecked로 둡니다. 네이티브 input의 방식 그대로입니다. 예제의 첫 스위치처럼 켜짐·꺼짐 글자를 상태에 맞춰 바꿀 수 있습니다.',
    'type, role, size, children은 받지 않습니다. 항상 role="switch"인 checkbox입니다.',
    '비활성은 disabled 속성으로 표현하며 트랙에 opacity 0.5가, label 글자에 textDim과 not-allowed 커서가 적용됩니다.',
    '오류 상태 스타일은 없습니다. aria-invalid를 줘도 input에 속성이 전달될 뿐 모양이 바뀌지 않습니다.',
    'className은 input이 아니라 스위치 그림을 감싼 span에 붙습니다. 나머지 속성(name, value, onChange, ref 등)은 input으로 전달됩니다.',
  ],
  props: defineProps<SwitchProps>()([
    {
      name: 'label',
      type: 'ReactNode',
      description:
        '라벨 글자입니다. 없으면 label 요소를 만들지 않습니다. 이때는 aria-label로 이름을 주어야 합니다.',
    },
    {
      name: 'checked',
      type: 'boolean',
      description: '네이티브 속성입니다. 제어할 때는 onChange와 함께 씁니다.',
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description: '네이티브 속성입니다. 처음 켜짐 여부입니다.',
    },
    {
      name: 'onChange',
      type: '(event: ChangeEvent<HTMLInputElement>) => void',
      description: '네이티브 속성입니다.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: '네이티브 disabled 속성입니다.',
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'label이 없을 때 이름을 줍니다.',
    },
    {
      name: 'className',
      type: 'string',
      description:
        'input이 아니라 스위치 그림을 감싼 span에 컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab',
      action: '스위치마다 포커스가 멈춥니다. 비활성은 건너뜁니다.',
      level: 'manual',
    },
    {
      keys: 'Space',
      action:
        '포커스한 스위치를 켜고 끕니다. 별도 코드 없이 네이티브 checkbox의 동작입니다. switch.test.tsx가 검사하고 개발 서버에서도 확인했습니다.',
      level: 'auto',
    },
    {
      keys: 'Enter',
      action:
        '처리하지 않습니다. 네이티브 checkbox는 Enter로 토글되지 않습니다. 눌러 보지는 않았습니다.',
      level: 'none',
    },
  ],
  decisions: [
    '스위치는 role="switch"를 단 checkbox input입니다. 켜짐 상태를 aria-checked가 아니라 네이티브 checked로 알립니다(switch.test.tsx가 aria-checked가 없음을 검사). 키보드와 폼 제출을 브라우저가 처리합니다.',
    'input은 투명(opacity 0)한 채로 스위치 전체 크기로 겹쳐 있어 누르거나 포커스를 받는 대상은 실제 input입니다. 모양은 aria-hidden인 트랙과 썸이 맡고 pointer-events가 없습니다.',
    '썸을 input의 가상 요소가 아니라 별도 요소로 그립니다(switch.test.tsx가 검사). input에는 ::before, ::after를 쓸 수 없는 브라우저가 있어서로 보이며 이유는 코드에 없어 추론입니다.',
    '켜지면 트랙이 accent가 되고 썸이 오른쪽으로 translateX합니다. 트랜지션은 prefers-reduced-motion: no-preference일 때만 씁니다.',
    '포커스 윤곽선은 input이 아니라 트랙에 그립니다(accent 2px, offset 3px). input이 투명하기 때문입니다.',
    'Radio·Checkbox와 달리 오류 스타일이 없습니다. 켜짐과 꺼짐은 항상 유효한 값이라 오류 상태를 만들지 않은 것으로 보이며 이유는 코드에 없어 추론입니다.',
    '색은 semantic 토큰만 씁니다. 꺼진 트랙은 borderStrong, 켜진 트랙은 accent, 썸은 bg, 비활성 라벨 글자는 textDim입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Space로 켜고 끄는 동작은 switch.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '개발 서버에서 포커스한 스위치에 Space를 눌러 "알림 꺼짐"이 "알림 켜짐"으로 바뀜을 확인했습니다. 라이트만 확인했습니다.',
        level: 'manual',
      },
      {
        text: ':focus-visible일 때 트랙에 accent 2px 윤곽선을 3px 띄워 그립니다(switch.css.ts). 개발 서버에서 키보드 포커스로 라이트의 윤곽선(rgb 194, 65, 12, offset 3px)을 확인했고 다크는 확인하지 않았습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: '이 페이지는 switch-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 예제의 스위치는 label 글자나 aria-label로 이름이 있습니다.',
        level: 'auto',
      },
      {
        text: 'role="switch"와 네이티브 checked로 켜짐 상태를 알립니다. 실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
      {
        text: '예제의 첫 스위치는 켜짐·꺼짐 글자를 라벨에 넣어 상태가 바뀌면 이름도 바뀝니다. 스위치 자체가 상태를 알리므로 이름에 상태를 넣으면 이중으로 읽힐 수 있고, 이 예제 방식이 스크린 리더에서 어떻게 읽히는지는 확인하지 않았습니다.',
        level: 'none',
      },
      {
        text: 'Switch는 aria-invalid를 다루지 않고 오류 메시지를 잇지도 않습니다. 모양도 바뀌지 않습니다.',
        level: 'manual',
      },
    ],
    contrast: [
      {
        text: '라벨 글자(text)와 비활성 라벨 글자(textDim)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '꺼진 트랙은 borderStrong이라 bg 위 라이트 약 3.25:1, 다크 약 3.47:1이고 surface 위에서는 라이트 약 3.05:1, 다크 약 3.17:1로 3:1 이상입니다(color.test.ts, 값은 contrast 함수로 직접 계산). 썸(bg)과 꺼진 트랙의 대비도 같은 값입니다.',
        level: 'auto',
      },
      {
        text: '켜진 트랙의 accent는 bg 위 라이트 약 5.00:1, 다크 약 6.75:1이고 그 위에 놓이는 썸(bg)과의 대비도 같은 값입니다(color.test.ts의 글자 기준 쌍과 같고 직접 계산).',
        level: 'auto',
      },
      {
        text: '비활성의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
