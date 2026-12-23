import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Breadcrumb } from '../index';
import * as styles from './breadcrumb.css';

const renderBreadcrumb = () =>
  render(
    <Breadcrumb.Root>
      <Breadcrumb.Item>
        <Breadcrumb.Link href="/">홈</Breadcrumb.Link>
      </Breadcrumb.Item>
      <Breadcrumb.Item>
        <Breadcrumb.Link href="/docs">문서</Breadcrumb.Link>
      </Breadcrumb.Item>
      <Breadcrumb.Item>
        <Breadcrumb.Page>상세</Breadcrumb.Page>
      </Breadcrumb.Item>
    </Breadcrumb.Root>,
  );

describe('Breadcrumb', () => {
  it('기본 이름이 있는 내비게이션 영역이다', () => {
    renderBreadcrumb();

    expect(
      screen.getByRole('navigation', { name: '현재 위치' }),
    ).toBeInTheDocument();
  });

  it('aria-label을 바꿀 수 있다', () => {
    render(
      <Breadcrumb.Root aria-label="경로">
        <Breadcrumb.Item>
          <Breadcrumb.Page>홈</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.Root>,
    );

    expect(
      screen.getByRole('navigation', { name: '경로' }),
    ).toBeInTheDocument();
  });

  it('순서 있는 목록으로 경로를 만든다', () => {
    renderBreadcrumb();

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('Link는 a 요소로 href를 그대로 쓴다', () => {
    renderBreadcrumb();

    expect(screen.getByRole('link', { name: '문서' })).toHaveAttribute(
      'href',
      '/docs',
    );
  });

  it('Page는 링크가 아니고 aria-current가 page다', () => {
    renderBreadcrumb();

    expect(screen.getByText('상세')).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('link', { name: '상세' })).toBeNull();
  });

  it('className을 함께 붙인다', () => {
    render(
      <Breadcrumb.Root className="nav" listClassName="list">
        <Breadcrumb.Item className="item">
          <Breadcrumb.Link href="/" className="link">
            홈
          </Breadcrumb.Link>
        </Breadcrumb.Item>
      </Breadcrumb.Root>,
    );

    expect(screen.getByRole('navigation')).toHaveClass('nav');
    expect(screen.getByRole('list')).toHaveClass(styles.list, 'list');
    expect(screen.getByRole('listitem')).toHaveClass(styles.item, 'item');
    expect(screen.getByRole('link')).toHaveClass(styles.link, 'link');
  });

  it('ref로 nav 요소를 받는다', () => {
    const ref = React.createRef<HTMLElement>();
    render(<Breadcrumb.Root ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('navigation'));
  });
});
