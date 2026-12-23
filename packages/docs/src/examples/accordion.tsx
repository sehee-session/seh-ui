import { Accordion, vars } from '@seh-ui/react';
import type * as React from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = React.ComponentProps<typeof Accordion.Root>;
type ItemProps = React.ComponentProps<typeof Accordion.Item>;
type TriggerProps = React.ComponentProps<typeof Accordion.Trigger>;

const types = { single: true, multiple: true };

const column: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.xl,
  maxWidth: '32rem',
};

const single = [
  { value: 'a', title: '하나만 펼치기', body: '기본은 single이에요.' },
  {
    value: 'b',
    title: '다시 누르면 접힘',
    body: '열린 항목을 다시 누르면 닫혀요.',
  },
  {
    value: 'c',
    title: '키보드',
    body: '위·아래 화살표, Home, End로 옮겨요.',
  },
];

const multiple = [
  {
    value: 'a',
    title: '여러 개 펼치기',
    body: 'type="multiple"이면 여러 항목이 함께 열려요.',
  },
  {
    value: 'b',
    title: '독립적으로 접힘',
    body: '다른 항목을 열어도 이 항목은 그대로예요.',
  },
  {
    value: 'c',
    title: '비활성 항목',
    body: '비활성이면 열 수 없고 방향키 이동에서 건너뛰어요.',
  },
];

