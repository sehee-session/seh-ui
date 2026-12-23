import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Textarea } from './textarea';
import { textareaSizes, textareaVariants } from './textarea.css';

describe('Textarea', () => {
  it('기본은 border·md이고 className을 함께 붙인다', () => {
    render(<Textarea aria-label="본문" className="extra" />);

    expect(screen.getByRole('textbox', { name: '본문' })).toHaveClass(
      textareaVariants.border,
      textareaSizes.md,
      'extra',
    );
  });

  it('variant와 size에 맞는 클래스를 붙이고 속성으로 넘기지 않는다', () => {
    render(<Textarea aria-label="본문" variant="underline" size="lg" />);

    const textarea = screen.getByRole('textbox', { name: '본문' });
    expect(textarea).toHaveClass(textareaVariants.underline, textareaSizes.lg);
    expect(textarea).not.toHaveAttribute('variant');
    expect(textarea).not.toHaveAttribute('size');
  });

  it('textarea 속성과 이벤트를 그대로 전달하고 줄바꿈을 입력받는다', async () => {
    const onChange = vi.fn();
    render(
      <Textarea
        aria-label="본문"
        aria-invalid
        rows={5}
        placeholder="이야기"
        onChange={onChange}
      />,
    );

    const textarea = screen.getByRole('textbox', { name: '본문' });
    await userEvent.type(textarea, 'a{Enter}b');

    expect(textarea).toHaveAttribute('rows', '5');
    expect(textarea).toHaveAttribute('placeholder', '이야기');
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveValue('a\nb');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('disabled면 입력되지 않는다', async () => {
    render(<Textarea aria-label="본문" disabled />);

    const textarea = screen.getByRole('textbox', { name: '본문' });
    await userEvent.type(textarea, 'a');

    expect(textarea).toHaveValue('');
  });

  it('ref로 textarea 요소를 받는다', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="본문" />);

    expect(ref.current).toBe(screen.getByRole('textbox', { name: '본문' }));
  });
});
