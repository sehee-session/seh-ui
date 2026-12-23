import { Breadcrumb } from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RootProps = ComponentProps<typeof Breadcrumb.Root>;

const BreadcrumbExample = () => (
  <Breadcrumb.Root>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#/">홈</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#/breadcrumb">컴포넌트</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.Root>
);

export default BreadcrumbExample;

export const meta: PageMeta = {
  propTables: [
    {
      title: 'Breadcrumb.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'aria-label',
          type: 'string',
          defaultValue: "'현재 위치'",
          description: 'nav의 접근 가능한 이름이에요.',
        },
        {
          name: 'listClassName',
          type: 'string',
          description: '안쪽 ol에 붙는 클래스예요.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'nav에 붙는 클래스예요.',
        },
      ]),
    },
    {
      title: 'Breadcrumb.Item · Breadcrumb.Link · Breadcrumb.Page',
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
    '구조는 nav > ol > li예요. 순서가 있는 목록이라 스크린 리더가 단계 수를 알려 줘요(breadcrumb.tsx).',
    '현재 페이지는 Breadcrumb.Page가 span에 aria-current="page"를 고정으로 붙여 표시해요. 링크가 아니라 글자예요. 마지막 단계를 링크로 만들지 않는 것이 기준 패턴이며 컴포넌트가 마지막 Item에만 쓰도록 강제하지는 않아요.',
    'nav의 이름은 기본 "현재 위치"예요. 이름을 비워 둘 수 없도록 기본값을 두었어요. 기본값이 한국어라 다른 언어 페이지에서는 aria-label을 직접 주어야 해요.',
    '구분자는 content: "/" / ""로 그려요. 슬래시 뒤의 빈 문자열이 대체 텍스트라서 지원하는 브라우저의 스크린 리더는 구분자를 읽지 않아요. 구분자 색은 textDim이에요.',
    '링크는 textDim, hover하면 text 색에 밑줄이에요. 현재 페이지는 text 색에 medium 굵기라 링크와 색과 굵기로 구분돼요. 링크에 평소 밑줄이 없어요.',
    '말줄임이나 접기는 없어요. 단계가 많으면 flex-wrap으로 줄바꿈해요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Breadcrumb은 키보드 동작을 직접 처리하지 않아요. 링크가 DOM 순서대로 Tab 순서에 들어가고 현재 페이지(span)는 포커스를 받지 않아요.',
        level: 'auto',
      },
      {
        text: '링크는 :focus-visible일 때 accent 2px 윤곽선을 오프셋 2px로 그려요(breadcrumb.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 보이는지 확인했어요.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root는 nav 요소라 navigation 랜드마크이고 aria-label이 이름이에요. 기본 이름은 "현재 위치"예요. breadcrumb.test.tsx와 breadcrumb-page.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: 'Page는 aria-current="page"를 가지고 링크가 아니에요. 미리보기에서 현재 단계가 그것 하나뿐임을 breadcrumb-page.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 breadcrumb-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '구분자의 빈 대체 텍스트(content: "/" / "")를 스크린 리더가 실제로 읽지 않는지는 확인하지 못했어요. 브라우저·스크린 리더에 따라 다를 수 있어요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '링크와 구분자(textDim)는 bg 위에서 4.5:1 이상이고 현재 페이지(text)도 bg 위에서 4.5:1 이상이에요(color.test.ts).',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 글자 기준 4.5:1을 넘는 쌍이라 윤곽선 기준 3:1도 넘어요(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Breadcrumb은 경계선을 그리지 않아 border 토큰 대비 문제가 없어요.',
        level: 'manual',
      },
    ],
  },
};
