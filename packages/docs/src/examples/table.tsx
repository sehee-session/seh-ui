import { Table } from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = ComponentProps<typeof Table.Root>;
type HeadProps = ComponentProps<typeof Table.Head>;

const rows = [
  { name: 'Button', status: '완료' },
  { name: 'Dialog', status: '리뷰 중' },
  { name: 'Table', status: '작업 중' },
];

const TableExample = () => (
  <Table.Root>
    <Table.Caption>컴포넌트 진행 상황</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.Head>이름</Table.Head>
        <Table.Head>상태</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {rows.map(({ name, status }) => (
        <Table.Row key={name}>
          <Table.Head scope="row">{name}</Table.Head>
          <Table.Cell>{status}</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table.Root>
);

export default TableExample;

const classNameRow = {
  name: 'className',
  type: 'string',
  description: '컴포넌트 클래스 뒤에 합쳐집니다.',
} as const;

export const meta: PageMeta = {
  usage: [
    '<Table.Root> 안에 <Table.Caption>, <Table.Header>(안에 <Table.Row>와 <Table.Head>), <Table.Body>(안에 <Table.Row>와 <Table.Cell>)를 둡니다. 각 조각이 table, caption, thead, tbody, tr, th, td 하나씩에 대응합니다.',
    '첫 열이 행의 이름이면 그 칸을 <Table.Head scope="row">로 씁니다. 위 미리보기의 "Button" 칸이 그 예입니다. Head의 기본 scope는 "col"입니다.',
    'Root는 table을 <div>로 한 번 감쌉니다. 감싼 div가 가로 스크롤을 맡고 table은 너비 100%입니다. className은 table에, wrapperClassName은 감싸는 div에 붙습니다.',
    '정렬, 선택, 페이지 나누기, 고정 열 같은 기능은 없습니다. 정렬 상태를 알리는 aria-sort도 Table이 만들지 않으므로 필요하면 Head에 직접 넘깁니다.',
  ],
  propTables: [
    {
      title: 'Table.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'wrapperClassName',
          type: 'string',
          description: 'table을 감싸는 div에 붙는 클래스입니다.',
        },
        {
          name: 'className',
          type: 'string',
          description:
            'table에 붙는 클래스입니다. 컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Table.Head',
      rows: defineProps<HeadProps>()([
        {
          name: 'scope',
          type: unionType(['col', 'row', 'colgroup', 'rowgroup']),
          defaultValue: "'col'",
          description:
            '이 머리글이 열, 행 중 무엇의 이름인지 알립니다. th의 scope 속성입니다.',
        },
        classNameRow,
      ]),
    },
    {
      title:
        'Table.Caption · Table.Header · Table.Row · Table.Cell · Table.Body',
      rows: [
        {
          name: 'className',
          type: 'string',
          description:
            'Caption, Header, Row, Cell은 컴포넌트 클래스 뒤에 합쳐집니다. Body는 스타일이 없어 받은 props를 그대로 tbody에 넘깁니다. 나머지 props도 각 요소(caption, thead, tr, td, tbody)에 그대로 넘어갑니다.',
        },
      ],
    },
  ],
  decisions: [
    'Head는 scope를 "col"로 기본값을 주고 그 뒤에 받은 props를 펼칩니다(table.tsx). 열 머리글이 가장 흔해서 기본값으로 둔 것으로 보이며 이유는 코드에 없어 추론입니다.',
    '표를 div로 감싸 overflow-x: auto를 둡니다(table.css.ts). 좁은 화면에서 표가 페이지를 넘치는 대신 표만 가로로 스크롤됩니다. 감싼 div에는 tabIndex나 role이 없습니다.',
    '구분선은 행(Row)마다 아래쪽 1px solid border입니다. 헤더(thead)에는 surface 배경이 깔립니다. 열 사이 세로선과 얼룩말 줄무늬는 없습니다.',
    'Head는 white-space: nowrap이라 머리글이 줄바꿈되지 않고, 칸 안쪽 여백은 위아래 sm, 좌우 md입니다. 글자 정렬은 start(글 방향 시작)입니다.',
    'Caption은 textDim 색, sm 글자 크기이며 표 위에 놓입니다(캡션의 위치는 브라우저 기본값입니다).',
    'Caption이 필수는 아닙니다. 없어도 타입이 막지 않으므로 표의 이름을 주는 일은 사용하는 쪽의 책임입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Table은 포커스를 받는 요소를 만들지 않고 키보드 동작도 없습니다. 안에 넣는 링크·버튼이 DOM 순서대로 Tab 순서에 들어갑니다.',
        level: 'none',
      },
      {
        text: '가로 스크롤을 맡는 감싸는 div에는 tabIndex가 없습니다(table.tsx). 스크롤 영역 안에 포커스를 받는 요소가 하나도 없으면 키보드만으로는 가려진 열에 닿기 어려울 수 있습니다. 실제로 이 상황을 브라우저에서 재현해 본 적은 없습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'table, caption, thead, tbody, th, td 요소를 그대로 씁니다. table.test.tsx가 Caption이 표의 이름이 되는 것, table/rowgroup/row/columnheader/rowheader/cell 구조, Head의 기본 scope가 col이고 scope="row"를 주면 rowheader가 되는 것을 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 table-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '브라우저(다크 테마)에서 미리보기의 표가 캡션, 헤더 배경, 행 구분선과 함께 그려지는 것을 확인했습니다. 그 너비(약 600px)에서는 가로 스크롤이 생기지 않았고(scrollWidth와 clientWidth가 같음) 감싸는 div에 tabindex는 없었습니다.',
        level: 'manual',
      },
      {
        text: 'aria-sort, 정렬, 선택 상태는 Table이 다루지 않습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '본문(text)과 Caption(textDim)은 bg 위에서, 헤더 배경(surface) 위의 text는 4.5:1 이상입니다(color.test.ts). tokens의 contrast로 계산한 text/surface는 라이트 14.85:1, 다크 11.21:1입니다.',
        level: 'auto',
      },
      {
        text: '행 구분선(border)과 bg의 대비는 라이트 1.23:1, 다크 1.24:1로 3:1에 못 미칩니다(tokens의 contrast로 계산, color.test.ts에는 이 쌍을 통과 기준으로 검사하지 않습니다). 구분선 없이도 행이 구분되는지, 정보 전달에 필요한 경계인지는 판단이 필요해 단정하지 않습니다.',
        level: 'manual',
      },
    ],
  },
};
