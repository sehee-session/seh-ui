import { Appbar, Button, type ColorMode, ColorModeToggle } from '@seh-ui/react';
import { type ComponentProps, useState } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RootProps = ComponentProps<typeof Appbar.Root>;

const bars = [
  { label: '항상 보이는 앱바', title: 'stories', hideOnScroll: false },
  {
    label: '스크롤하면 숨는 앱바',
    title: '모바일에서는 길어서 말줄임으로 보이는 아주 긴 제목',
    hideOnScroll: true,
  },
];

const paragraphs = Array.from(
  { length: 12 },
  (_, index) => `${index + 1}번째 글이에요. 이 상자를 스크롤해 보세요.`,
);

const AppbarExample = () => {
  const [mode, setMode] = useState<ColorMode>('system');

  return (
    <>
      {bars.map(({ label, title, hideOnScroll }) => (
        <div
          key={label}
          role="group"
          aria-label={label}
          tabIndex={0}
          style={{ height: '16rem', overflowY: 'auto', isolation: 'isolate' }}
        >
          <Appbar.Root hideOnScroll={hideOnScroll}>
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
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      ))}
    </>
  );
};

export default AppbarExample;

export const meta: PageMeta = {
  usage: [
    '<Appbar.Root> 안에 <Appbar.Leading>(왼쪽 로고나 뒤로 가기), <Appbar.Title>(제목), <Appbar.Actions>(오른쪽 버튼 묶음)를 순서대로 둬요. 세 부분 모두 선택이며 필요한 것만 써요.',
    'Root는 header 요소, Leading과 Actions는 div, Title은 span이에요. 모두 해당 요소의 나머지 속성과 ref를 그대로 받아요. Appbar만의 props는 Root의 hideOnScroll 하나예요.',
    'Root는 기본이 sticky라서 스크롤해도 화면 위에 붙어 있어요. sticky는 부모 요소 안에서만 붙으니, Root를 감싼 요소가 앱바 높이만 하면 함께 올라가요. 페이지 내용을 담은 요소 안에 바로 두세요.',
    '<Appbar.Root hideOnScroll>은 아래로 스크롤한 만큼 점점 위로 밀려 사라지고, 어느 위치에서든 위로 올리면 바로 다시 나타나요. 창 스크롤과 가장 가까운 스크롤 상자를 모두 따라가요.',
    '바 안에 키보드 포커스가 있거나 운영체제에서 동작 줄이기(prefers-reduced-motion)를 켰으면 hideOnScroll이어도 숨기지 않아요.',
    'Title은 한 줄로 고정되고 넘치면 말줄임(...)으로 줄어들어요. Leading과 Actions는 줄어들지 않아요. 위 미리보기의 두 번째 앱바가 긴 제목 예예요.',
    'Actions는 margin-left: auto라서 제목이 짧아도 항상 오른쪽 끝에 붙어요.',
  ],
  propTables: [
    {
      title: 'Appbar.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'hideOnScroll',
          type: 'boolean',
          defaultValue: 'false',
          description: '아래로 스크롤하면 사라지고 위로 올리면 다시 나타나요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Appbar.Leading · Appbar.Title · Appbar.Actions',
      rows: [
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ],
    },
  ],
  decisions: [
    '기본이 position: sticky, top: 0, z-index: 20이에요. Select 목록(10)이나 Tooltip(1)보다 위에 있어서 본문 내용이 앱바 아래로 지나가요. top을 className으로 바꾸면 그 위치에 붙고 숨을 때도 그만큼 더 올라가요(appbar.css.ts).',
    'hideOnScroll은 다시 렌더링하지 않고 translate만 바꿔요. 서버 렌더링 결과는 평범한 header이고 스크롤 감지는 브라우저에서만 시작해요(use-hide-on-scroll.ts).',
    'CSS 스크롤 애니메이션은 스크롤 방향을 알 수 없어서, 스크롤 양을 JS로 따라가요.',
    'Root는 네이티브 header 요소예요. 별도 role을 주지 않고 요소의 의미에 맡겨요(appbar.tsx).',
    '높이는 최소 size 3xl(4rem)이고 위·오른쪽·왼쪽 안쪽 여백에 env(safe-area-inset-*)을 더해요. 노치가 있는 기기에서 내용이 가려지지 않게 하려는 처리예요(appbar.css.ts).',
    'Leading과 Actions 안의 a·button에는 ::after 가상 요소로 최소 size 2xl(3rem)의 터치 영역을 넓혀요. 눈에 보이는 크기는 그대로 두고 누를 수 있는 면적만 키워요.',
    'Leading과 Title은 같은 글꼴 크기(xl)·굵기(bold)·자간(-0.04em)을 써요. 같은 제목 줄로 읽히게 하려는 의도로 보이며, 이유는 코드에 없어 추론이에요.',
    '배경은 bg, 글자는 text 토큰이에요. 경계선이나 그림자는 없어요. 아래 콘텐츠와 구분이 필요하면 사용하는 쪽에서 className으로 더해요.',
    '앱바 안의 버튼과 링크는 각자의 포커스 표시를 가져요. Appbar 자체는 포커스 스타일이 없어요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'sticky 앱바는 Shift+Tab으로 거슬러 올라갈 때 포커스된 본문 요소를 가릴 수 있어요. 필요하면 사용하는 쪽에서 스크롤 상자에 scroll-padding-top을 앱바 높이만큼 주세요.',
        level: 'none',
      },
      {
        text: 'hideOnScroll로 숨은 앱바에 Tab으로 들어가면 바로 다시 나타나고, 포커스가 안에 있는 동안은 숨지 않아요(appbar.test.tsx).',
        level: 'auto',
      },
      {
        text: 'Appbar는 키보드 동작을 직접 처리하지 않아요. 안의 링크와 버튼이 DOM 순서대로 Tab 순서에 들어가요. 개발 서버에서 미리보기 앱바 안의 홈 링크, 색상 모드 버튼, 글쓰기, 로그아웃이 DOM 순서대로 모두 tabIndex 0임을 확인했어요. Tab 키를 눌러 하나씩 이동하는 것까지는 확인하지 않았어요.',
        level: 'manual',
      },
      {
        text: '포커스 표시는 각 자식(Button, 링크)이 그려요. Leading의 일반 a는 브라우저 기본 윤곽선을 써요(appbar.css.ts에 포커스 스타일 없음). 개발 서버 다크 모드에서 키보드로 포커스한 a의 윤곽선이 브라우저 기본값(auto 1px)임을 확인했어요. 라이트 모드와 대비는 확인하지 않았어요.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root가 header 요소예요. body에 바로 두면 banner 랜드마크이고, article·section·main 안에 두면 banner가 아닌 일반 header예요(HTML-AAM). 이 문서의 미리보기는 article 안이라 banner가 아니에요. 미리보기의 앱바 둘이 banner 중복 규칙(landmark-no-duplicate-banner)에 걸리지 않는 것을 appbar-page.test.tsx가 axe로 검사해요. testing-library의 role 조회는 header를 위치와 상관없이 banner로 돌려줘서 이 구분의 근거가 되지 못해요.',
        level: 'auto',
      },
      {
        text: '한 페이지에는 banner 랜드마크가 하나여야 해요. 앱바를 페이지 맨 위에 하나만 두고 article·section 안의 header와 섞지 않는 것은 사용하는 쪽의 책임이에요.',
        level: 'none',
      },
      {
        text: '이 페이지는 appbar-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 미리보기에 앱바를 둘 두었지만 article 안이라 banner가 중복되지 않아요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '말줄임으로 잘린 제목의 전체 글은 DOM에 남아 있어 스크린 리더는 전체를 읽어요. 눈으로는 잘려 보이고 title 속성 같은 보조 표시는 없어요.',
        level: 'none',
      },
      {
        text: '아이콘만 있는 링크나 버튼의 이름(aria-label)은 사용하는 쪽에서 줘요. 미리보기의 홈 링크는 aria-label="홈"을 가져요.',
        level: 'manual',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '글자(text)는 배경(bg) 위에서 4.5:1 이상이에요(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Appbar는 경계선을 그리지 않아 border 토큰 대비 문제가 없어요.',
        level: 'manual',
      },
    ],
  },
};
