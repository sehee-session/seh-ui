import { Radio, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RadioProps = ComponentProps<typeof Radio>;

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

export const meta: PageMeta = {
  usage: [
    '같은 name을 가진 Radio가 한 그룹이 되어 하나만 선택됩니다. 묶음 컴포넌트는 없고 name으로 묶는 네이티브 방식 그대로입니다.',
    '그룹의 이름은 예제처럼 fieldset과 legend로 사용하는 쪽이 줍니다. 한 줄 설명이 필요한 오류 메시지도 사용하는 쪽이 잇습니다.',
    'label prop에 글자를 주면 input을 label 요소로 감싸 글자를 눌러도 선택됩니다. label이 없으면(undefined, null, false, 빈 문자열) label 요소 없이 input만 그려지므로 aria-label이나 외부 label로 이름을 주어야 합니다.',
    '선택 여부는 checked와 onChange로 제어하거나 defaultChecked로 둡니다. 네이티브 input의 방식 그대로입니다. type은 받지 않습니다.',
    '오류 상태는 aria-invalid 속성으로 표현합니다. aria-invalid가 있고 "false"가 아니면 테두리가 danger 색이 됩니다.',
    '비활성은 disabled 속성입니다. 라디오에는 opacity 0.5와 not-allowed 커서가, label에는 textDim 글자와 not-allowed 커서가 적용됩니다.',
    'className은 label이 아니라 input에 붙습니다(Checkbox는 label에 붙습니다). 나머지 속성(name, value, onChange, ref 등)은 input으로 전달됩니다.',
  ],
  props: defineProps<RadioProps>()([
    {
      name: 'label',
      type: 'ReactNode',
      description:
        '라벨 글자입니다. 없으면 label 요소를 만들지 않습니다. 이때는 이름을 따로 주어야 합니다.',
    },
    {
      name: 'name',
      type: 'string',
      description: '네이티브 속성입니다. 같은 name끼리 한 그룹입니다.',
    },
    {
      name: 'value',
      type: 'string | number | readonly string[]',
      description: '네이티브 속성입니다. 폼 제출 때 보낼 값입니다.',
    },
    {
      name: 'checked',
      type: 'boolean',
      description: '네이티브 속성입니다. 제어할 때는 onChange와 함께 씁니다.',
    },
    {
      name: 'defaultChecked',
      type: 'boolean',
      description: '네이티브 속성입니다. 처음 선택 여부입니다.',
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
      name: 'aria-invalid',
      type: 'boolean | "true" | "false" | "grammar" | "spelling"',
      description:
        '값이 있고 "false"가 아니면 테두리가 danger 색이 됩니다. Radio가 스스로 켜지는 않습니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'label이 아니라 input에 컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab',
      action:
        '같은 name의 그룹에서는 선택된 항목(없으면 첫 항목) 하나에만 멈추고 다음 Tab은 그룹을 벗어납니다. 네이티브 동작입니다.',
      level: 'none',
    },
    {
      keys: 'ArrowDown, ArrowRight',
      action:
        '다음 항목으로 포커스를 옮기고 곧바로 선택합니다. 마지막에서는 처음으로 돌아가고 비활성 항목은 건너뜁니다. 네이티브 동작이며 개발 서버에서 라이트로 ArrowDown이 선택을 옮기고 비활성 "해외 배송"을 건너뛰어 처음으로 돌아가는 것을 확인했습니다. ArrowRight는 눌러 보지 않았습니다.',
      level: 'manual',
    },
    {
      keys: 'ArrowUp, ArrowLeft',
      action: '이전 항목으로 포커스를 옮기고 선택합니다. 네이티브 동작입니다.',
      level: 'none',
    },
    {
      keys: 'Space',
      action:
        '선택되지 않은 항목에 포커스가 있을 때 선택합니다. 네이티브 동작입니다.',
      level: 'none',
    },
  ],
  decisions: [
    'Checkbox처럼 네이티브 input에 appearance: none을 주어 직접 스타일을 입힙니다. 그래서 그룹, 방향키 이동, 폼 제출을 브라우저가 처리하고 키보드 코드가 없습니다.',
    '선택된 표시는 accent 배경 위에 bg 색 안쪽 그림자(inset box-shadow)를 겹쳐 바깥 accent 고리와 가운데 점으로 그립니다(radio.css.ts). 코드로는 그렇게 읽히며 실제 화면에서 점으로 보이는지는 확인하지 않았습니다.',
    'forced-colors(윈도우 고대비 모드)에서는 appearance를 auto로 되돌려 시스템 라디오를 씁니다. 개발 서버에서 고대비 모드를 켜 보지는 않았습니다.',
    'label은 선택 prop이고 없으면 input만 그립니다. Switch도 같은 방식이지만 Switch는 label이 null인지만 보고(빈 문자열이어도 label을 만듭니다), Radio는 undefined, null, false, 빈 문자열을 모두 없는 것으로 봅니다. 그리고 className이 붙는 곳도 다릅니다. 두 구현이 다른 이유는 코드에 없어 추론입니다.',
    '오류의 테두리 색이 선택의 테두리 색보다 선택자 우선순위가 높아서 오류 상태에서 선택하면 danger 테두리에 accent 배경이 됩니다(개발 서버에서 라이트로 확인).',
    '색은 semantic 토큰만 씁니다. 기본 테두리는 borderStrong, 선택은 accent, 오류는 danger, 비활성 라벨 글자는 textDim입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '네이티브 radio라서 방향키 이동, Tab의 그룹 한 번 멈춤, Space 선택은 브라우저가 처리합니다. 개발 서버에서 ArrowDown 이동과 비활성 항목 건너뜀만 직접 확인했습니다(라이트).',
        level: 'manual',
      },
      {
        text: ':focus-visible일 때 accent 2px 윤곽선을 2px 띄워 그립니다(radio.css.ts). 개발 서버에서 방향키로 이동한 항목의 윤곽선(rgb 194, 65, 12)을 라이트에서 확인했고 다크는 확인하지 않았습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: '이 페이지는 radio-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 예제는 fieldset과 legend로 그룹의 이름을 주고 항목마다 label 글자로 이름을 줍니다.',
        level: 'auto',
      },
      {
        text: 'Radio에는 그룹 컴포넌트가 없어서 fieldset과 legend 또는 role="radiogroup"을 사용하는 쪽이 만들어야 합니다. 컴포넌트가 강제하지 않으므로 빠뜨리면 그룹의 질문이 읽히지 않습니다.',
        level: 'manual',
      },
      {
        text: 'Radio는 aria-invalid를 스스로 설정하지 않고 오류 메시지를 잇지도 않습니다. 직접 줘야 하며 그룹 하나의 오류를 그룹 전체에 어떻게 알릴지는 컴포넌트가 정하지 않습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '라벨 글자(text)와 비활성 라벨 글자(textDim)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '기본 테두리는 borderStrong이라 bg 위 라이트 약 3.25:1, 다크 약 3.47:1이고 surface 위에서는 라이트 약 3.05:1, 다크 약 3.17:1로 3:1 이상입니다(color.test.ts, 값은 contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: '선택된 라디오의 accent는 bg 위 라이트 약 5.00:1, 다크 약 6.75:1이고 오류의 danger는 라이트 약 6.07:1, 다크 약 7.03:1입니다(color.test.ts의 글자 기준 쌍과 같고 직접 계산).',
        level: 'auto',
      },
      {
        text: '비활성의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
