import {
  Select,
  vars,
  VisuallyHidden,
  type SelectSize,
  type SelectVariant,
} from '@seh-ui/react';
import { type ComponentProps, type CSSProperties, useState } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = ComponentProps<typeof Select.Root>;
type LabelProps = ComponentProps<typeof Select.Label>;
type TriggerProps = ComponentProps<typeof Select.Trigger>;
type PopupProps = ComponentProps<typeof Select.Popup>;
type ItemProps = ComponentProps<typeof Select.Item>;

const variantNotes = {
  border:
    '사방에 borderStrong 테두리와 radius.md 모서리를 둡니다. 기본값입니다.',
  underline:
    '아래쪽 2px 선만 두고 모서리를 없앱니다. 글자는 fontWeight.medium입니다.',
} satisfies Record<SelectVariant, string>;

const sizeNotes = {
  sm: 'size.xl 높이, fontSize.xs, 좌우 여백 spacing.sm',
  md: 'size.xl의 1.25배 높이, fontSize.sm, 좌우 여백 spacing.md. 기본값입니다.',
  lg: 'size.2xl 높이, fontSize.md, 좌우 여백 spacing.lg',
} satisfies Record<SelectSize, string>;

const fruits = [
  { value: 'apple', label: '사과' },
  { value: 'pear', label: '배' },
  { value: 'grape', label: '포도' },
  { value: 'peach', label: '복숭아' },
];

const numbers = Array.from({ length: 30 }, (_, index) => ({
  value: String(index + 1),
  label: `${index + 1}번`,
}));

const variants = Object.keys(variantNotes) as SelectVariant[];

const sizes = Object.keys(sizeNotes) as SelectSize[];

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  maxWidth: '24rem',
  marginBottom: vars.spacing.xl,
};

