import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './switch';
import * as styles from './switch.css';

describe('Switch', () => {
  it('role=switch인 checkbox를 그리고 className을 바깥 래퍼에 붙인다', () => {
    render(<Switch aria-label="알림" className="extra" />);

    const input = screen.getByRole('switch', { name: '알림' });
    expect(input).toHaveAttribute('type', 'checkbox');
    expect(input).toHaveClass(styles.input);
    expect(input.parentElement).toHaveClass(styles.root, 'extra');
    expect(input).not.toBeChecked();
  });

  it('썸을 input의 가상 요소가 아닌 별도 요소로 그린다', () => {
    render(<Switch aria-label="알림" />);

    const input = screen.getByRole('switch');
    const track = input.nextElementSibling;
    expect(track).toHaveClass(styles.track);
    expect(track).toHaveAttribute('aria-hidden', 'true');
    expect(track?.firstElementChild).toHaveClass(styles.thumb);
    expect(input.children).toHaveLength(0);
  });

  it('상태를 aria-checked 없이 네이티브 checked로 알린다', async () => {
    render(<Switch aria-label="알림" />);
    const input = screen.getByRole('switch');

    await userEvent.click(input);

    expect(input).toBeChecked();
    expect(input).not.toHaveAttribute('aria-checked');
  });

  it('label을 누르면 켜지고 label이 이름이 된다', async () => {
    render(<Switch label="알림" />);

    await userEvent.click(screen.getByText('알림'));

    expect(screen.getByRole('switch', { name: '알림' })).toBeChecked();
  });

  it('label이 없으면 label 요소를 만들지 않는다', () => {
    const { container } = render(<Switch aria-label="알림" />);

    expect(container.querySelector('label')).toBeNull();
  });

  it('Space 키로 켜고 끈다', async () => {
    const onChange = vi.fn();
    render(<Switch label="알림" onChange={onChange} />);
    const input = screen.getByRole('switch');

    await userEvent.tab();
    expect(input).toHaveFocus();

    await userEvent.keyboard(' ');
    expect(input).toBeChecked();

    await userEvent.keyboard(' ');
    expect(input).not.toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('checked를 주면 부모가 바꿀 때까지 값이 그대로다', async () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Switch label="알림" checked={false} onChange={onChange} />,
    );
    const input = screen.getByRole('switch');

    await userEvent.click(input);
    expect(input).not.toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();

    rerender(<Switch label="알림" checked onChange={onChange} />);
    expect(input).toBeChecked();
  });

  it('disabled면 누를 수 없다', async () => {
    const onChange = vi.fn();
    render(<Switch label="알림" disabled onChange={onChange} />);
    const input = screen.getByRole('switch');

    await userEvent.click(screen.getByText('알림'));

    expect(input).toBeDisabled();
    expect(input).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('input 속성과 ref를 전달한다', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Switch ref={ref} label="알림" name="notify" value="yes" />);

    const input = screen.getByRole('switch');
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('name', 'notify');
    expect(input).toHaveAttribute('value', 'yes');
  });
});
