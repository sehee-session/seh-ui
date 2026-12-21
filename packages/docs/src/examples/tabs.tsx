import { Tabs, vars, type TabsVariant } from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = ComponentProps<typeof Tabs.Root>;
type TabProps = ComponentProps<typeof Tabs.Tab>;
type PanelProps = ComponentProps<typeof Tabs.Panel>;

const variantNotes = {
  underline:
    '목록 아래에 1px 선을 두고 선택한 탭 아래에 accent 2px 막대를 둡니다. 기본값입니다.',
  border:
    '탭이 목록 너비를 나눠 갖고 서로 맞붙은 테두리를 그립니다. 선택한 탭은 accent 배경에 onAccent 글자입니다.',
} satisfies Record<TabsVariant, string>;

const variants = Object.keys(variantNotes) as TabsVariant[];

const TabsExample = () => (
  <>
    {variants.map((variant) => (
      <Tabs.Root
        key={variant}
        variant={variant}
        defaultValue="write"
        style={{ marginBottom: vars.spacing.xl }}
      >
        <Tabs.List aria-label={variant}>
          <Tabs.Tab value="write">작성</Tabs.Tab>
          <Tabs.Tab value="preview">미리보기</Tabs.Tab>
          <Tabs.Tab value="history" disabled>
            기록
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="write">글을 작성하는 패널입니다.</Tabs.Panel>
        <Tabs.Panel value="preview">미리보기 패널입니다.</Tabs.Panel>
        <Tabs.Panel value="history">기록 패널입니다.</Tabs.Panel>
      </Tabs.Root>
    ))}
  </>
);

