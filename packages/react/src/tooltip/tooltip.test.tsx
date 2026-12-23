import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button, Tooltip } from '../index';
import * as styles from './tooltip.css';

const getTooltip = () => screen.getByRole('tooltip', { hidden: true });

afterEach(() => {
  vi.useRealTimers();
});

describe('Tooltip', () => {
  it('처음에는 숨겨져 있다', () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    expect(getTooltip()).toHaveAttribute('hidden');
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('트리거를 aria-describedby로 툴팁과 연결한다', () => {
    render(
      <Tooltip content="저장하기">
        <Button>저장</Button>
      </Tooltip>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleDescription('저장하기');
  });

  it('트리거가 가진 aria-describedby를 지우지 않는다', () => {
    render(
      <>
        <p id="extra">추가</p>
        <Tooltip content="툴팁">
          <Button aria-describedby="extra">저장</Button>
        </Tooltip>
      </>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleDescription('추가 툴팁');
  });

  it('호버하면 보이고 벗어나면 숨는다', async () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.hover(screen.getByRole('button'));
    expect(screen.getByRole('tooltip')).toHaveTextContent('저장');

    await userEvent.unhover(screen.getByRole('button'));
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('포커스하면 보이고 포커스를 잃으면 숨는다', async () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    await userEvent.tab();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('포커스가 남아 있으면 포인터가 벗어나도 보인다', async () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.tab();
    await userEvent.hover(screen.getByRole('button'));
    await userEvent.unhover(screen.getByRole('button'));

    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('포인터가 올라와 있으면 포커스를 잃어도 보인다', async () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.tab();
    await userEvent.hover(screen.getByRole('button'));
    await userEvent.tab();

    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    await userEvent.unhover(screen.getByRole('button'));
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('Escape로 닫는다', async () => {
    render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.tab();
    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('delay가 지나야 보인다', () => {
    vi.useFakeTimers();
    render(
      <Tooltip content="저장" delay={300}>
        <Button>저장</Button>
      </Tooltip>,
    );

    act(() => {
      screen.getByRole('button').focus();
    });
    expect(screen.queryByRole('tooltip')).toBeNull();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('delay 중에 벗어나면 열지 않는다', () => {
    vi.useFakeTimers();
    render(
      <Tooltip content="저장" delay={300}>
        <Button>저장</Button>
      </Tooltip>,
    );

    act(() => {
      screen.getByRole('button').focus();
    });
    act(() => {
      screen.getByRole('button').blur();
    });
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('기본 위치는 top이고 placement로 바꾼다', () => {
    const { rerender } = render(
      <Tooltip content="저장">
        <Button>저장</Button>
      </Tooltip>,
    );
    expect(getTooltip()).toHaveClass(styles.tooltipPlacements.top);

    rerender(
      <Tooltip content="저장" placement="right">
        <Button>저장</Button>
      </Tooltip>,
    );
    expect(getTooltip()).toHaveClass(styles.tooltipPlacements.right);
  });

  it('호출한 쪽의 이벤트 핸들러도 실행한다', async () => {
    const onMouseEnter = vi.fn();
    render(
      <Tooltip content="저장" onMouseEnter={onMouseEnter}>
        <Button>저장</Button>
      </Tooltip>,
    );

    await userEvent.hover(screen.getByRole('button'));

    expect(onMouseEnter).toHaveBeenCalledTimes(1);
  });

  it('ref와 className을 감싸는 span에 붙인다', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Tooltip content="저장" ref={ref} className="extra">
        <Button>저장</Button>
      </Tooltip>,
    );

    expect(ref.current).toHaveClass(styles.root, 'extra');
    expect(ref.current).toContainElement(screen.getByRole('button'));
  });
});
