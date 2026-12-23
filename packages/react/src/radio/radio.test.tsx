import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Radio } from '../index';
import { radio, radioLabel } from './radio.css';

describe('Radio', () => {
  it('라벨로 이름이 붙고 라벨을 누르면 선택된다', async () => {
    render(<Radio name="delivery" label="택배" />);

    await userEvent.click(screen.getByText('택배'));

    const input = screen.getByRole('radio', { name: '택배' });
    expect(input).toBeChecked();
    expect(input.closest('label')).toHaveClass(radioLabel);
  });

  it('label이 없으면 input만 그리고 className을 함께 붙인다', () => {
    const { container } = render(<Radio aria-label="택배" className="extra" />);

    const input = screen.getByRole('radio', { name: '택배' });
    expect(container.firstChild).toBe(input);
    expect(input).toHaveClass(radio, 'extra');
  });

  it('같은 name은 하나만 선택되고 화살표 키로 옮겨간다', async () => {
    render(
      <>
        <Radio name="delivery" label="택배" />
        <Radio name="delivery" label="퀵" />
        <Radio name="payment" label="카드" defaultChecked />
      </>,
    );

    const parcel = screen.getByRole('radio', { name: '택배' });
    const quick = screen.getByRole('radio', { name: '퀵' });
    await userEvent.click(parcel);
    await userEvent.keyboard('{ArrowDown}');

    expect(quick).toHaveFocus();
    expect(quick).toBeChecked();
    expect(parcel).not.toBeChecked();
    expect(screen.getByRole('radio', { name: '카드' })).toBeChecked();
  });

  it('input 속성과 이벤트를 그대로 전달한다', async () => {
    const onChange = vi.fn();
    render(
      <Radio
        name="delivery"
        value="parcel"
        label="택배"
        required
        onChange={onChange}
      />,
    );

    const input = screen.getByRole('radio', { name: '택배' });
    await userEvent.click(input);

    expect(input).toHaveAttribute('name', 'delivery');
    expect(input).toHaveAttribute('value', 'parcel');
    expect(input).toBeRequired();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('disabled면 라벨을 눌러도 선택되지 않는다', async () => {
    const onChange = vi.fn();
    render(<Radio label="택배" disabled onChange={onChange} />);

    await userEvent.click(screen.getByText('택배'));

    expect(screen.getByRole('radio', { name: '택배' })).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('label이 0이어도 라벨로 렌더링한다', () => {
    render(<Radio label={0} />);

    expect(screen.getByRole('radio', { name: '0' })).toBeInTheDocument();
  });

  it('ref로 input 요소를 받는다', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Radio ref={ref} label="택배" />);

    expect(ref.current).toBe(screen.getByRole('radio', { name: '택배' }));
  });
});
