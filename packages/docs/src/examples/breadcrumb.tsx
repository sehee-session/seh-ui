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
  usage: [
    '<Breadcrumb.Root> 안에 <Breadcrumb.Item>을 상위 단계부터 순서대로 둡니다. 각 Item 안에는 이동할 수 있는 단계는 <Breadcrumb.Link>, 현재 페이지는 <Breadcrumb.Page>를 넣습니다. 현재 페이지는 맨 마지막 Item에 둡니다.',
    '구분자 "/"는 두 번째 Item부터 CSS(::before)로 그립니다. 마크업에 구분자를 따로 쓰지 않습니다.',
    'Root는 nav, Item은 li, Link는 a, Page는 span입니다. Root가 안쪽에 ol을 만들어 Item을 감쌉니다. Root에 넘긴 className은 nav에, listClassName은 ol에 붙습니다.',
    'Root의 aria-label 기본값은 "현재 위치"입니다. 한 페이지에 breadcrumb이 둘 이상이거나 다른 말을 쓰고 싶으면 aria-label을 줍니다.',
  ],
  propTables: [
    {
      title: 'Breadcrumb.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'aria-label',
          type: 'string',
          defaultValue: "'현재 위치'",
          description: 'nav의 접근 가능한 이름입니다.',
        },
        {
          name: 'listClassName',
          type: 'string',
          description: '안쪽 ol에 붙는 클래스입니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'nav에 붙는 클래스입니다.',
        },
      ]),
    },
    {
      title: 'Breadcrumb.Item · Breadcrumb.Link · Breadcrumb.Page',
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
    '구조는 nav > ol > li입니다. 순서가 있는 목록이라 스크린 리더가 단계 수를 알려 줍니다(breadcrumb.tsx).',
    '현재 페이지는 Breadcrumb.Page가 span에 aria-current="page"를 고정으로 붙여 표시합니다. 링크가 아니라 글자입니다. 마지막 단계를 링크로 만들지 않는 것이 기준 패턴이며 컴포넌트가 마지막 Item에만 쓰도록 강제하지는 않습니다.',
    'nav의 이름은 기본 "현재 위치"입니다. 이름을 비워 둘 수 없도록 기본값을 두었습니다. 기본값이 한국어라 다른 언어 페이지에서는 aria-label을 직접 주어야 합니다.',
    '구분자는 content: "/" / ""로 그립니다. 슬래시 뒤의 빈 문자열이 대체 텍스트라서 지원하는 브라우저의 스크린 리더는 구분자를 읽지 않습니다. 구분자 색은 textDim입니다.',
    '링크는 textDim, hover하면 text 색에 밑줄입니다. 현재 페이지는 text 색에 medium 굵기라 링크와 색과 굵기로 구분됩니다. 링크에 평소 밑줄이 없습니다.',
    '말줄임이나 접기는 없습니다. 단계가 많으면 flex-wrap으로 줄바꿈합니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Breadcrumb은 키보드 동작을 직접 처리하지 않습니다. 링크가 DOM 순서대로 Tab 순서에 들어가고 현재 페이지(span)는 포커스를 받지 않습니다.',
        level: 'auto',
      },
      {
        text: '링크는 :focus-visible일 때 accent 2px 윤곽선을 오프셋 2px로 그립니다(breadcrumb.css.ts). 개발 서버에서 라이트·다크 모두 키보드로 포커스해 보이는지 확인했습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Root는 nav 요소라 navigation 랜드마크이고 aria-label이 이름입니다. 기본 이름은 "현재 위치"입니다. breadcrumb.test.tsx와 breadcrumb-page.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: 'Page는 aria-current="page"를 가지고 링크가 아닙니다. 미리보기에서 현재 단계가 그것 하나뿐임을 breadcrumb-page.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 breadcrumb-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '구분자의 빈 대체 텍스트(content: "/" / "")를 스크린 리더가 실제로 읽지 않는지는 확인하지 못했습니다. 브라우저·스크린 리더에 따라 다를 수 있습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '링크와 구분자(textDim)는 bg 위에서 4.5:1 이상이고 현재 페이지(text)도 bg 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 글자 기준 4.5:1을 넘는 쌍이라 윤곽선 기준 3:1도 넘습니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Breadcrumb은 경계선을 그리지 않아 border 토큰 대비 문제가 없습니다.',
        level: 'manual',
      },
    ],
  },
};
