import { Button, Icon, Tooltip, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type TooltipProps = ComponentProps<typeof Tooltip>;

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

const placementNotes = {
  top: '트리거 위, 가로 가운데. 기본값입니다.',
  bottom: '트리거 아래, 가로 가운데',
  left: '트리거 왼쪽, 세로 가운데',
  right: '트리거 오른쪽, 세로 가운데',
} satisfies Record<(typeof placements)[number], string>;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(placementNotes).map(
      ([name, note]) => `placement="${name}": ${note}`,
    ),
    '<Tooltip content="설정"><Button>...</Button></Tooltip>처럼 트리거 하나를 감쌉니다. 트리거에 마우스를 올리거나 포커스가 들어오면 content가 보입니다.',
    'children은 React 요소 하나여야 합니다. Tooltip이 그 요소에 aria-describedby를 이어 붙입니다. 트리거가 이미 가진 aria-describedby는 지우지 않고 뒤에 합칩니다.',
    '트리거는 키보드로 포커스를 받을 수 있어야 합니다. 이 페이지의 버튼처럼 button이나 링크를 씁니다. 포커스를 받지 못하는 요소를 감싸면 키보드 사용자는 열 수 없습니다.',
    '글자 없이 아이콘만 있는 트리거는 이름을 따로 줍니다. 마지막 예제의 aria-label="설정"이 그 예입니다. Tooltip의 content는 이름이 아니라 부가 설명(aria-describedby)으로 연결됩니다.',
    'delay는 밀리초입니다. 0보다 크면 그만큼 지나야 보이고, 그 전에 벗어나면 열리지 않습니다. 마지막 예제는 300입니다.',
    '나머지 span 속성(id, style, aria-* 등)은 트리거를 감싼 바깥 span에 넘어갑니다. onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown은 호출한 쪽 것도 함께 실행됩니다.',
  ],
  props: defineProps<TooltipProps>()([
    {
      name: 'content',
      type: 'ReactNode',
      description:
        '툴팁에 보일 내용입니다. 필수입니다. 최대 너비 16rem을 넘으면 줄을 바꿉니다.',
    },
    {
      name: 'children',
      type: 'ReactElement',
      description:
        '트리거 요소 하나입니다. 필수입니다. aria-describedby가 이어 붙여집니다.',
    },
    {
      name: 'placement',
      type: unionType(placements),
      defaultValue: "'top'",
      description: '툴팁이 놓이는 쪽입니다.',
    },
    {
      name: 'delay',
      type: 'number',
      defaultValue: '0',
      description:
        '열리기까지 기다리는 밀리초입니다. 닫을 때는 기다리지 않습니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '바깥 span의 클래스 뒤에 합쳐집니다.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab (트리거에 포커스가 들어옴)',
      action:
        '툴팁이 열립니다. delay가 있으면 그만큼 기다린 뒤 열립니다. 포커스가 있는 동안 열려 있습니다.',
      level: 'auto',
    },
    {
      keys: 'Tab (트리거에서 포커스가 나감)',
      action:
        '툴팁이 닫힙니다. 마우스 포인터가 아직 트리거 위에 있으면 닫지 않습니다.',
      level: 'auto',
    },
    {
      keys: 'Escape (트리거 안에 포커스가 있을 때)',
      action:
        '툴팁을 바로 닫습니다. 기다리던 delay도 취소합니다. 포커스는 트리거에 그대로 있고 이벤트를 막거나 전파를 끊지 않습니다. 다시 열려면 포커스를 나갔다 들어오거나 마우스를 벗어났다 올려야 합니다.',
      level: 'auto',
    },
  ],
  decisions: [
    '툴팁은 role="tooltip"인 span이고 트리거의 aria-describedby가 그 id를 가리킵니다. id는 useId로 만듭니다. 닫혀 있을 때는 hidden 속성을 붙이고 열리면 뗍니다.',
    '열고 닫는 조건을 마우스(hover)와 포커스 두 가지로 따로 기억합니다. 한쪽이 남아 있으면 다른 쪽이 끝나도 닫지 않습니다. 마우스를 벗어나도 포커스가 있으면, 포커스를 잃어도 마우스가 올라와 있으면 열려 있습니다.',
    'Escape는 트리거를 감싼 바깥 span의 keydown에서 처리합니다. 그래서 트리거 안에서 키가 눌려야 동작합니다. 마우스로만 연 툴팁은 포커스가 없어 Escape로 닫을 수 없습니다. 이 한계는 코드에서 읽은 것입니다.',
    '툴팁은 pointer-events: none입니다. 툴팁 위로 마우스를 옮길 수 없어 툴팁에 올라가 읽거나 복사하는 용도는 아닙니다. 이유는 코드에 없어 추론입니다.',
    '툴팁은 position: absolute로 트리거를 감싼 relative 바깥 span 기준으로 놓입니다. 트리거와의 간격은 spacing.xs입니다. 부모의 overflow가 잘라 내면 툴팁도 잘립니다. Popover API나 top layer는 쓰지 않습니다(Select와 다릅니다).',
    '색은 semantic 토큰만 씁니다. 배경은 text, 글자는 bg라 라이트에서는 어두운 배경에 밝은 글자, 다크에서는 밝은 배경에 어두운 글자가 됩니다. 모서리는 radius.md, 글자는 fontSize.sm입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '트리거에 포커스가 들어오면 열리고 나가면 닫히며 Escape로 바로 닫을 수 있습니다. 마우스와 포커스 중 한쪽이 남아 있으면 닫히지 않습니다(tooltip.test.tsx와 tooltip-page.test.tsx가 검사합니다).',
        level: 'auto',
      },
      {
        text: '마우스를 올린 채로는 키보드 포커스가 없어 Escape가 듣지 않습니다. 마우스로 연 툴팁을 키보드로 닫을 수 없다는 점을 tooltip-page.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '툴팁 자체는 포커스를 받지 않습니다. 포커스 표시는 트리거(이 페이지에서는 Button)의 것을 따릅니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '툴팁은 role="tooltip"이고 트리거의 aria-describedby로 연결되어 트리거의 설명이 됩니다. 이미 있던 aria-describedby는 지우지 않고 합칩니다(tooltip.test.tsx가 검사합니다).',
        level: 'auto',
      },
      {
        text: '닫혀 있을 때도 hidden인 툴팁을 aria-describedby가 가리킵니다. 테스트 도구(dom-testing-library)의 계산에서는 닫힌 상태에서도 트리거의 설명이 content로 잡힙니다(tooltip-page.test.tsx가 검사). 실제 스크린 리더가 hidden인 대상의 설명을 읽는 방식은 환경마다 다를 수 있어 확인하지 못했습니다.',
        level: 'none',
      },
      {
        text: '툴팁은 열릴 때 따로 알림(aria-live)을 내지 않습니다. 스크린 리더는 트리거에 도착했을 때 이름 뒤에 설명으로 읽습니다.',
        level: 'none',
      },
      {
        text: '이 페이지는 tooltip-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(닫힌 상태, 색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인).',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '툴팁 글자(bg)는 배경(text) 위에서 4.5:1 이상입니다. 라이트 약 15.82:1, 다크 약 12.26:1입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '툴팁에는 테두리가 없고 배경이 text 토큰이라 페이지 배경(bg)과 라이트 약 15.82:1, 다크 약 12.26:1로 구분됩니다(contrast 함수로 직접 계산). border 토큰은 쓰지 않습니다.',
        level: 'manual',
      },
      {
        text: '툴팁이 마우스를 올려도 닫히지 않게(hoverable) 해야 하는지, 포인터가 툴팁 위로 갈 수 없는(pointer-events: none) 구조가 WCAG 1.4.13(호버나 포커스로 나타나는 내용)을 충족하는지는 판단이 필요합니다. 코드에서 읽은 사실만 적었고 기준 충족 여부는 단정하지 않습니다.',
        level: 'none',
      },
    ],
  },
};
