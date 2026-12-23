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
