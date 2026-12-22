import { Appbar, Button, type ColorMode, ColorModeToggle } from '@seh-ui/react';
import { type ComponentProps, useState } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RootProps = ComponentProps<typeof Appbar.Root>;

const titles = [
  'stories',
  '모바일에서는 길어서 말줄임으로 보이는 아주 긴 제목',
];

const AppbarExample = () => {
  const [mode, setMode] = useState<ColorMode>('system');

  return (
    <>
      {titles.map((title) => (
        <Appbar.Root key={title}>
          <Appbar.Leading>
            <a
              href="#/appbar"
              aria-label="홈"
              style={{ textDecoration: 'none' }}
            >
              ~/
            </a>
          </Appbar.Leading>
          <Appbar.Title>{title}</Appbar.Title>
          <Appbar.Actions>
            <ColorModeToggle mode={mode} onModeChange={setMode} />
            <Button size="sm">글쓰기</Button>
            <Button size="sm" variant="ghost">
              로그아웃
            </Button>
          </Appbar.Actions>
        </Appbar.Root>
      ))}
    </>
  );
};

export default AppbarExample;

export const meta: PageMeta = {
  usage: [
    '<Appbar.Root> 안에 <Appbar.Leading>(왼쪽 로고나 뒤로 가기), <Appbar.Title>(제목), <Appbar.Actions>(오른쪽 버튼 묶음)를 순서대로 둡니다. 세 부분 모두 선택이며 필요한 것만 씁니다.',
    'Root는 header 요소, Leading과 Actions는 div, Title은 span입니다. 모두 해당 요소의 나머지 속성과 ref를 그대로 받습니다. Appbar만의 props는 없습니다.',
    'Title은 한 줄로 고정되고 넘치면 말줄임(...)으로 줄어듭니다. Leading과 Actions는 줄어들지 않습니다. 위 미리보기의 두 번째 앱바가 긴 제목 예입니다.',
    'Actions는 margin-left: auto라서 제목이 짧아도 항상 오른쪽 끝에 붙습니다.',
  ],
  propTables: [
    {
      title: 'Appbar.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Appbar.Leading · Appbar.Title · Appbar.Actions',
      rows: [
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ],
    },
  ],
  decisions: [
    'Root는 네이티브 header 요소입니다. 별도 role을 주지 않고 요소의 의미에 맡깁니다(appbar.tsx).',
    '높이는 최소 size 3xl(4rem)이고 위·오른쪽·왼쪽 안쪽 여백에 env(safe-area-inset-*)을 더합니다. 노치가 있는 기기에서 내용이 가려지지 않게 하려는 처리입니다(appbar.css.ts).',
    'Leading과 Actions 안의 a·button에는 ::after 가상 요소로 최소 size 2xl(3rem)의 터치 영역을 넓힙니다. 눈에 보이는 크기는 그대로 두고 누를 수 있는 면적만 키웁니다.',
    'Leading과 Title은 같은 글꼴 크기(xl)·굵기(bold)·자간(-0.04em)을 씁니다. 같은 제목 줄로 읽히게 하려는 의도로 보이며, 이유는 코드에 없어 추론입니다.',
    '배경은 bg, 글자는 text 토큰입니다. 경계선이나 그림자는 없습니다. 아래 콘텐츠와 구분이 필요하면 사용하는 쪽에서 className으로 더합니다.',
    '앱바 안의 버튼과 링크는 각자의 포커스 표시를 가집니다. Appbar 자체는 포커스 스타일이 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Appbar는 키보드 동작을 직접 처리하지 않습니다. 안의 링크와 버튼이 DOM 순서대로 Tab 순서에 들어갑니다. 개발 서버에서 미리보기 앱바 안의 홈 링크, 색상 모드 버튼, 글쓰기, 로그아웃이 DOM 순서대로 모두 tabIndex 0임을 확인했습니다. Tab 키를 눌러 하나씩 이동하는 것까지는 확인하지 않았습니다.',
        level: 'manual',
      },
      {
        text: '포커스 표시는 각 자식(Button, 링크)이 그립니다. Leading의 일반 a는 브라우저 기본 윤곽선을 씁니다(appbar.css.ts에 포커스 스타일 없음). 개발 서버 다크 모드에서 키보드로 포커스한 a의 윤곽선이 브라우저 기본값(auto 1px)임을 확인했습니다. 라이트 모드와 대비는 확인하지 않았습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root가 header 요소입니다. body에 바로 두면 banner 랜드마크이고, article·section·main 안에 두면 banner가 아닌 일반 header입니다(HTML-AAM). 이 문서의 미리보기는 article 안이라 banner가 아닙니다. 미리보기의 앱바 둘이 banner 중복 규칙(landmark-no-duplicate-banner)에 걸리지 않는 것을 appbar-page.test.tsx가 axe로 검사합니다. testing-library의 role 조회는 header를 위치와 상관없이 banner로 돌려줘서 이 구분의 근거가 되지 못합니다.',
        level: 'auto',
      },
      {
        text: '한 페이지에는 banner 랜드마크가 하나여야 합니다. 앱바를 페이지 맨 위에 하나만 두고 article·section 안의 header와 섞지 않는 것은 사용하는 쪽의 책임입니다.',
        level: 'none',
      },
      {
        text: '이 페이지는 appbar-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 미리보기에 앱바를 둘 두었지만 article 안이라 banner가 중복되지 않습니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '말줄임으로 잘린 제목의 전체 글은 DOM에 남아 있어 스크린 리더는 전체를 읽습니다. 눈으로는 잘려 보이고 title 속성 같은 보조 표시는 없습니다.',
        level: 'none',
      },
      {
        text: '아이콘만 있는 링크나 버튼의 이름(aria-label)은 사용하는 쪽에서 줍니다. 미리보기의 홈 링크는 aria-label="홈"을 가집니다.',
        level: 'manual',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '글자(text)는 배경(bg) 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Appbar는 경계선을 그리지 않아 border 토큰 대비 문제가 없습니다.',
        level: 'manual',
      },
    ],
  },
};
