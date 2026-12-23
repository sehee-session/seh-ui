import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fieldVariants } from '../styles/field.css';
import { Input } from './input';
import { inputSizes } from './input.css';

describe('Input', () => {
  it('기본은 border·md이고 className을 함께 붙인다', () => {
    render(<Input aria-label="제목" className="extra" />);

    expect(screen.getByRole('textbox', { name: '제목' })).toHaveClass(
      fieldVariants.border,
      inputSizes.md,
      'extra',
    );
  });

  it('variant와 size에 맞는 클래스를 붙이고 속성으로 넘기지 않는다', () => {
    render(<Input aria-label="제목" variant="underline" size="lg" />);

    const input = screen.getByRole('textbox', { name: '제목' });
    expect(input).toHaveClass(fieldVariants.underline, inputSizes.lg);
    expect(input).not.toHaveClass(fieldVariants.border);
    expect(input).not.toHaveAttribute('variant');
    expect(input).not.toHaveAttribute('size');
  });

  it('input 속성과 이벤트를 그대로 전달한다', async () => {
    const onChange = vi.fn();
    render(
      <Input
        type="email"
        aria-label="이메일"
        aria-invalid
        placeholder="me@example.com"
        onChange={onChange}
      />,
    );

    const input = screen.getByRole('textbox', { name: '이메일' });
    await userEvent.type(input, 'a');

    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('placeholder', 'me@example.com');
    expect(input).toBeInvalid();
    expect(input).toHaveValue('a');
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('disabled면 입력되지 않는다', async () => {
    render(<Input aria-label="제목" disabled />);

    const input = screen.getByRole('textbox', { name: '제목' });
    await userEvent.type(input, 'a');

    expect(input).toHaveValue('');
  });

  it('ref로 input 요소를 받는다', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="제목" />);

    expect(ref.current).toBe(screen.getByRole('textbox', { name: '제목' }));
  });
});
