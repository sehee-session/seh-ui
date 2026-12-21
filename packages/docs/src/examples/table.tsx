import { Table } from '@seh-ui/react';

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
