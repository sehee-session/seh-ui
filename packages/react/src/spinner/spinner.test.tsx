import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Button, Spinner } from '../index';
import * as styles from './spinner.css';

describe('Spinner', () => {
  it('status 영역에 숨김 글자로 상태를 알린다', () => {
    render(<Spinner />);

    expect(screen.getByRole('status')).toHaveTextContent('불러오는 중');
  });

  it('label로 안내 글자를 바꾼다', () => {
    render(<Spinner label="저장하는 중" />);

    expect(screen.getByRole('status')).toHaveTextContent('저장하는 중');
  });

  it('그림은 스크린리더에서 숨긴다', () => {
    render(<Spinner />);

    expect(screen.getByRole('status').querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('버튼 안에서 aria-hidden이면 버튼 이름에 섞이지 않는다', () => {
    render(
      <Button>
        <Spinner aria-hidden />
        저장
      </Button>,
    );

    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument();
  });

  it('기본 크기는 md이고 className을 함께 붙인다', () => {
    render(<Spinner className="extra" />);

    expect(screen.getByRole('status')).toHaveClass(
      styles.spinnerSizes.md,
      'extra',
    );
  });

  it('size에 맞는 클래스를 붙인다', () => {
    render(<Spinner size="lg" />);

    expect(screen.getByRole('status')).toHaveClass(styles.spinnerSizes.lg);
    expect(screen.getByRole('status')).not.toHaveAttribute('size');
  });

  it('ref로 span 요소를 받는다', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('status'));
  });
});