export default TabsExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    '<Tabs.Root> 안에 <Tabs.List>, 그 안에 <Tabs.Tab value>, 목록 밖에 같은 value의 <Tabs.Panel>을 둡니다. 탭과 패널은 value 문자열로 짝을 짓고 id, aria-controls, aria-labelledby는 Root가 만들어 줍니다.',
    '선택 상태는 두 방식 중 하나로 관리합니다. defaultValue만 주면 Tabs가 스스로 관리하고, value와 onValueChange를 함께 주면 바깥에서 제어합니다. 타입이 둘을 섞어 쓰지 못하게 막습니다.',
    '비활성 탭은 Tab에 disabled를 줍니다. 방향키 이동에서 건너뛰고 opacity 0.5와 not-allowed 커서가 적용됩니다.',
    '선택되지 않은 Panel은 hidden이고 자식도 렌더링하지 않습니다. 탭을 옮기면 이전 패널 안의 상태는 사라집니다.',
    'Tabs.List의 aria-label처럼 div의 나머지 속성은 그대로 전달됩니다. 목록의 이름은 사용하는 쪽에서 줍니다.',
  ],
  propTables: [
    {
      title: 'Tabs.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'variant',
          type: unionType(Object.keys(variantNotes)),
          defaultValue: "'underline'",
          description: '탭의 모양입니다. List, Tab, Panel이 이 값을 따릅니다.',
        },
        {
          name: 'defaultValue',
          type: 'string',
          description:
            '처음 선택할 탭의 value입니다. 스스로 관리할 때 씁니다. value와 함께 줄 수 없습니다.',
        },
        {
          name: 'value',
          type: 'string',
          description:
            '선택한 탭의 value입니다. 제어할 때 쓰며 onValueChange가 필수입니다.',
        },
        {
          name: 'onValueChange',
          type: '(value: string) => void',
          description:
            '다른 탭이 선택될 때 불립니다. 이미 선택된 탭을 다시 누르면 불리지 않습니다.',
        },
      ]),
    },
    {
      title: 'Tabs.List',
      rows: [
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
        {
          name: 'onKeyDown',
          type: '(event: KeyboardEvent) => void',
          description:
            '방향키 처리보다 먼저 불립니다. 여기서 preventDefault하면 방향키 이동을 하지 않습니다.',
        },
      ],
    },
    {
      title: 'Tabs.Tab',
      rows: defineProps<TabProps>()([
        {
          name: 'value',
          type: 'string',
          description: '짝이 되는 Tabs.Panel의 value입니다. 필수입니다.',
        },
        {
          name: 'type',
          type: 'string',
          defaultValue: "'button'",
          description: 'form 안에서 제출되지 않도록 기본값이 button입니다.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          description:
            '네이티브 disabled 속성입니다. 방향키 이동에서 건너뜁니다.',
        },
        {
          name: 'onClick',
          type: '(event: MouseEvent) => void',
          description:
            '선택보다 먼저 불립니다. 여기서 preventDefault하면 선택되지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Tabs.Panel',
      rows: defineProps<PanelProps>()([
        {
          name: 'value',
          type: 'string',
          description: '짝이 되는 Tabs.Tab의 value입니다. 필수입니다.',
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
        '목록에서는 선택된 탭 하나에만 멈추고(나머지는 tabIndex -1), 다음 Tab은 패널로 갑니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowRight',
      action:
        '다음 탭으로 포커스를 옮기고 곧바로 선택합니다. 마지막 탭에서는 처음으로 돌아갑니다. 비활성 탭은 건너뜁니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowLeft',
      action:
        '이전 탭으로 포커스를 옮기고 곧바로 선택합니다. 처음 탭에서는 마지막으로 돌아갑니다. 비활성 탭은 건너뜁니다.',
      level: 'auto',
    },
    {
      keys: 'Home',
      action: '비활성이 아닌 첫 탭으로 포커스를 옮기고 선택합니다.',
      level: 'auto',
    },
    {
      keys: 'End',
      action: '비활성이 아닌 마지막 탭으로 포커스를 옮기고 선택합니다.',
      level: 'auto',
    },
    {
      keys: 'Alt/Ctrl/Meta + 방향키·Home·End',
      action: '무시합니다. 브라우저 단축키에 맡깁니다.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space',
      action:
        '탭이 네이티브 button이라 브라우저가 클릭으로 처리합니다. 별도 코드는 없습니다. 선택된 탭에서 Enter를 눌러 변화가 없음을 개발 서버에서 확인했고 Space는 눌러 보지 않았습니다.',
      level: 'manual',
    },
    {
      keys: 'ArrowUp, ArrowDown',
      action:
        '처리하지 않습니다. 가로 배치만 지원합니다. 개발 서버에서 ArrowDown을 눌러 이동하지 않음을 확인했습니다.',
      level: 'manual',
    },
  ],
  decisions: [
    '방향키로 포커스를 옮기면 곧바로 선택까지 되는 자동 활성화 방식입니다(tabs.tsx의 moveFocus가 focus() 뒤에 click()을 부릅니다). 수동 활성화(방향키는 포커스만, Enter·Space로 선택)를 택하지 않은 이유는 코드에 없어 추론입니다. 패널 전환이 가볍고 즉시 일어나므로 한 번에 전환되는 쪽을 택했을 것으로 보입니다.',
    '탭 목록은 roving tabindex입니다. 선택된 탭만 tabIndex 0이고 나머지는 -1이라 Tab 키는 목록을 한 번에 지나갑니다. 선택된 탭이 비활성이거나 없으면 비활성이 아닌 첫 탭이 대신 tabIndex 0을 받습니다(syncTabStop).',
    'Tabs.Panel은 항상 tabIndex 0이라 패널 안에 포커스할 요소가 없어도 Tab으로 패널에 닿을 수 있습니다. tabIndex를 prop으로 덮어쓸 수 있습니다. 이유는 코드에 없어 추론입니다. 패널이 비어 있거나 글만 있을 때 키보드 사용자가 내용에 닿게 하려는 의도로 보입니다.',
    '선택 상태를 Root의 context 하나로 모으고 Tab과 Panel은 value 문자열로 짝을 짓습니다. id는 useId와 value로 만들어 서버·클라이언트에서 같고 value의 특수문자는 encodeURIComponent로 처리합니다.',
    '선택 표시용 막대(Indicator)는 aria-hidden인 span이 선택된 탭의 offsetLeft와 폭을 따라 움직입니다. ResizeObserver로 크기 변화를 다시 재고, prefers-reduced-motion: no-preference일 때만 이동 애니메이션을 씁니다. 잴 수 없으면 탭 자체의 선택 스타일이 남습니다.',
    '색은 semantic 토큰만 씁니다. 선택은 accent, 나머지 탭 글자는 textDim, 구분선은 border, border 변형의 선택 글자는 onAccent입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '방향키·Home·End 이동, Alt·Ctrl·Meta 무시, Tab이 선택된 탭 한 곳에만 멈추는 동작은 tabs.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: 'Enter와 Space는 별도 코드 없이 네이티브 button의 동작에 맡깁니다. 개발 서버에서 Enter를 눌러 선택된 탭에서 변화가 없음을 확인했고 Space는 눌러 보지 않았습니다.',
        level: 'manual',
      },
      {
        text: '탭과 패널 모두 :focus-visible일 때 accent 2px 윤곽선을 그립니다. border 변형의 선택된 탭은 배경이 accent라서 윤곽선을 onAccent로 바꿉니다(tabs.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 윤곽선 색과 보임을 확인했습니다.',
        level: 'manual',
      },
      {
        text: '가로 배치만 지원하고 ArrowUp·ArrowDown은 처리하지 않습니다. aria-orientation도 설정하지 않아 기본값(horizontal)에 맡깁니다. 개발 서버에서 ArrowDown이 아무것도 하지 않음을 확인했습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'List는 role="tablist", Tab은 role="tab", Panel은 role="tabpanel"입니다. Tab은 aria-selected와 aria-controls를, Panel은 aria-labelledby를 가집니다. 연결은 tabs.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 tabs-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: 'Tabs.List에는 이름이 없습니다. aria-label이나 aria-labelledby는 사용하는 쪽에서 주어야 하고 컴포넌트가 강제하지는 않습니다.',
        level: 'none',
      },
      {
        text: '비활성 탭은 네이티브 disabled라서 포커스를 받지 않고 방향키에서도 건너뜁니다. 그래서 스크린 리더로 비활성 탭에 닿을 수 없을 수 있습니다. aria-disabled만 쓰는 방식은 지원하지 않습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '탭 글자(textDim)와 선택된 탭 글자(accent)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'border 변형에서 선택된 탭의 글자(onAccent)는 accent 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)과 border 변형 선택 탭의 윤곽선(onAccent)은 글자 기준 4.5:1을 넘는 쌍이라 윤곽선 기준 3:1도 넘습니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'border 변형 탭의 테두리와 underline 변형 목록의 아래 선은 border 토큰인데 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미칩니다(contrast-rows.ts에 검사 안 하는 쌍으로 적힌 값을 직접 계산). 선택된 탭은 색뿐 아니라 막대나 accent 배경으로도 구분되지만 구분선 자체는 흐립니다.',
        level: 'none',
      },
      {
        text: '비활성 탭의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
