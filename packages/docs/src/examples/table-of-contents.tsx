import { TableOfContents, vars } from '@seh-ui/react';
import {
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  useRef,
} from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type TocProps = ComponentProps<typeof TableOfContents>;

const layout: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 12rem',
  gap: vars.spacing.xl,
  height: '16rem',
};

const scroller: CSSProperties = { overflowY: 'auto' };

const sections = [
  { id: 'toc-install', label: 'Installation', depth: 1 },
  { id: 'toc-props', label: 'Props', depth: 1 },
  { id: 'toc-examples', label: 'Examples', depth: 1 },
  { id: 'toc-basic', label: 'Basic', depth: 2 },
  { id: 'toc-controlled', label: 'Controlled', depth: 2 },
  { id: 'toc-faq', label: 'FAQ', depth: 1 },
] as const;

const TableOfContentsExample = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest('a');
    const scroller = scrollRef.current;
    const target = link && document.getElementById(link.hash.slice(1));
    if (!link || !scroller || !target) return;
    event.preventDefault();
    scroller.scrollTop +=
      target.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  };

  return (
    <div style={layout}>
      <div
        ref={scrollRef}
        style={scroller}
        tabIndex={0}
        role="region"
        aria-label="목차 예제 본문"
      >
        {sections.map(({ id, label }) => (
          <section key={id} id={id} style={{ minHeight: '12rem' }}>
            <h3>{label}</h3>
            <p>스크롤하면 오른쪽 목차의 활성 항목이 바뀝니다.</p>
          </section>
        ))}
      </div>
      <TableOfContents
        items={[...sections]}
        scrollRef={scrollRef}
        onClick={scrollToSection}
      />
    </div>
  );
};

export default TableOfContentsExample;

