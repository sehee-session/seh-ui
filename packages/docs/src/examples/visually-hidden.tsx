import { Button, Icon, VisuallyHidden, vars } from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type HiddenProps = ComponentProps<typeof VisuallyHidden>;

const VisuallyHiddenExample = () => (
  <>
    <label>
      <VisuallyHidden>제목</VisuallyHidden>
      <input placeholder="라벨은 화면에 안 보입니다" size={40} />
    </label>
    <p style={{ color: vars.color.textDim, fontSize: vars.fontSize.xs }}>
      스크린리더는 이 입력칸을 &apos;제목&apos;으로 읽습니다.
    </p>
    <Button variant="icon">
      <Icon icon="close" />
      <VisuallyHidden>닫기</VisuallyHidden>
    </Button>
  </>
);

export default VisuallyHiddenExample;

export const meta: PageMeta = {
  usage: [
    '화면에는 보이지 않지만 스크린 리더는 읽어야 하는 글자를 <VisuallyHidden> 안에 둡니다. 위 미리보기에는 두 가지 쓰임이 있습니다. 입력칸을 감싼 <label> 안에서 입력칸의 이름이 되는 것("제목")과, 아이콘만 있는 버튼 안에서 버튼의 이름이 되는 것("닫기")입니다.',
    '글자는 DOM에 그대로 있습니다. display: none이나 hidden 속성과 달리 접근성 트리에서 빠지지 않습니다. 그래서 이름이 필요한 요소 안쪽에 두면 그 요소의 이름에 포함됩니다.',
    '그릴 요소는 항상 span입니다. as 같은 props는 없고 span의 속성(id, className 등)을 그대로 받습니다. 다른 요소의 aria-describedby가 가리키는 id를 줄 수도 있습니다(ColorModeToggle이 지금 모드를 이렇게 알립니다).',
    '화면에 이미 보이는 글자의 이름을 중복해서 숨겨 두지 않습니다. 보이는 글자가 이름 역할을 하면 VisuallyHidden은 필요 없습니다.',
  ],
  props: defineProps<HiddenProps>()([
    {
      name: 'children',
      type: 'ReactNode',
      description: '화면에서는 숨기고 스크린 리더에는 읽힐 내용입니다.',
    },
    {
      name: 'className',
      type: 'string',
      description:
        '컴포넌트 클래스 뒤에 합쳐집니다. span의 나머지 속성도 그대로 넘어갑니다.',
    },
  ]),
  decisions: [
    '숨김은 CSS로만 합니다(visually-hidden.css.ts). position: absolute, 너비·높이 1px, padding 0, margin -1px, overflow: hidden, clip-path: inset(50%), white-space: nowrap, border 0입니다. 요소를 지우지 않고 1px로 줄여 접근성 트리에 남깁니다.',
    'white-space: nowrap은 1px 폭 안에서 글자가 줄바꿈되어 스크린 리더가 단어를 끊어 읽는 일을 막으려는 선택으로 보입니다(이유는 코드에 없어 추론).',
    '컴포넌트는 span 하나뿐이고 로직이 없습니다. 접근성 이름을 어디에 어떻게 쓸지는 사용하는 쪽이 정합니다.',
    '이 컴포넌트는 포커스를 받지 않습니다. 숨겨진 글자 안에 링크나 버튼을 넣으면 보이지 않는 채로 Tab 순서에 들어가므로 쓰지 않습니다. 이를 막는 코드는 없습니다.',
    'position: absolute라 가장 가까운 위치 지정 조상 기준으로 놓입니다. 그 조상 밖에서 1px 요소가 스크롤 영역을 만드는지는 확인하지 않았습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'VisuallyHidden은 포커스를 받지 않고 키보드 동작이 없습니다. 안에 포커스 가능한 요소를 넣으면 보이지 않는 포커스가 생기므로 글자만 넣습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '감싼 label 안에 두면 입력칸의 이름이 됩니다. visually-hidden.test.tsx가 검사하고 visually-hidden-page.test.tsx가 미리보기에서도 검사합니다.',
        level: 'auto',
      },
      {
        text: '아이콘만 있는 버튼 안에 두면 버튼의 이름이 되고 아이콘은 aria-hidden이라 이름에 섞이지 않습니다. visually-hidden-page.test.tsx가 미리보기에서 검사합니다.',
        level: 'auto',
      },
      {
        text: '브라우저에서 미리보기의 두 숨김 글자("제목", "닫기")가 너비·높이 1px, position: absolute, clip-path: inset(50%)로 계산되고 화면에는 나타나지 않는 것을 확인했습니다.',
        level: 'manual',
      },
      {
        text: '이 페이지는 visually-hidden-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '미리보기의 입력칸은 "제목"이라는 눈에 보이는 라벨 없이 placeholder만 보입니다. 시각 사용자는 입력을 시작하면 placeholder가 사라져 무엇을 쓰는 칸인지 알 수 없게 됩니다. 시각 라벨이 가능한 곳에서는 보이는 라벨을 쓰는 편이 낫습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '숨겨진 글자는 화면에 보이지 않아 색 대비의 대상이 아닙니다.',
        level: 'none',
      },
      {
        text: '미리보기의 안내 문구(textDim)는 bg 위에서 4.5:1 이상입니다(color.test.ts). tokens의 contrast로 계산한 값은 라이트 5.27:1, 다크 5.62:1입니다.',
        level: 'auto',
      },
    ],
  },
};
