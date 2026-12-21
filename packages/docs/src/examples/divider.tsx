import { Divider, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type HorizontalProps = Extract<
  Parameters<typeof Divider>[0],
  { orientation?: 'horizontal' }
>;

const orientations = ['horizontal', 'vertical'] as const;

const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.md,
  height: vars.size['2xl'],
};

const DividerExample = () => (
  <>
    <p>위</p>
    <Divider />
    <p>아래</p>
    <div style={row}>
      <span>왼쪽</span>
      <Divider orientation="vertical" />
      <span>오른쪽</span>
    </div>
    <p>장식용(decorative)</p>
    <Divider decorative />
    <div style={row}>
      <span>왼쪽</span>
      <Divider orientation="vertical" decorative />
      <span>오른쪽</span>
    </div>
  </>
);

export default DividerExample;

export const meta: PageMeta = {
  usage: [
    '<Divider />는 가로선(hr), <Divider orientation="vertical" />은 세로선(div)입니다. 세로선은 flex 컨테이너 안에 두면 align-self: stretch로 컨테이너 높이만큼 늘어납니다. 위 미리보기의 두 번째 줄이 그 예입니다.',
    '가로선은 width 100%·높이 1px, 세로선은 너비 1px에 최소 높이 1em입니다. 색은 border 토큰입니다. 둘 다 margin 0이라 간격은 둘러싼 쪽의 gap이나 margin으로 줍니다.',
    '내용을 구분하는 의미가 있는 선이면 기본값 그대로 두고, 눈에 보이는 꾸밈일 뿐이면 decorative를 줍니다. decorative는 role="none"을 붙여 보조 기술에서 선을 숨깁니다.',
    'children과 role은 받지 않습니다(타입이 막습니다). 나머지 hr·div 속성과 ref는 그대로 전달됩니다.',
  ],
  props: defineProps<HorizontalProps>()([
    {
      name: 'orientation',
      type: unionType(orientations),
      defaultValue: "'horizontal'",
      description:
        '선의 방향입니다. horizontal은 hr, vertical은 div를 그립니다. vertical일 때는 타입이 div의 속성을 받습니다.',
    },
    {
      name: 'decorative',
      type: 'boolean',
      defaultValue: 'false',
      description:
        'true이면 role="none"으로 보조 기술에서 숨깁니다. false이면 의미 있는 구분선(separator)입니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    '가로선은 hr 요소입니다. hr은 role 없이도 separator로 노출되므로 의미 있는 가로선은 role을 따로 붙이지 않고, decorative일 때만 role="none"을 붙입니다(divider.tsx).',
    '세로선은 div라서 의미 있는 선일 때 role="separator"와 aria-orientation="vertical"을 붙이고 decorative일 때는 role="none"만 붙입니다. 가로선에는 aria-orientation을 붙이지 않고 separator의 기본값(horizontal)에 맡깁니다.',
    'decorative의 기본값은 false입니다. 선을 기본적으로 의미 있는 구분으로 다루고 꾸밈이라고 밝힌 경우에만 숨깁니다. 기본값을 이쪽으로 둔 이유는 코드에 없어 추론입니다.',
    '타입을 방향별로 나눠 horizontal은 hr 속성, vertical은 div 속성을 받게 했습니다. orientation 값에 따라 ref와 이벤트 핸들러의 요소 타입이 달라집니다.',
    '선은 border가 아니라 background-color(border 토큰)로 그리고 border: 0을 줍니다. 두께가 1px로 고정되어 기본 hr 스타일의 영향을 받지 않습니다.',
    '선 자체는 포커스를 받지 않고 상호작용이 없습니다. 움직임·transition도 없어 prefers-reduced-motion과 관련이 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Divider는 포커스를 받지 않고 키보드 동작이 없습니다. tabindex를 주지 않는 한 Tab 순서에 들어가지 않습니다. 개발 서버에서 미리보기의 선 네 개에 focus()를 불러 보아 모두 tabIndex가 -1이고 포커스를 받지 않음을 확인했습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'decorative가 아닌 세로선은 role="separator"와 aria-orientation="vertical", decorative는 role="none"입니다. 가로선은 hr이라 별도 role이 없고 decorative일 때만 role="none"입니다. divider.test.tsx가 검사하고 divider-page.test.tsx가 미리보기의 role을 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 divider-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: 'separator는 이름이 필요하지 않아 aria-label을 요구하지 않습니다. 의미 있는 선에 이름을 붙이는 것은 필요할 때 사용하는 쪽이 aria-label로 줍니다.',
        level: 'none',
      },
      {
        text: '스크린 리더가 separator를 실제로 어떻게 읽는지(생략하는지 알리는지)는 확인하지 못했습니다. 읽어 본 적이 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '선(border)은 bg 위에서 라이트 약 1.23:1, 다크 약 1.24:1로 아이콘·테두리 기준 3:1에 못 미칩니다(contrast-rows.ts에 검사 안 하는 쌍으로 적힌 값을 직접 계산). 선이 정보를 전달하는 유일한 수단인지, 꾸밈으로 취급해도 되는지는 판단하지 않았고 판단이 필요합니다. decorative 선은 의미가 없어 이 기준의 대상이 아니라고 보는 해석도 있습니다.',
        level: 'none',
      },
    ],
  },
};