const SelectExample = () => {
  const [fruit, setFruit] = useState<string | null>(null);
  const [basket, setBasket] = useState<string[]>([]);

  return (
    <>
      <div style={column}>
        <div>
          <Select.Root items={fruits} value={fruit} onValueChange={setFruit}>
            <Select.Label>과일</Select.Label>
            <Select.Trigger placeholder="과일 선택" />
            <Select.Popup>
              <Select.Item value={null}>선택 안 함</Select.Item>
              {fruits.map((item) => (
                <Select.Item
                  key={item.value}
                  value={item.value}
                  disabled={item.value === 'grape'}
                >
                  {item.label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </div>
        <div>
          <Select.Root
            multiple
            items={fruits}
            value={basket}
            onValueChange={setBasket}
          >
            <Select.Label>여러 과일</Select.Label>
            <Select.Trigger placeholder="여러 개 선택" />
            <Select.Popup>
              {fruits.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Root>
        </div>
        <Select.Root items={numbers} defaultValue="1">
          <VisuallyHidden>
            <Select.Label>번호</Select.Label>
          </VisuallyHidden>
          <Select.Trigger />
          <Select.Popup>
            {numbers.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      </div>
      {variants.map((variant) => (
        <div key={variant} style={column}>
          {sizes.map((size) => (
            <Select.Root key={size} items={fruits} defaultValue="apple">
              <Select.Trigger
                variant={variant}
                size={size}
                aria-label={`${variant} ${size}`}
              />
              <Select.Popup aria-label={`${variant} ${size}`}>
                {fruits.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
          ))}
          <Select.Root items={fruits} disabled>
            <Select.Trigger
              variant={variant}
              aria-label={`${variant} 비활성`}
              placeholder="비활성"
            />
          </Select.Root>
        </div>
      ))}
    </>
  );
};

export default SelectExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    '<Select.Root items> 안에 <Select.Label>, <Select.Trigger>, <Select.Popup>을 두고 Popup 안에 <Select.Item value>를 나열합니다. Popup은 열렸을 때만 그려집니다.',
    'items는 값과 라벨의 목록이고 Trigger가 고른 값을 라벨로 바꿔 보여 줄 때 씁니다. Item은 따로 그려야 하므로 같은 목록을 한 번 더 돌립니다.',
    '값은 Input과 같은 두 방식 중 하나로 관리합니다. defaultValue만 주면 Select가 스스로 기억하고, value와 onValueChange를 함께 주면 바깥에서 제어합니다. 타입이 둘을 섞어 쓰지 못하게 막습니다.',
    'multiple을 주면 값이 string[]이 되고 항목을 누를 때마다 더하고 뺍니다. 목록은 열린 채로 있습니다. 단일 선택은 항목을 고르면 닫힙니다.',
    'value가 null인 Item은 "선택 안 함" 항목입니다. 고르면 단일 선택은 null로, 다중 선택은 빈 배열로 비웁니다.',
    '비활성은 Root의 disabled(전체) 또는 Trigger의 disabled, Item의 disabled(항목 하나)로 표현합니다. 비활성 항목은 방향키 이동에서 건너뜁니다.',
    '이름은 Select.Label이나 Trigger의 aria-label, aria-labelledby로 줍니다. 예제 끝의 번호 선택처럼 화면에 라벨을 보이지 않을 때는 VisuallyHidden으로 감싼 Label을 씁니다.',
    '오류 상태는 Input과 같습니다. Trigger에 aria-invalid를 주면 테두리가 danger 색이 됩니다. 이 페이지의 예제에는 오류 상태를 넣지 않았습니다.',
  ],
  propTables: [
    {
      title: 'Select.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'items',
          type: '{ value: string | null; label: ReactNode }[]',
          description:
            '선택지의 목록입니다. Trigger가 고른 값을 라벨로 바꿔 보여 줄 때 씁니다. 필수입니다.',
        },
        {
          name: 'multiple',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '켜면 value와 defaultValue, onValueChange의 값이 string[]이 됩니다.',
        },
        {
          name: 'defaultValue',
          type: 'string | null | string[]',
          description:
            '처음 고를 값입니다. 스스로 관리할 때 씁니다. value와 함께 줄 수 없습니다. 기본은 null(multiple이면 빈 배열)입니다.',
        },
        {
          name: 'value',
          type: 'string | null | string[]',
          description:
            '고른 값입니다. 제어할 때 쓰며 onValueChange가 필수입니다.',
        },
        {
          name: 'onValueChange',
          type: '(value: string | null | string[]) => void',
          description:
            '값이 바뀔 때 불립니다. 이미 고른 값을 단일 선택에서 다시 고르면 불리지 않습니다.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: '켜면 Trigger가 비활성이 되고 목록이 열리지 않습니다.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          description: 'Label, Trigger, Popup을 넣습니다. 필수입니다.',
        },
      ]),
    },
    {
      title: 'Select.Label',
      rows: defineProps<LabelProps>()([
        {
          name: 'onClick',
          type: '(event: MouseEvent) => void',
          description:
            '불린 뒤 preventDefault하지 않았다면 Trigger로 포커스를 옮깁니다. 목록은 열지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Select.Trigger',
      rows: defineProps<TriggerProps>()([
        {
          name: 'variant',
          type: unionType(variants),
          defaultValue: "'border'",
          description: '버튼의 모양입니다.',
        },
        {
          name: 'size',
          type: unionType(sizes),
          defaultValue: "'md'",
          description: '높이, 좌우 여백, 글자 크기를 정합니다.',
        },
        {
          name: 'placeholder',
          type: 'ReactNode',
          description:
            '고른 값이 없을 때 textDim 색으로 보입니다. 이름을 대신하지 않습니다.',
        },
        {
          name: 'icon',
          type: 'ReactNode',
          defaultValue: '<ExpandIcon />',
          description:
            '오른쪽 아이콘입니다. aria-hidden이고 열리면 180도 돕니다.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          description:
            '주면 값 표시와 아이콘 대신 이 내용을 그립니다. 버튼의 나머지 구조는 그대로입니다.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          description: 'Root의 disabled와 합쳐서 하나라도 켜지면 비활성입니다.',
        },
        {
          name: 'aria-label',
          type: 'string',
          description:
            '주면 Label보다 우선합니다. Popup도 같은 이름을 따라갑니다.',
        },
        {
          name: 'aria-invalid',
          type: 'boolean | "true" | "false" | "grammar" | "spelling"',
          description:
            '값이 있고 "false"가 아니면 오류 스타일이 적용됩니다. Select가 스스로 켜지는 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Select.Popup',
      rows: defineProps<PopupProps>()([
        {
          name: 'aria-label',
          type: 'string',
          description:
            '목록의 이름입니다. 주지 않으면 Trigger의 aria-label을 따라갑니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Select.Item',
      rows: defineProps<ItemProps>()([
        {
          name: 'value',
          type: 'string | null',
          description:
            'Root의 items와 같은 값입니다. null은 선택을 비우는 항목입니다. 필수입니다.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          description:
            'aria-disabled와 opacity 0.5가 적용됩니다. 눌러도 고르지 않고 방향키 이동에서 건너뜁니다.',
        },
        {
          name: 'icon',
          type: 'ReactNode',
          defaultValue: '<CheckIcon />',
          description: '고른 항목의 왼쪽 표시입니다. aria-hidden입니다.',
        },
        {
          name: 'onClick',
          type: '(event: MouseEvent) => void',
          description:
            '선택보다 먼저 불립니다. 여기서 preventDefault하면 고르지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
  ],
  keyTable: [
    {
      keys: 'Tab',
      action:
        '목록이 열려 있으면 값을 바꾸지 않고 닫은 뒤 다음 요소로 넘어갑니다. 버튼에는 Tab으로 닿습니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (닫힘)',
      action:
        '목록을 열고 고른 항목을 강조합니다. 고른 항목이 없으면 첫 항목입니다.',
      level: 'manual',
    },
    {
      keys: 'Enter, Space (닫힘)',
      action: '목록을 열고 고른 항목을 강조합니다.',
      level: 'auto',
    },
    {
      keys: 'Home, End (닫힘)',
      action: '목록을 열고 처음 또는 마지막 항목을 강조합니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (열림)',
      action:
        '다음·이전 항목을 강조합니다. 비활성 항목은 건너뛰고 끝에서 멈춥니다(돌아가지 않습니다).',
      level: 'auto',
    },
    {
      keys: 'Home, End (열림)',
      action: '비활성이 아닌 처음·마지막 항목을 강조합니다.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space (열림)',
      action:
        '강조한 항목을 고릅니다. 단일 선택은 닫히고 다중 선택은 열린 채 더하고 뺍니다. 강조한 항목이 없으면 닫기만 합니다.',
      level: 'auto',
    },
    {
      keys: 'Alt + ArrowUp (열림)',
      action:
        '단일 선택은 강조한 항목을 고르고 닫습니다. 다중 선택은 고르지 않고 닫기만 합니다.',
      level: 'auto',
    },
    {
      keys: 'Escape (열림)',
      action: '값을 바꾸지 않고 닫습니다. 이벤트를 바깥으로 전파하지 않습니다.',
      level: 'auto',
    },
    {
      keys: '글자',
      action:
        '그 글자로 시작하는 항목을 찾아 강조하고 닫혀 있으면 엽니다. 0.5초 안에 이어 치면 합쳐서 찾고 같은 글자만 반복하면 같은 글자로 시작하는 항목을 차례로 돕니다. 한글은 초성(ㄱ 등)으로도 찾습니다.',
      level: 'auto',
    },
    {
      keys: 'Ctrl, Meta 조합, 조합 중(IME)',
      action: '처리하지 않고 브라우저에 맡깁니다.',
      level: 'none',
    },
  ],
  decisions: [
    'Trigger는 role="combobox"인 button이고 aria-haspopup="listbox", aria-expanded를 가집니다. 열렸을 때만 aria-controls와 aria-activedescendant가 붙습니다. 네이티브 select가 아니라 직접 만든 목록이라 항목에 스타일을 입히고 다중 선택과 초성 검색을 둘 수 있습니다. 네이티브 select를 쓰지 않은 이유는 코드에 없어 추론입니다.',
    '포커스는 항상 Trigger에 있고 항목은 포커스를 받지 않습니다. 강조한 항목은 aria-activedescendant로 가리킵니다. 목록을 마우스로 눌러도 Trigger가 포커스를 잃지 않도록 Popup이 mousedown을 막습니다.',
    '목록은 Popover API가 있으면 popover="manual"로 top layer에 띄우고 position: fixed로 Trigger 옆에 놓습니다(select.tsx의 PopupList, place.ts). 부모의 overflow나 z-index에 잘리지 않게 하려는 것으로 보이며 이유는 코드에 없어 추론입니다. 창 크기·스크롤이 바뀌면 위치를 다시 잡고 바깥을 누르면 닫습니다.',
    '값 관리는 Tabs와 같은 방식으로 defaultValue만 주면 스스로, value와 onValueChange를 함께 주면 제어합니다. 타입이 둘을 섞지 못하게 합니다.',
    '고른 값의 라벨은 Root의 items에서 찾아 Trigger에 보여 줍니다. 그래서 Popup이 닫혀 Item이 그려지지 않아도 값의 이름이 보입니다.',
    'Input·Textarea와 같은 fieldVariants·fieldSizes를 씁니다. 테두리, 포커스, 오류 규칙이 같고 Trigger만 높이를 size 토큰으로 정하고 inline-flex로 값과 아이콘을 양끝에 놓습니다. 열리면 테두리가 accent가 됩니다.',
    '색은 semantic 토큰만 씁니다. Popup 테두리는 border, 배경은 bg, 강조한 항목은 surface, 고른 항목의 글자는 accent입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '열고 닫기, 방향키·Home·End 이동, 비활성 항목 건너뜀, Enter·Space 선택, Alt+ArrowUp, Escape, Tab, 글자 검색은 select.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '개발 서버에서 Tab으로 버튼에 간 뒤 ArrowDown으로 열고, ArrowDown과 Enter로 다중 선택 항목을 고르면 목록이 열린 채 남고, Escape로 닫히며 포커스는 버튼에 남음을 확인했습니다. 단일 선택은 눌러 보지 않았습니다.',
        level: 'manual',
      },
      {
        text: 'Trigger는 border가 :focus-visible일 때 accent 테두리와 2px 윤곽선을 그립니다. underline은 윤곽선을 투명하게 하고 아래 선만 accent로 바꿉니다(styles/field.css.ts).',
        level: 'manual',
      },
      {
        text: 'Trigger에 aria-invalid를 주면 오류 선택자가 :focus-visible 뒤에 있어 underline은 포커스를 받아도 아래 선이 danger 그대로입니다. 개발 서버에서 underline Trigger에 aria-invalid를 붙이고 Tab으로 포커스해 윤곽선이 투명(rgba 0, 0, 0, 0)이고 아래 선이 라이트 rgb(190, 18, 60) 그대로임을 확인했습니다(다크는 확인하지 않았습니다). Input·Textarea와 같은 원인이며 컴포넌트 수정 이슈로 따로 다뤄야 합니다.',
        level: 'manual',
      },
      {
        text: '글자 검색의 초성 일치와 IME 조합 중 입력 무시는 한글 입력기로 직접 쳐 보지 않았습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'Trigger의 이름은 Select.Label이 있으면 그 글자이고, Trigger의 aria-label이 있으면 그것이 우선입니다. Popup(role="listbox")도 같은 이름을 따라갑니다. 항목은 role="option"이며 aria-selected와 비활성의 aria-disabled를 가집니다. 연결은 select.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 select-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(닫힌 상태). 열린 목록은 axe로 검사하지 않았습니다.',
        level: 'auto',
      },
      {
        text: 'Select는 이름을 강제하지 않습니다. Label이나 aria-label이 없으면 버튼의 이름은 고른 값의 글자뿐입니다. 열린 listbox가 aria-activedescendant로 강조 항목을 알리는 방식이 실제 스크린 리더에서 읽히는지는 확인하지 못했습니다.',
        level: 'none',
      },
      {
        text: 'aria-invalid는 Trigger에 사용하는 쪽이 직접 줘야 합니다. 오류 메시지와의 aria-describedby 연결은 Field.Control이 id, aria-describedby, aria-invalid, disabled를 넣어 주는 방식을 쓸 수 있을 것으로 보이나 Select.Trigger와 함께 써서 확인하지는 않았습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '버튼 글자(text)와 placeholder(textDim)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '기본 테두리는 borderStrong입니다. bg 위 대비가 라이트 약 3.25:1, 다크 약 3.47:1이고 surface 위에서는 라이트 약 3.05:1, 다크 약 3.17:1로 3:1 이상입니다(color.test.ts, 값은 contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: '고른 항목의 글자(accent)는 강조(surface) 배경 위에서 라이트 약 4.69:1, 다크 약 6.17:1입니다(contrast 함수로 직접 계산). 일반 글자 기준 4.5:1 이상입니다.',
        level: 'manual',
      },
      {
        text: 'Popup의 테두리는 border 토큰이고 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미칩니다(contrast 함수로 직접 계산). 목록은 그림자(shadow.md)로도 구분되지만 테두리 자체는 흐립니다. 입력창 테두리와 달리 borderStrong이 아닙니다.',
        level: 'manual',
      },
      {
        text: '강조한 항목의 배경(surface)과 Popup 배경(bg)의 대비는 라이트 약 1.06:1, 다크 약 1.09:1로 매우 낮아 강조 표시는 색만으로는 구분이 약합니다. 포커스는 항상 Trigger에 있고 강조는 aria-activedescendant로도 전달됩니다.',
        level: 'manual',
      },
      {
        text: '비활성 항목과 Trigger의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
