import { Footer, Typography } from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type LinksProps = ComponentProps<typeof Footer.Links>;

const FooterExample = () => (
  <Footer.Root>
    <Footer.Brand>
      <Typography variant="h5" as="h3">
        희희의 프로젝트
      </Typography>
      <span>직접 만들고 직접 쓰는 것들을 모았어요.</span>
    </Footer.Brand>

    <Footer.Links title="seh-ui">
      <Footer.Link href="https://github.com/sehee-session/seh-ui">
        GitHub
      </Footer.Link>
      <span>프레임워크에 묶이지 않는 개인 디자인 시스템</span>
    </Footer.Links>

    <Footer.Links title="heestory">
      <Footer.Link href="https://github.com/sehee-session/heestory">
        GitHub
      </Footer.Link>
      <span>React Router와 Supabase로 만든 개인 블로그</span>
    </Footer.Links>

    <Footer.Bottom>
      <span>© {new Date().getFullYear()} 희희</span>
      <span>Built with seh-ui</span>
    </Footer.Bottom>
  </Footer.Root>
);

export default FooterExample;

export const meta: PageMeta = {
  usage: [
    '<Footer.Root> 안에 <Footer.Brand>(소개), <Footer.Links>(링크 묶음, 여러 개 가능), <Footer.Bottom>(저작권 등 맨 아래 줄)를 둬요. Links 안의 링크는 <Footer.Link>로 써요. 모두 선택이며 필요한 것만 써요.',
    'Root는 footer, Brand와 Bottom은 div, Links는 nav, Link는 a예요. 모두 해당 요소의 나머지 속성과 ref를 받아요.',
    'Links의 title을 주면 묶음 제목이 보이고, 그 제목이 nav의 이름(aria-labelledby)이 돼요. title을 주지 않으면 nav에 이름이 없으니 aria-label을 직접 주어야 해요.',
    'Root는 flex wrap이라 좁은 화면에서 Brand와 Links가 아래로 내려가요. Bottom은 항상 한 줄 전체(flex-basis 100%)를 차지해요.',
  ],
  propTables: [
    {
      title: 'Footer.Links',
      rows: defineProps<LinksProps>()([
        {
          name: 'title',
          type: 'string',
          description:
            '묶음 제목이에요. 글자로 보이고 nav의 접근 가능한 이름이 돼요. 문자열만 받으며 HTML의 title 속성(툴팁)이 아니에요.',
        },
        {
          name: 'aria-label',
          type: 'string',
          description:
            'title 없이 nav에 이름을 줄 때 써요. 나머지 nav 속성처럼 그대로 전달돼요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Footer.Root · Footer.Brand · Footer.Link · Footer.Bottom',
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
    'Root는 네이티브 footer, Links는 네이티브 nav예요. 별도 role을 주지 않고 요소의 의미에 맡겨요(footer.tsx).',
    'Links의 title은 p 요소로 그려지고 useId로 만든 id를 nav의 aria-labelledby가 가리켜요. 같은 푸터에 nav가 여럿이어도 이름이 서로 달라 구분돼요. 제목 요소를 헤딩(h*)이 아니라 p로 둔 이유는 코드에 없어 추론이에요. 문서의 헤딩 구조를 건드리지 않으려는 의도로 보여요.',
    '호출하는 쪽이 aria-labelledby를 넘기면 그 값이 title로 만든 값을 덮어써요(props를 뒤에 펼침). title과 함께 쓰면 title 제목이 이름이 되지 않을 수 있어요.',
    'Root는 위쪽에 border 1px 선, 배경 surface, 글자 textDim이에요. Bottom도 위쪽에 border 1px 선을 둬 맨 아래 줄을 나눠요.',
    '링크는 textDim에 밑줄이 없고, hover하면 accent와 밑줄이 돼요. 평소에 밑줄이 없어서 링크가 색만으로 구분되지 않을 수 있어요. 같은 줄의 일반 글자도 textDim이라 색 차이가 없고 위치와 묶음 제목으로 링크임을 알려요. 이 판단은 코드에서 읽은 것이고 WCAG 1.4.1(색에만 의존하지 않기) 충족 여부는 판단하지 않았어요.',
    '아래쪽 안쪽 여백에 env(safe-area-inset-bottom)을 더해 홈 인디케이터가 있는 기기에서 가려지지 않게 해요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Footer는 키보드 동작을 직접 처리하지 않아요. 링크가 DOM 순서대로 Tab 순서에 들어가요.',
        level: 'none',
      },
      {
        text: '링크는 :focus-visible일 때 accent 2px 윤곽선을 오프셋 3px로 그려요(footer.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 보이는지 확인했어요.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root가 footer 요소예요. body에 바로 두면 contentinfo 랜드마크이고 article·section·main 안에 두면 contentinfo가 아니에요(HTML-AAM). 이 문서의 미리보기는 article 안이라 contentinfo가 아니에요. 미리보기가 contentinfo 중복 규칙(landmark-no-duplicate-contentinfo)에 걸리지 않는 것을 footer-page.test.tsx가 axe로 검사해요.',
        level: 'auto',
      },
      {
        text: 'Links는 nav이고 title로 이름을 얻어요. 이름이 있는 nav는 랜드마크 목록에서 "seh-ui", "heestory"처럼 구분돼요. 미리보기의 두 nav가 서로 다른 이름을 갖는 것을 footer-page.test.tsx가 검사하고 axe의 같은 이름 landmark 중복 규칙에도 걸리지 않아요.',
        level: 'auto',
      },
      {
        text: 'title 없이 Links를 쓰면 nav에 이름이 없어 landmark가 구분되지 않아요. 컴포넌트가 aria-label을 강제하지는 않아요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '글자(textDim)는 surface 위에서 라이트 4.95:1, 다크 5.14:1이에요(tokens의 contrast로 계산). 묶음 제목(text)과 링크 hover(accent)도 surface 위 4.5:1 이상이에요(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Root와 Bottom의 위쪽 선(border)은 surface 위에서 라이트 약 1.16:1, 다크 약 1.14:1로 3:1에 못 미쳐요(tokens의 contrast로 계산). 선은 영역을 나누는 장식으로 쓰이고 정보는 글자가 전달하지만, 정보 전달에 필요한 경계인지는 판단하지 않았어요.',
        level: 'none',
      },
    ],
  },
};
