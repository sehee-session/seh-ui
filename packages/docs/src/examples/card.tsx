import {
  Card,
  type CardDirection,
  type TypographyVariant,
  vars,
} from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = ComponentProps<typeof Card.Root>;
type ThumbnailProps = ComponentProps<typeof Card.Thumbnail>;
type TitleProps = ComponentProps<typeof Card.Title>;

const directions = {
  vertical: true,
  horizontal: true,
} satisfies Record<CardDirection, true>;

const tags = {
  h1: true,
  h2: true,
  h3: true,
  h4: true,
  h5: true,
  h6: true,
  p: true,
} satisfies Record<TypographyVariant, true>;

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.lg,
  maxWidth: '32rem',
};

const thumbnail = (label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#9db8b1"/><text x="160" y="96" font-size="20" text-anchor="middle" fill="#fff">${label}</text></svg>`,
  )}`;

const date: CSSProperties = { marginLeft: 'auto' };

const CardExample = () => (
  <div style={column}>
    <Card.Root>
      <Card.Thumbnail src={thumbnail('vertical')} />
      <Card.Content>
        <Card.Title>세로 카드</Card.Title>
        <Card.Description>
          썸네일, 제목, 설명을 세로로 쌓습니다. 설명은 두 줄까지만 보여주고
          넘치면 줄여서 보여줍니다. 이 문장은 일부러 길게 써서 줄임이 동작하는지
          확인합니다.
        </Card.Description>
      </Card.Content>
      <Card.Footer>
        <span>희희</span>
        <time style={date}>2026.12.16</time>
      </Card.Footer>
    </Card.Root>

    <Card.Root direction="horizontal">
      <Card.Thumbnail src={thumbnail('horizontal')} />
      <Card.Content>
        <Card.Title>가로 카드</Card.Title>
        <Card.Description>글 3개</Card.Description>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Content>
        <Card.Title>썸네일 없는 카드</Card.Title>
        <Card.Description>필요한 부분만 골라 조합합니다.</Card.Description>
      </Card.Content>
    </Card.Root>
  </div>
);

export default CardExample;

export const meta: PageMeta = {
  usage: [
    '<Card.Root> 안에 <Card.Thumbnail>, <Card.Content>(안에 <Card.Title>과 <Card.Description>), <Card.Footer> 또는 <Card.Actions>를 필요한 것만 골라 둡니다. 위 미리보기의 세 번째 카드처럼 썸네일 없이 Content만 써도 됩니다.',
    'direction="vertical"(기본)은 위에서 아래로 쌓고, "horizontal"은 왼쪽에 10rem(600px 이하 화면에서는 7rem) 썸네일, 오른쪽에 내용을 둡니다. Footer와 Actions는 가로 카드에서도 전체 너비 한 줄을 차지합니다(grid-column: 1 / -1).',
    'Title은 한 줄, Description은 두 줄까지 보이고 넘치면 말줄임(...)입니다. 잘린 글도 DOM에는 전체가 남습니다.',
    'Card는 링크나 버튼이 아닙니다. 카드 전체를 누르게 하려면 사용하는 쪽에서 Title을 링크로 감싸거나 Actions에 버튼을 둡니다. Card는 테두리·배경·그림자도 그리지 않아 필요하면 className으로 더합니다.',
    'Title의 as 기본값은 h2입니다. 카드가 어떤 헤딩 아래에 놓이는지에 맞춰 h3 등으로 바꿔야 문서의 헤딩 순서가 맞습니다.',
  ],
  propTables: [
    {
      title: 'Card.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'direction',
          type: unionType(Object.keys(directions)),
          defaultValue: "'vertical'",
          description: '썸네일과 내용을 쌓는 방향입니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Card.Thumbnail',
      rows: defineProps<ThumbnailProps>()([
        {
          name: 'src',
          type: 'string | null',
          description:
            '이미지 주소입니다. 없거나 null이면 fallbackSrc를 씁니다.',
        },
        {
          name: 'fallbackSrc',
          type: 'string',
          description:
            'src가 없거나 이미지가 깨졌을 때 대신 보이는 이미지입니다. 없으면 깨져도 바꾸지 않습니다.',
        },
        {
          name: 'alt',
          type: 'string',
          defaultValue: "''",
          description:
            '대체 텍스트입니다. 기본값이 빈 문자열이라 스크린 리더가 건너뜁니다.',
        },
        {
          name: 'onError',
          type: '(event: SyntheticEvent<HTMLImageElement>) => void',
          description: '이미지가 깨질 때 fallbackSrc로 바꾸기 전에 불립니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Card.Title',
      rows: defineProps<TitleProps>()([
        {
          name: 'as',
          type: unionType(Object.keys(tags)),
          defaultValue: "'h2'",
          description:
            '그릴 요소입니다. 글꼴은 항상 h5 스타일이고 as는 요소만 바꿉니다. variant는 받지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Card.Content · Card.Description · Card.Footer · Card.Actions',
      rows: [
        {
          name: 'className',
          type: 'string',
          description:
            '컴포넌트 클래스 뒤에 합쳐집니다. Description은 p, 나머지는 div입니다. Description은 as와 variant를 받지 않습니다.',
        },
      ],
    },
  ],
  decisions: [
    'Root, Content, Footer, Actions는 의미 없는 div입니다. Card 전체에 article 같은 role을 주지 않습니다(card.tsx). 목록으로 쓸 때 ul/li로 감싸는 것은 사용하는 쪽에서 합니다.',
    'Title의 기본 요소는 h2입니다. 카드 제목이 헤딩이라 헤딩 탐색으로 카드를 건너뛸 수 있지만, 놓이는 위치에 맞게 as를 바꿔야 합니다. 기본값을 h2로 둔 이유는 코드에 없어 추론입니다.',
    'Thumbnail의 alt 기본값은 빈 문자열입니다. 기본적으로 썸네일을 장식으로 다루고 이미지가 정보를 담을 때만 alt를 주게 하는 선택으로 보입니다(이유는 코드에 없어 추론). 제목과 같은 뜻의 이미지는 빈 alt가 맞고, 이미지 자체가 정보인 경우 alt를 빠뜨려도 타입이 막지 않습니다.',
    'fallbackSrc로 바꾸는 일은 onError에서 event.currentTarget.src를 직접 바꿔 처리합니다. fallbackSrc도 깨질 때 같은 주소를 다시 지정하는 일이 반복되는지는 확인하지 못했습니다.',
    '썸네일은 16 / 9 비율로 object-fit: cover입니다. 원본 비율이 달라도 잘려서 맞춰집니다.',
    '말줄임은 -webkit-line-clamp(Title 1줄, Description 2줄)입니다. 색은 Title이 text, Description과 Footer가 textDim입니다.',
    'Footer의 안쪽 여백은 위가 0이라 Content 바로 아래에 붙습니다. Actions는 Footer 스타일에 오른쪽 정렬과 줄바꿈을 더한 것입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Card 자체는 포커스를 받지 않고 키보드 동작이 없습니다. 안에 둔 링크와 버튼이 DOM 순서대로 Tab 순서에 들어갑니다. Card 안에는 포커스 표시를 그리는 코드가 없고 안에 넣는 링크·버튼의 표시를 따릅니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'Title은 기본 h2이고 as로 바꿀 수 있습니다. card.test.tsx가 기본 요소와 as 변경을 검사하고 card-page.test.tsx가 미리보기의 제목이 헤딩으로 잡히는 것을 검사합니다.',
        level: 'auto',
      },
      {
        text: 'Thumbnail은 alt 기본값이 빈 문자열이라 스크린 리더가 건너뜁니다. card.test.tsx가 검사합니다. 의미 있는 이미지에 alt를 주는 일은 사용하는 쪽의 책임입니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 card-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '말줄임으로 잘린 글의 전체는 DOM에 남아 있어 스크린 리더는 전체를 읽습니다.',
        level: 'none',
      },
      {
        text: '카드 전체가 하나의 링크처럼 동작하게 만든 경우의 읽기 순서와 이름은 Card가 다루지 않습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'Title(text)과 Description·Footer(textDim)는 bg 위에서 4.5:1 이상입니다(color.test.ts). 카드를 surface 같은 다른 배경 위에 놓는 경우도 text·textDim이 surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'Card는 테두리나 구분선을 그리지 않아 border 토큰 대비 문제가 없습니다. 카드 영역이 배경과 구분되지 않는 것은 시각 디자인의 선택이며 접근성 기준의 대상은 아닙니다.',
        level: 'manual',
      },
    ],
  },
};
