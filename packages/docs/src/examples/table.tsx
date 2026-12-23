import { Table } from '@seh-ui/react';
import type * as React from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type RootProps = React.ComponentProps<typeof Table.Root>;
type HeadProps = React.ComponentProps<typeof Table.Head>;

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
  description: '컴포넌트 클래스 뒤에 합쳐져요.',
} as const;

export const meta: PageMeta = {
  propTables: [
    {
      title: 'Table.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'wrapperClassName',
          type: 'string',
          description: 'table을 감싸는 div에 붙는 클래스예요.',
        },
        {
          name: 'className',
          type: 'string',
          description:
            'table에 붙는 클래스예요. 컴포넌트 클래스 뒤에 합쳐져요.',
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
            '이 머리글이 열, 행 중 무엇의 이름인지 알려요. th의 scope 속성이에요.',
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
            'Caption, Header, Row, Cell은 컴포넌트 클래스 뒤에 합쳐져요. Body는 스타일이 없어 받은 props를 그대로 tbody에 넘겨요. 나머지 props도 각 요소(caption, thead, tr, td, tbody)에 그대로 넘어가요.',
        },
      ],
    },
  ],
  a11y: {
    keyboard: [
      {
        text: 'Table은 포커스를 받는 요소를 만들지 않고 키보드 동작도 없어요. 안에 넣는 링크·버튼이 DOM 순서대로 Tab 순서에 들어가요.',
        level: 'none',
      },
      {
        text: '가로 스크롤을 맡는 감싸는 div에는 tabIndex가 없어요(table.tsx). 스크롤 영역 안에 포커스를 받는 요소가 하나도 없으면 키보드만으로는 가려진 열에 닿기 어려울 수 있어요. 실제로 이 상황을 브라우저에서 재현해 본 적은 없어요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'table, caption, thead, tbody, th, td 요소를 그대로 써요. table.test.tsx가 Caption이 표의 이름이 되는 것, table/rowgroup/row/columnheader/rowheader/cell 구조, Head의 기본 scope가 col이고 scope="row"를 주면 rowheader가 되는 것을 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 table-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '브라우저(다크 테마)에서 미리보기의 표가 캡션, 헤더 배경, 행 구분선과 함께 그려지는 것을 확인했어요. 그 너비(약 600px)에서는 가로 스크롤이 생기지 않았고(scrollWidth와 clientWidth가 같음) 감싸는 div에 tabindex는 없었어요.',
        level: 'manual',
      },
      {
        text: 'aria-sort, 정렬, 선택 상태는 Table이 다루지 않아요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '본문(text)과 Caption(textDim)은 bg 위에서, 헤더 배경(surface) 위의 text는 4.5:1 이상이에요(color.test.ts). tokens의 contrast로 계산한 text/surface는 라이트 14.85:1, 다크 11.21:1이에요.',
        level: 'auto',
      },
      {
        text: '행 구분선(border)과 bg의 대비는 라이트 1.23:1, 다크 1.24:1로 3:1에 못 미쳐요(tokens의 contrast로 계산, color.test.ts에는 이 쌍을 통과 기준으로 검사하지 않아요). 구분선 없이도 행이 구분되는지, 정보 전달에 필요한 경계인지는 판단이 필요해 단정하지 않아요.',
        level: 'manual',
      },
    ],
  },
};
