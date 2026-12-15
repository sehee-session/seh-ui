import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ColorModeToggle, type ColorMode } from './color-mode-toggle';
import * as styles from './color-mode-toggle.css';

const trigger = () => screen.getByRole('combobox');

const triggerHtml = (mode: ColorMode) => {
  const { unmount } = render(
    <ColorModeToggle mode={mode} onModeChange={vi.fn()} />,
  );
  const html = trigger().innerHTML;
  unmount();
  return html;
};

describe('ColorModeToggle', () => {
  it('누르면 라이트·다크·기기 설정 목록이 열리고 지금 모드가 선택돼 있다', async () => {
    render(<ColorModeToggle mode="dark" onModeChange={vi.fn()} />);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    await userEvent.click(trigger());

    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toEqual(['라이트', '다크', '기기 설정']);
    expect(screen.getByRole('option', { name: '다크' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it.each([
    ['light', '기기 설정', 'system'],
    ['dark', '라이트', 'light'],
    ['system', '다크', 'dark'],
  ] as const)(
    '%s에서 "%s"를 고르면 %s를 넘기고 목록이 닫힌다',
    async (mode, optionName, next) => {
      const onModeChange = vi.fn();
      render(<ColorModeToggle mode={mode} onModeChange={onModeChange} />);

      await userEvent.click(trigger());
      await userEvent.click(screen.getByRole('option', { name: optionName }));

      expect(onModeChange).toHaveBeenCalledExactlyOnceWith(next);
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    },
  );

  it('키보드로 고를 수 있다', async () => {
    const onModeChange = vi.fn();
    render(<ColorModeToggle mode="light" onModeChange={onModeChange} />);

    await userEvent.tab();
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');

    expect(onModeChange).toHaveBeenCalledExactlyOnceWith('dark');
  });

  it('바깥에서 받은 mode가 바뀌면 트리거 아이콘이 따라간다', async () => {
    const Controlled = () => {
      const [mode, setMode] = useState<ColorMode>('light');
      return <ColorModeToggle mode={mode} onModeChange={setMode} />;
    };
    render(<Controlled />);
    const lightIcon = trigger().innerHTML;

    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole('option', { name: '다크' }));

    expect(trigger().innerHTML).not.toBe(lightIcon);
  });

  it('스스로 상태를 바꾸지 않고 mode를 따른다', async () => {
    const onModeChange = vi.fn();
    render(<ColorModeToggle mode="light" onModeChange={onModeChange} />);
    const lightIcon = trigger().innerHTML;

    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole('option', { name: '다크' }));

    expect(trigger().innerHTML).toBe(lightIcon);
  });

  it('트리거는 글자 없이 모드마다 다른 아이콘만 보여 주고 이름을 가진다', () => {
    const icons = (['light', 'dark', 'system'] as const).map(triggerHtml);

    expect(new Set(icons).size).toBe(3);

    render(<ColorModeToggle mode="system" onModeChange={vi.fn()} />);
    expect(trigger()).toHaveAccessibleName('색상 모드');
    expect(trigger()).toHaveAccessibleDescription('기기 설정');
    expect(trigger().querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('지금 모드를 설명으로 알리고 넘겨 준 aria-describedby도 지킨다', () => {
    render(
      <>
        <p id="hint">헤더 설정</p>
        <ColorModeToggle
          mode="dark"
          onModeChange={vi.fn()}
          aria-describedby="hint"
        />
      </>,
    );

    expect(trigger()).toHaveAccessibleDescription('헤더 설정 다크');
  });

  it('열린 채로 disabled가 되면 목록의 선택도 막는다', async () => {
    const onModeChange = vi.fn();
    const { rerender } = render(
      <ColorModeToggle mode="light" onModeChange={onModeChange} />,
    );
    await userEvent.click(trigger());

    rerender(
      <ColorModeToggle mode="light" onModeChange={onModeChange} disabled />,
    );
    const option = screen.queryByRole('option', { name: '다크' });
    if (option) await userEvent.click(option);

    expect(onModeChange).not.toHaveBeenCalled();
  });

  it('lightIcon, darkIcon, systemIcon으로 아이콘을 바꾼다', async () => {
    const icons = { lightIcon: '해', darkIcon: '달', systemIcon: '기기' };
    const { rerender } = render(
      <ColorModeToggle mode="light" onModeChange={vi.fn()} {...icons} />,
    );
    expect(trigger()).toHaveTextContent('해');
    expect(trigger().querySelector('svg')).toBeNull();

    rerender(<ColorModeToggle mode="dark" onModeChange={vi.fn()} {...icons} />);
    expect(trigger()).toHaveTextContent('달');

    rerender(
      <ColorModeToggle mode="system" onModeChange={vi.fn()} {...icons} />,
    );
    expect(trigger()).toHaveTextContent('기기');

    await userEvent.click(trigger());
    expect(screen.getAllByRole('option')[0]).toHaveTextContent('해라이트');
  });

  it('size와 트리거 props를 전달한다', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <ColorModeToggle
        ref={ref}
        mode="light"
        onModeChange={vi.fn()}
        size="lg"
        className="extra"
        aria-label="테마"
        disabled
      />,
    );

    const button = screen.getByRole('combobox', { name: '테마' });
    expect(button).toHaveClass(styles.trigger, styles.triggerSizes.lg, 'extra');
    expect(button).toBeDisabled();
    expect(ref.current).toBe(button);
  });
});
