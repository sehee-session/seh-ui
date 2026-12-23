import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Footer } from '../index';
import * as styles from './footer.css';

describe('Footer', () => {
  it('Root는 contentinfo 랜드마크이고 className과 속성, ref를 받는다', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Footer.Root ref={ref} className="extra" id="site-footer">
        내용
      </Footer.Root>,
    );

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass(styles.root, 'extra');
    expect(footer).toHaveAttribute('id', 'site-footer');
    expect(footer).toHaveTextContent('내용');
    expect(ref.current).toBe(footer);
  });

  it('Brand와 Bottom은 클래스를 붙이고 속성을 넘긴다', () => {
    render(
      <>
        <Footer.Brand data-testid="brand" className="extra">
          소개
        </Footer.Brand>
        <Footer.Bottom data-testid="bottom" className="extra">
          저작권
        </Footer.Bottom>
      </>,
    );

    expect(screen.getByTestId('brand')).toHaveClass(styles.brand, 'extra');
    expect(screen.getByTestId('bottom')).toHaveClass(styles.bottom, 'extra');
  });

  it('Links는 title을 내비게이션 이름으로 쓰고 HTML title로 넘기지 않는다', () => {
    render(
      <Footer.Links title="프로젝트" className="extra">
        <Footer.Link href="/a">A</Footer.Link>
      </Footer.Links>,
    );

    const nav = screen.getByRole('navigation', { name: '프로젝트' });
    expect(nav).toHaveClass(styles.links, 'extra');
    expect(nav).not.toHaveAttribute('title');
    expect(screen.getByText('프로젝트')).toHaveClass(styles.linksTitle);
  });

  it('Links는 title이 없으면 제목을 그리지 않고 aria-label을 쓸 수 있다', () => {
    render(<Footer.Links aria-label="바로가기" />);

    const nav = screen.getByRole('navigation', { name: '바로가기' });
    expect(nav).toBeEmptyDOMElement();
    expect(nav).not.toHaveAttribute('aria-labelledby');
  });

  it('Link는 일반 a 태그이고 링크 속성을 넘긴다', () => {
    render(
      <Footer.Link
        href="https://example.com"
        target="_blank"
        rel="noreferrer"
        className="extra"
      >
        GitHub
      </Footer.Link>,
    );

    const link = screen.getByRole('link', { name: 'GitHub' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
    expect(link).toHaveClass(styles.link, 'extra');
  });
});
