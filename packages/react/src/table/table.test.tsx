import { render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Table } from '../index';
import * as styles from './table.css';

const renderTable = () =>
  render(
    <Table.Root>
      <Table.Caption>사용자</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>이름</Table.Head>
          <Table.Head>역할</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Head scope="row">희</Table.Head>
          <Table.Cell>개발자</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>,
  );

describe('Table', () => {
  it('캡션을 표 이름으로 쓴다', () => {
    renderTable();

    expect(screen.getByRole('table', { name: '사용자' })).toBeInTheDocument();
  });

  it('시맨틱 표 구조를 만든다', () => {
    renderTable();

    expect(screen.getAllByRole('rowgroup')).toHaveLength(2);
    expect(screen.getAllByRole('row')).toHaveLength(2);
    expect(screen.getByRole('cell', { name: '개발자' })).toBeInTheDocument();
  });

  it('Head는 기본적으로 열 머리글이고 scope로 행 머리글이 된다', () => {
    renderTable();

    expect(screen.getByRole('columnheader', { name: '이름' })).toHaveAttribute(
      'scope',
      'col',
    );
    expect(screen.getByRole('rowheader', { name: '희' })).toHaveAttribute(
      'scope',
      'row',
    );
  });

  it('표를 가로 스크롤 영역으로 감싼다', () => {
    renderTable();

    expect(screen.getByRole('table').parentElement).toHaveClass(styles.wrapper);
  });

  it('className은 표에, wrapperClassName은 감싸는 요소에 붙는다', () => {
    render(
      <Table.Root className="table" wrapperClassName="wrap">
        <Table.Body>
          <Table.Row className="row">
            <Table.Cell className="cell">값</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    const table = screen.getByRole('table');
    expect(table).toHaveClass(styles.root, 'table');
    expect(table.parentElement).toHaveClass('wrap');
    expect(within(table).getByRole('row')).toHaveClass(styles.row, 'row');
    expect(within(table).getByRole('cell')).toHaveClass(styles.cell, 'cell');
  });

  it('ref로 table 요소를 받는다', () => {
    const ref = React.createRef<HTMLTableElement>();
    render(
      <Table.Root ref={ref}>
        <Table.Body>
          <Table.Row>
            <Table.Cell>값</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    expect(ref.current).toBe(screen.getByRole('table'));
  });
});
