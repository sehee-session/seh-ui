import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './checkbox';
import { box, root } from './checkbox.css';

describe('Checkbox', () => {
  it('children을 라벨로 쓰고 라벨을 누르면 선택이 바뀐다', async () => {
    render(<Checkbox>동의</Checkbox>);

    const checkbox = screen.getByRole('checkbox', { name: '동의' });
    await userEvent.click(screen.getByText('동의'));
    expect(checkbox).toBeChecked();

    await userEvent.click(screen.getByText('동의'));
    expect(checkbox).not.toBeChecked();
  });

  it('className은 바깥 라벨에, 나머지 속성은 input에 전달한다', () => {
    render(
      <Checkbox aria-label="동의" className="extra" name="agree" value="yes" />,
    );

    const checkbox = screen.getByRole('checkbox', { name: '동의' });
    expect(checkbox).toHaveClass(box);
    expect(checkbox).not.toHaveClass('extra');
    expect(checkbox.parentElement).toHaveClass(root, 'extra');
    expect(checkbox).toHaveAttribute('name', 'agree');
    expect(checkbox).toHaveAttribute('value', 'yes');
  });

  it('indeterminate를 DOM에 반영하고 값이 바뀌면 따라간다', () => {
    const { rerender } = render(<Checkbox aria-label="전체" indeterminate />);

    const checkbox = screen.getByRole('checkbox', { name: '전체' });
    expect(checkbox).toBePartiallyChecked();
    expect(checkbox).not.toHaveAttribute('indeterminate');

    rerender(<Checkbox aria-label="전체" />);
    expect(checkbox).not.toBePartiallyChecked();
  });

  it('눌러도 indeterminate prop이 참이면 일부 선택 상태를 유지한다', async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="전체" indeterminate onChange={onChange} />);

    const checkbox = screen.getByRole('checkbox', { name: '전체' });
    await userEvent.click(checkbox);

    expect(onChange).toHaveBeenCalledOnce();
    expect(checkbox).toBePartiallyChecked();
  });

  it('Space 키로 선택한다', async () => {
    render(<Checkbox aria-label="동의" />);

    await userEvent.tab();
    await userEvent.keyboard(' ');

    expect(screen.getByRole('checkbox', { name: '동의' })).toBeChecked();
  });

  it('disabled면 바뀌지 않는다', async () => {
    const onChange = vi.fn();
    render(
      <Checkbox disabled onChange={onChange}>
        동의
      </Checkbox>,
    );

    await userEvent.click(screen.getByText('동의'));

    expect(screen.getByRole('checkbox', { name: '동의' })).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('ref로 input 요소를 받는다', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Checkbox ref={ref} aria-label="동의" />);

    expect(ref.current).toBe(screen.getByRole('checkbox', { name: '동의' }));
  });
});
