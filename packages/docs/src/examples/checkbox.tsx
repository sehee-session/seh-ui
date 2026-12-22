import { Checkbox, vars } from '@seh-ui/react';
import { useState, type ComponentProps, type CSSProperties } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type CheckboxProps = ComponentProps<typeof Checkbox>;

const fruits = ['사과', '바나나', '포도'];

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.xl,
};

const nested: CSSProperties = {
  marginLeft: vars.spacing.lg,
};

const CheckboxExample = () => {
  const [picked, setPicked] = useState(['사과']);
  const all = picked.length === fruits.length;

  return (
    <>
      <div style={column}>
        <Checkbox
          checked={all}
          indeterminate={picked.length > 0 && !all}
          onChange={() => setPicked(all ? [] : fruits)}
        >
          과일 전체
        </Checkbox>
        {fruits.map((fruit) => (
          <div key={fruit} style={nested}>
            <Checkbox
              checked={picked.includes(fruit)}
              onChange={(event) =>
                setPicked(
                  event.target.checked
                    ? [...picked, fruit]
                    : picked.filter((item) => item !== fruit),
                )
              }
            >
              {fruit}
            </Checkbox>
          </div>
        ))}
      </div>
      <div style={column}>
        <Checkbox>기본</Checkbox>
        <Checkbox aria-label="라벨 없는 체크박스" />
        <Checkbox aria-invalid>오류</Checkbox>
        <Checkbox disabled>비활성</Checkbox>
        <Checkbox disabled defaultChecked>
          비활성 선택
        </Checkbox>
        <Checkbox disabled indeterminate>
          비활성 일부 선택
        </Checkbox>
      </div>
    </>
  );
};

export default CheckboxExample;

