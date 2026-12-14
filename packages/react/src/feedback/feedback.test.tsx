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

  it('className과 div 속성을 넘긴다', () => {
    render(<Feedback title="없어요" className="extra" role="status" />);

    expect(screen.getByRole('status')).toHaveClass(container, 'extra');
  });
});
