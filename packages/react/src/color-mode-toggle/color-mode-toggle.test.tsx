import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import * as buttonStyles from '../button/button.css';
import { ColorModeToggle, type ColorMode } from './color-mode-toggle';

const toggle = () => screen.getByRole('button');

const iconHtml = (mode: ColorMode) => {
  const { unmount } = render(
    <ColorModeToggle mode={mode} onModeChange={vi.fn()} />,
  );
  const html = toggle().innerHTML;
  unmount();
  return html;
};

describe('ColorModeToggle', () => {
  it.each([
    ['light', 'dark', '다크 모드로 전환'],
    ['dark', 'system', '기기 설정 따르기로 전환'],
    ['system', 'light', '라이트 모드로 전환'],
  ] as const)(
    '%s에서 누르면 %s를 넘긴다',
    async (mode, next, accessibleName) => {
      const onModeChange = vi.fn();
      render(<ColorModeToggle mode={mode} onModeChange={onModeChange} />);

      await userEvent.click(
        screen.getByRole('button', { name: accessibleName }),
      );

      expect(onModeChange).toHaveBeenCalledExactlyOnceWith(next);
    },
  );

  it('스스로 상태를 바꾸지 않고 mode를 따른다', async () => {
    const onModeChange = vi.fn();
    const { rerender } = render(
      <ColorModeToggle mode="light" onModeChange={onModeChange} />,
    );
    const lightIcon = toggle().innerHTML;

    await userEvent.click(toggle());
    expect(toggle().innerHTML).toBe(lightIcon);
    expect(toggle()).toHaveAccessibleName('다크 모드로 전환');

    rerender(<ColorModeToggle mode="dark" onModeChange={onModeChange} />);
    expect(toggle().innerHTML).not.toBe(lightIcon);
    expect(toggle()).toHaveAccessibleName('기기 설정 따르기로 전환');
  });

  it('모드마다 다른 기본 아이콘을 보여 주고 보조 기기에는 읽히지 않는다', () => {
    const icons = (['light', 'dark', 'system'] as const).map(iconHtml);

    expect(new Set(icons).size).toBe(3);

    render(<ColorModeToggle mode="system" onModeChange={vi.fn()} />);
    expect(toggle().querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('lightIcon, darkIcon, systemIcon으로 아이콘을 바꾼다', () => {
    const icons = { lightIcon: '해', darkIcon: '달', systemIcon: '기기' };
    const { rerender } = render(
      <ColorModeToggle mode="light" onModeChange={vi.fn()} {...icons} />,
    );
    expect(toggle()).toHaveTextContent('해');
    expect(toggle().querySelector('svg')).toBeNull();

    rerender(<ColorModeToggle mode="dark" onModeChange={vi.fn()} {...icons} />);
    expect(toggle()).toHaveTextContent('달');

    rerender(
      <ColorModeToggle mode="system" onModeChange={vi.fn()} {...icons} />,
    );
    expect(toggle()).toHaveTextContent('기기');
  });

  it('icon variant 버튼에 size와 버튼 props를 전달한다', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <ColorModeToggle
        ref={ref}
        mode="light"
        onModeChange={vi.fn()}
        size="lg"
        className="extra"
        aria-label="테마"
      />,
    );

    const button = screen.getByRole('button', { name: '테마' });
    expect(button).toHaveClass(
      buttonStyles.buttonVariants.icon,
      buttonStyles.buttonSizes.lg,
      'extra',
    );
    expect(button).toHaveAttribute('type', 'button');
    expect(ref.current).toBe(button);
  });

  it('onClick에서 preventDefault하면 바꾸지 않는다', async () => {
    const onModeChange = vi.fn();
    const onClick = vi.fn((event) => event.preventDefault());
    render(
      <ColorModeToggle
        mode="light"
        onModeChange={onModeChange}
        onClick={onClick}
      />,
    );

    await userEvent.click(toggle());

    expect(onClick).toHaveBeenCalledOnce();
    expect(onModeChange).not.toHaveBeenCalled();
  });
});