export const meta: PageMeta = {
  usage: [
    '<Checkbox>의 자식이 라벨 글자입니다. 컴포넌트가 label 요소 안에 input을 넣고 글자를 뒤에 두므로 글자를 눌러도 토글됩니다. 자식이 없으면 aria-label로 이름을 주어야 합니다.',
    '네이티브 checkbox input이라서 checked와 onChange로 제어하거나 defaultChecked로 두고 쓰는 방식을 그대로 따릅니다. type은 받지 않고 size도 받지 않습니다.',
    'indeterminate를 켜면 일부 선택 상태(가로 막대)가 됩니다. 예제의 "과일 전체"처럼 자식 항목 중 일부만 선택했을 때 부모에 씁니다. 부모의 checked는 모두 선택했을 때만 켭니다.',
    'indeterminate는 값이 아니라 표시이므로 사용하는 쪽이 계산해 주어야 합니다. 사용자가 눌러 checked가 바뀌어도 indeterminate는 prop이 시키는 대로 돌아갑니다.',
    '오류 상태는 aria-invalid 속성으로 표현합니다. aria-invalid가 있고 "false"가 아니면 테두리가 danger 색이 됩니다.',
    '비활성은 disabled 속성으로 표현하며 라벨 전체에 opacity 0.5와 not-allowed 커서가 적용됩니다.',
    'className은 input이 아니라 바깥 label에 붙습니다. input의 나머지 속성(name, value, onChange, ref 등)은 input으로 전달되고 ref도 input을 가리킵니다.',
  ],
  props: defineProps<CheckboxProps>()([
    {
      name: 'indeterminate',
      type: 'boolean',
      defaultValue: 'false',
      description:
        '켜면 일부 선택 표시(가로 막대)가 됩니다. input의 indeterminate 속성에 매번 맞춰 줍니다.',
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: '라벨 글자입니다. 없으면 aria-label로 이름을 주어야 합니다.',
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
      description:
        '불리기 전에 input의 indeterminate를 prop 값으로 되돌립니다.',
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
        '값이 있고 "false"가 아니면 테두리가 danger 색이 됩니다. Checkbox가 스스로 켜지는 않습니다.',
    },
    {
      name: 'className',
      type: 'string',
      description:
        'input이 아니라 바깥 label에 컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab',
      action: '체크박스마다 포커스가 멈춥니다. 비활성은 건너뜁니다.',
      level: 'manual',
    },
    {
      keys: 'Space',
      action:
        '포커스한 체크박스를 토글합니다. 별도 코드 없이 네이티브 input의 동작입니다. 개발 서버에서 "과일 전체"에 포커스해 Space로 일부 선택 상태가 전체 선택이 됨을 확인했습니다.',
      level: 'manual',
    },
  ],
  decisions: [
    '숨긴 input에 따로 그리지 않고 네이티브 input에 appearance: none을 주어 직접 스타일을 입힙니다. 그래서 포커스, 키보드, 폼 제출, 보조 기술의 인식이 네이티브 그대로입니다. 체크 표시는 ::after 가상 요소의 테두리로 그립니다.',
    'indeterminate는 HTML 속성이 아니라 DOM 프로퍼티라서 useLayoutEffect로 input에 직접 넣고, onChange에서도 prop 값으로 되돌립니다. 부모-자식 전체 선택에서 사용자가 눌러도 상태 계산은 사용하는 쪽이 맡게 하려는 것으로 보이며 이유는 코드에 없어 추론입니다.',
    '라벨은 input을 감싸는 label 요소라서 htmlFor나 id 없이 연결됩니다. 자식이 없어도 label이 그려지므로 아이콘만 있는 체크박스는 aria-label이 필요합니다.',
    '오류 표현은 Input과 같이 aria-invalid입니다. 선택자 우선순위상 오류의 테두리 색이 선택(accent)의 테두리 색보다 이깁니다. 그래서 오류 상태에서 선택하면 danger 테두리에 accent 배경이 됩니다(개발 서버에서 라이트로 확인).',
    '색은 semantic 토큰만 씁니다. 기본 테두리는 borderStrong, 선택은 accent 배경과 onAccent 체크 표시, 포커스는 accent 윤곽선입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '네이티브 checkbox라서 Tab으로 포커스가 가고 Space로 토글됩니다. 개발 서버에서 Space로 토글됨을 확인했습니다. 라이트만 확인했습니다.',
        level: 'manual',
      },
      {
        text: ':focus-visible일 때 accent 2px 윤곽선을 2px 띄워 그립니다(checkbox.css.ts). 개발 서버에서 키보드 포커스로 라이트의 윤곽선(rgb 194, 65, 12, 2px, offset 2px)을 확인했고 다크는 확인하지 않았습니다.',
        level: 'manual',
      },
      {
        text: '오류 상태에서도 포커스 윤곽선 색은 accent 그대로입니다. 오류는 테두리 색으로만 구분됩니다. Input과 달리 윤곽선이 오류 색으로 바뀌지 않지만 윤곽선은 항상 보입니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '이 페이지는 checkbox-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 예제의 체크박스는 label 글자나 aria-label로 이름이 있습니다.',
        level: 'auto',
      },
      {
        text: '일부 선택은 input의 indeterminate 프로퍼티로 전달되므로 보조 기술은 "혼합" 상태로 읽을 수 있습니다. checkbox.test.tsx가 프로퍼티를 검사하지만 실제 스크린 리더로 읽어 보지는 않았습니다.',
        level: 'none',
      },
      {
        text: 'Checkbox는 aria-invalid를 스스로 설정하지 않고 오류 메시지를 aria-describedby로 잇지도 않습니다. 직접 주거나 Field를 써야 하는데 Field.Control은 input에 id, aria-describedby, aria-invalid, disabled를 넣어 줍니다. 이 조합은 확인하지 않았습니다.',
        level: 'none',
      },
      {
        text: '그룹(과일 목록)을 묶는 fieldset 같은 컴포넌트는 없습니다. 묶음의 이름은 사용하는 쪽이 fieldset과 legend 등으로 주어야 합니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '라벨 글자(text)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '기본 테두리는 borderStrong이라 bg 위 라이트 약 3.25:1, 다크 약 3.47:1이고 surface 위에서는 라이트 약 3.05:1, 다크 약 3.17:1로 3:1 이상입니다(color.test.ts, 값은 contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: '선택된 상자의 accent 배경은 bg 위 라이트 약 5.00:1, 다크 약 6.75:1이고 그 위의 체크 표시(onAccent)는 4.5:1 이상입니다(color.test.ts). 오류의 danger 테두리는 bg 위 라이트 약 6.07:1, 다크 약 7.03:1입니다.',
        level: 'auto',
      },
      {
        text: '비활성의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
