import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Feedback } from './feedback';
import { container } from './feedback.css';

describe('Feedback', () => {
  it('title만 있으면 빈 영역 없이 title만 보여준다', () => {
    render(<Feedback data-testid="root" title="없어요" />);

    const root = screen.getByTestId('root');
    expect(root).toHaveTextContent('없어요');
    expect(root.children).toHaveLength(1);
  });

  it('thumbnail, description, action을 함께 보여준다', () => {
    render(
      <Feedback
        thumbnail={<span>thumb</span>}
        title="에러"
        description="다시 시도해 주세요"
        action={<button type="button">retry</button>}
      />,
    );

    expect(screen.getByText('thumb')).toBeInTheDocument();
    expect(screen.getByText('다시 시도해 주세요')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'retry' })).toBeInTheDocument();
  });

  it('숫자 0도 thumbnail, description, action으로 보여준다', () => {
    render(
      <Feedback
        data-testid="root"
        thumbnail={0}
        title="없어요"
        description={0}
        action={0}
      />,
    );

    const root = screen.getByTestId('root');
    expect(root.children).toHaveLength(3);
    expect(root.children[0]).toHaveTextContent('0');
    expect(root.children[2]).toHaveTextContent('0');
    expect(root.children[1].children).toHaveLength(2);
    expect(root.children[1].children[1]).toHaveTextContent('0');
  });

  it('null, false, 빈 문자열은 빈 영역 없이 생략한다', () => {
    render(
      <Feedback
        data-testid="root"
        thumbnail={null}
        title="없어요"
        description=""
        action={false}
      />,
    );

    const root = screen.getByTestId('root');
    expect(root.children).toHaveLength(1);
    expect(root.children[0].children).toHaveLength(1);
  });

  it('title과 description에 블록 요소를 넣어도 p 안에 중첩되지 않는다', () => {
    render(<Feedback title={<h2>제목</h2>} description={<div>설명</div>} />);

    expect(
      screen.getByRole('heading', { name: '제목' }).closest('p'),
    ).toBeNull();
    expect(screen.getByText('설명').closest('p')).toBeNull();
  });

  it('className과 div 속성을 넘긴다', () => {
    render(<Feedback title="없어요" className="extra" role="status" />);

    expect(screen.getByRole('status')).toHaveClass(container, 'extra');
  });
});