const AccordionExample = () => (
  <div style={column}>
    <Accordion.Root defaultValue={['a']}>
      {single.map(({ value, title, body }) => (
        <Accordion.Item key={value} value={value}>
          <Accordion.Trigger>{title}</Accordion.Trigger>
          <Accordion.Panel>{body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
    <Accordion.Root type="multiple" defaultValue={['a', 'b']}>
      {multiple.map(({ value, title, body }) => (
        <Accordion.Item key={value} value={value} disabled={value === 'c'}>
          <Accordion.Trigger>{title}</Accordion.Trigger>
          <Accordion.Panel>{body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  </div>
);

export default AccordionExample;

export const meta: PageMeta = {
  propTables: [
    {
      title: 'Accordion.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'type',
          type: unionType(Object.keys(types)),
          defaultValue: "'single'",
          description:
            'single은 한 번에 하나만 열리고 multiple은 여러 개가 열려요.',
        },
        {
          name: 'defaultValue',
          type: 'string[]',
          defaultValue: '[]',
          description:
            '처음 열려 있을 Item의 value 배열이에요. 스스로 관리할 때 써요. value와 함께 줄 수 없어요.',
        },
        {
          name: 'value',
          type: 'string[]',
          description:
            '열린 Item의 value 배열이에요. 제어할 때 쓰며 onValueChange가 필수예요.',
        },
        {
          name: 'onValueChange',
          type: '(value: string[]) => void',
          description:
            '열림 상태가 바뀔 때 새 배열과 함께 불려요. 스스로 관리할 때도 불려요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Accordion.Item',
      rows: defineProps<ItemProps>()([
        {
          name: 'value',
          type: 'string',
          description:
            '이 항목을 가리키는 값이에요. Root의 value 배열에 이 값이 있으면 열려요. 필수예요.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '안의 Trigger를 비활성으로 만들어요. 방향키 이동에서 건너뛰어요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Accordion.Trigger',
      rows: defineProps<TriggerProps>()([
        {
          name: 'headingLevel',
          type: '1 | 2 | 3 | 4 | 5 | 6',
          defaultValue: '3',
          description: '바깥 헤딩의 aria-level이에요.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          description:
            'Item의 disabled와 함께 적용돼요(둘 중 하나라도 true이면 비활성).',
        },
        {
          name: 'onClick',
          type: '(event: MouseEvent) => void',
          description:
            '여닫기보다 먼저 불려요. 여기서 preventDefault하면 여닫지 않아요.',
        },
        {
          name: 'onKeyDown',
          type: '(event: KeyboardEvent) => void',
          description:
            '방향키 처리보다 먼저 불려요. 여기서 preventDefault하면 이동하지 않아요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Accordion.Panel',
      rows: [
        {
          name: 'className',
          type: 'string',
          description:
            '컴포넌트 클래스 뒤에 합쳐져요. id, role, aria-labelledby, hidden은 Item과 Root가 정해요.',
        },
      ],
    },
  ],
  keyTable: [
    {
      keys: 'Tab',
      action:
        '모든 Trigger가 Tab 순서에 들어가요(roving tabindex 없음). 비활성 Trigger는 건너뛰어요.',
      level: 'manual',
    },
    {
      keys: 'ArrowDown',
      action:
        '같은 Accordion.Root 안의 다음 Trigger로 포커스를 옮겨요. 마지막에서는 처음으로 돌아가요. 비활성 Trigger는 건너뛰어요. 열고 닫지는 않아요.',
      level: 'manual',
    },
    {
      keys: 'ArrowUp',
      action:
        '이전 Trigger로 포커스를 옮겨요. 처음에서는 마지막으로 돌아가요. 비활성 Trigger는 건너뛰어요.',
      level: 'manual',
    },
    {
      keys: 'Home',
      action: '비활성이 아닌 첫 Trigger로 포커스를 옮겨요.',
      level: 'manual',
    },
    {
      keys: 'End',
      action: '비활성이 아닌 마지막 Trigger로 포커스를 옮겨요.',
      level: 'manual',
    },
    {
      keys: 'Alt/Ctrl/Meta + 방향키·Home·End',
      action: '무시해요. 브라우저 단축키에 맡겨요.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space',
      action:
        'Trigger가 네이티브 button이라 브라우저가 클릭으로 처리해 여닫아요. 별도 코드는 없어요.',
      level: 'manual',
    },
    {
      keys: 'ArrowLeft, ArrowRight',
      action: '처리하지 않아요. 세로 배치만 지원해요.',
      level: 'auto',
    },
  ],
  a11y: {
    keyboard: [
      {
        text: '방향키·Home·End 이동과 비활성 건너뜀, 중첩된 Accordion의 Trigger가 바깥 이동에 섞이지 않는 것은 accordion.test.tsx가 검사해요. Alt·Ctrl·Meta를 함께 누르면 이동하지 않는 것과 ArrowLeft·ArrowRight가 이동하지 않는 것은 accordion-page.test.tsx가 미리보기의 Trigger에서 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지 미리보기에서 Trigger에 포커스를 두고 ArrowDown·ArrowUp·Home·End를 실제 키 입력으로 눌러 이동과 순환, 비활성 항목 건너뜀을 개발 서버에서 확인했어요. Enter와 Space로 여닫는 것도 눌러 확인했어요. Tab 키 이동은 모든 Trigger의 tabIndex가 0이고 비활성만 제외됨을 확인했고 Tab 키를 눌러 지나가 보지는 않았어요.',
        level: 'manual',
      },
      {
        text: 'Trigger는 :focus-visible일 때 accent 2px 윤곽선을 오프셋 2px로 그려요(accordion.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 보이는지 확인했어요.',
        level: 'manual',
      },
      {
        text: '가로 이동(ArrowLeft·ArrowRight)은 처리하지 않아요. 세로 배치만 지원해요.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: 'Trigger는 aria-expanded와 aria-controls를 가진 button이고 Panel은 role="region"에 aria-labelledby로 이름을 얻어요. 연결은 accordion.test.tsx가 검사하고 accordion-page.test.tsx가 미리보기의 연결을 검사해요.',
        level: 'auto',
      },
      {
        text: 'Trigger는 role="heading"과 aria-level로 헤딩에 들어가 헤딩 탐색으로 닿아요. headingLevel 기본값이 3이라 놓이는 위치에 맞게 주어야 해요. 이 순서는 컴포넌트가 강제하지 않아요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 accordion-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '열린 Panel마다 role="region"이라 같은 이름의 region이 겹치면 axe의 landmark-unique에 걸려요(이슈 #100에서 확인한 문제). 컴포넌트가 이름 중복을 막지는 않아요. Panel이 많은 아코디언에서 모두 열면 landmark 목록이 길어지는 점은 접근성 판단이 필요한 부분이에요. 이 페이지의 미리보기는 제목을 서로 다르게 써서 피했어요.',
        level: 'none',
      },
      {
        text: '비활성 Trigger는 네이티브 disabled라서 포커스를 받지 않아 스크린 리더로 닿지 못할 수 있어요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'Trigger(text), Panel(textDim)은 bg 위에서 4.5:1 이상이에요(color.test.ts). 비활성 Trigger의 글자도 textDim이라 같은 기준이에요.',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 글자 기준 4.5:1을 넘는 쌍이라 윤곽선 기준 3:1도 넘어요(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Root 위쪽과 Item 아래쪽 구분선은 border 토큰인데 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미쳐요(contrast-rows.ts에 검사 안 하는 쌍으로 적힌 값을 직접 계산). 항목의 경계는 Trigger 글자와 여백으로도 구분되지만, 정보 전달에 필요한 경계인지는 판단하지 않았고 판단이 필요해요.',
        level: 'none',
      },
      {
        text: 'chevron(expand 아이콘)은 currentColor 선이라 Trigger의 글자색(text, 비활성이면 textDim)을 그대로 써요. 두 색 모두 bg 위에서 4.5:1 이상이라 아이콘 기준 3:1도 넘어요(color.test.ts).',
        level: 'auto',
      },
    ],
  },
};