export const meta: PageMeta = {
  usage: [
    'items에 { id, label, depth }를 순서대로 주고, 각 id와 같은 id를 가진 제목 요소를 문서에 둡니다. 목차는 href="#id" 링크를 그리고 제목 요소를 document.getElementById로 찾아 현재 위치를 추적합니다. depth는 1~3이고 기본 1이며 깊을수록 들여씁니다.',
    '스크롤하는 곳이 창이 아니라 어떤 요소 안이면 그 요소의 ref를 scrollRef로 줍니다. 위 미리보기가 그 예이며 왼쪽 영역을 스크롤하면 오른쪽 목차의 현재 항목이 바뀝니다. scrollRef가 없으면 문서 전체의 스크롤을 봅니다.',
    'offset은 위쪽을 가리는 고정 헤더 높이(px)입니다. 제목의 위쪽이 이 값 이하로 올라온 마지막 제목이 현재 항목입니다.',
    '현재 항목은 스스로 추적합니다(observedId). 바깥에서 정하려면 activeId를 주고 onActiveIdChange로 링크 클릭을 받습니다. 링크를 누르면 추적하던 값이 클릭한 항목으로 바로 바뀌고 onActiveIdChange가 불립니다.',
    '이 문서는 주소를 #/이름 해시로 라우팅합니다. 목차 링크의 href="#id"가 이 라우팅과 부딪혀 클릭하면 홈으로 돌아가므로 미리보기는 nav의 onClick에서 링크의 기본 이동을 막고 직접 스크롤합니다. 해시 라우팅을 쓰지 않는 앱에서는 필요하지 않습니다.',
  ],
  propTables: [
    {
      title: 'TableOfContents',
      rows: defineProps<TocProps>()([
        {
          name: 'items',
          type: 'TableOfContentsItem[]',
          description:
            '목차 항목입니다. 각 항목은 { id: string, label: string, depth?: 1 | 2 | 3 }입니다. 필수입니다.',
        },
        {
          name: 'title',
          type: 'string',
          defaultValue: "'목차'",
          description:
            '목록 위에 보이는 제목이자 nav의 접근 가능한 이름입니다.',
        },
        {
          name: 'offset',
          type: 'number',
          defaultValue: '0',
          description: '현재 제목을 정할 때 위쪽에서 뺄 높이(px)입니다.',
        },
        {
          name: 'scrollRef',
          type: 'RefObject<HTMLElement | null>',
          description:
            '스크롤하는 요소입니다. 없으면 창의 스크롤을 기준으로 합니다.',
        },
        {
          name: 'activeId',
          type: 'string',
          description:
            '현재 항목의 id입니다. 주면 스스로 추적한 값 대신 이 값을 씁니다.',
        },
        {
          name: 'onActiveIdChange',
          type: '(id: string) => void',
          description:
            '링크를 눌렀을 때 그 항목의 id와 함께 불립니다. 스크롤로 바뀐 값에는 불리지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'nav에 붙는 클래스입니다.',
        },
      ]),
    },
  ],
  decisions: [
    '현재 항목은 링크의 aria-current="location"으로 표시합니다. 현재 페이지가 아니라 문서 안의 위치라서 "page" 대신 "location"을 씁니다(table-of-contents.tsx). 이 값을 고른 이유는 코드에 없어 추론입니다.',
    '화면에 보이는 제목에 해당하는 링크는 data-visible이 붙어 text 색과 medium 굵기가 됩니다. 현재 항목과 보이는 항목이 같은 스타일이라 색과 굵기만으로는 둘을 구분할 수 없고, 구분은 aria-current로만 전달됩니다.',
    '맨 끝까지 스크롤하면(scrollTop + clientHeight가 scrollHeight - 1 이상) 마지막 제목이 현재 항목이 됩니다. 마지막 제목이 위쪽까지 올라오지 못해도 마지막 항목이 현재가 되게 하려는 처리로 보이며, 이유는 코드에 없어 추론입니다(active-heading.ts).',
    '왼쪽 레일은 aria-hidden SVG입니다. 링크 위치를 재서 경로를 그리고 보이는 구간을 text 색 선으로 칠하며, resize 때 다시 잽니다. 장식이라 스크린 리더는 읽지 않습니다.',
    '레일의 선 이동과 링크 색 전환은 300ms transition입니다. prefers-reduced-motion: reduce에서는 둘 다 transition이 꺼집니다(table-of-contents.css.ts). 처음 그릴 때는 레일이 애니메이션 없이 자리를 잡고 이후 변화부터 움직입니다.',
    'title 문자열을 p 요소로 그리고 nav의 aria-labelledby가 가리킵니다. 헤딩(h*)이 아니라 p라서 문서의 헤딩 구조에 끼어들지 않습니다.',
    '색은 semantic 토큰만 씁니다. 링크는 textDim, 현재·보이는 항목은 text, 레일 바탕선은 border입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '목차 링크는 네이티브 a라서 Tab으로 이동하고 Enter로 실행합니다. 별도 키보드 코드는 없습니다.',
        level: 'none',
      },
      {
        text: '링크는 :focus-visible일 때 accent 2px 윤곽선을 안쪽(오프셋 -2px)으로 그립니다(table-of-contents.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 보이는지 확인했습니다.',
        level: 'manual',
      },
      {
        text: '스크롤되는 영역은 키보드로 닿을 수 있어야 합니다(axe의 scrollable-region-focusable). 미리보기의 스크롤 영역은 tabIndex 0과 role="region", 이름을 주어 닿을 수 있게 했습니다. 이 규칙은 실제 레이아웃이 필요해 jsdom 테스트로는 검사하지 못하고 속성만 검사합니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root는 nav이고 title("목차")이 이름입니다. 현재 항목의 링크에 aria-current="location"이 붙고 하나뿐입니다. table-of-contents.test.tsx와 table-of-contents-page.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 table-of-contents-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '현재 항목이 바뀔 때 스크린 리더에 알리는 장치(aria-live)는 없습니다. 링크를 눌렀을 때 포커스를 제목으로 옮기는 코드는 없습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '링크(textDim)와 현재·보이는 항목(text)은 bg 위에서 4.5:1 이상입니다(color.test.ts). 현재 항목이 색이 아니라 굵기와 aria-current로 구분되는 점은 위 설계 결정에 적었습니다.',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 글자 기준 4.5:1을 넘는 쌍이라 윤곽선 기준 3:1도 넘습니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '레일의 바탕선(border)은 bg 위에서 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미칩니다(contrast-rows.ts에 검사 안 하는 쌍으로 적힌 값을 직접 계산). 보이는 구간은 text 색 선이 위에 그려지고 항목 정보는 글자가 전달하지만, 정보 전달에 필요한 경계인지는 판단하지 않았습니다.',
        level: 'none',
      },
    ],
  },
};
