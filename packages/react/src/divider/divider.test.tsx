import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Divider } from '../index';
import * as styles from './divider.css';

describe('Divider', () => {
  it('기본은 네이티브 hr로 렌더링되는 가로 separator다', () => {
    render(<Divider />);

    const divider = screen.getByRole('separator');
    expect(divider.tagName).toBe('HR');
    expect(divider).toHaveClass(styles.dividerOrientations.horizontal);
  });

  it('세로 방향이면 aria-orientation과 클래스가 바뀐다', () => {
    render(<Divider orientation="vertical" />);

    const divider = screen.getByRole('separator');
    expect(divider.tagName).toBe('DIV');
    expect(divider).toHaveAttribute('aria-orientation', 'vertical');
    expect(divider).toHaveClass(styles.dividerOrientations.vertical);
  });

  it('decorative면 separator로 읽히지 않는다', () => {
    render(<Divider decorative data-testid="line" />);

    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(screen.getByTestId('line')).toHaveAttribute('role', 'none');
    expect(screen.getByTestId('line')).not.toHaveAttribute('aria-orientation');
  });

  it('세로 decorative도 separator로 읽히지 않는다', () => {
    render(<Divider orientation="vertical" decorative data-testid="line" />);

    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(screen.getByTestId('line')).toHaveAttribute('role', 'none');
  });

  it('className을 함께 붙이고 ref를 받는다', () => {
    const ref = React.createRef<HTMLHRElement>();
    render(<Divider ref={ref} className="extra" />);

    expect(ref.current).toBe(screen.getByRole('separator'));
    expect(ref.current).toHaveClass('extra');
  });
});
