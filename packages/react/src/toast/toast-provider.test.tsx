import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  addToast,
  getSnapshot,
  removeAllToasts,
  removeToast,
  updateToast,
  type ToastItem,
  TOAST_EXIT_MS,
} from './toast-store';
import * as styles from './toast.css';
import { ToastProvider } from './toast-provider';

const getToast = (message: string) =>
  screen.getByText(message).closest<HTMLElement>('[data-type]')!;

const add = (toast: Partial<ToastItem> & Pick<ToastItem, 'id'>) => {
  act(() => {
    addToast({
      type: 'default',
      message: `message ${toast.id}`,
      visible: true,
      duration: Infinity,
      ...toast,
    });
  });
};

describe('ToastProvider', () => {
  afterEach(() => {
    act(() => removeAllToasts());
  });

  it('토스트가 없어도 aria-live 영역을 먼저 만들어 둔다', () => {
    const { container } = render(<ToastProvider />);
    const viewport = container.firstElementChild!;

    expect(viewport).toHaveAttribute('aria-live', 'polite');
    expect(viewport).toBeEmptyDOMElement();

    add({ id: '1' });

    expect(viewport).toContainElement(getToast('message 1'));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it.each([
    ['숫자 0', 0],
    ['문자열', '설명'],
  ])('description이 %s이면 설명 영역을 그린다', (_, description) => {
    render(<ToastProvider />);

    add({ id: '1', description });

    expect(
      getToast('message 1').querySelector(`.${styles.description}`),
    ).not.toBeNull();
  });

  it.each([
    ['빈 문자열', ''],
    ['false', false],
    ['null', null],
  ])('description이 %s이면 설명 영역을 그리지 않는다', (_, description) => {
    render(<ToastProvider />);

    add({ id: '1', description });

    expect(
      getToast('message 1').querySelector(`.${styles.description}`),
    ).toBeNull();
  });

  it('서버에서는 토스트 없이 빈 영역만 그린다', () => {
    addToast({ id: '1', type: 'default', message: '서버', visible: true });

    const html = renderToString(<ToastProvider />);

    expect(html).toContain('aria-live="polite"');
    expect(html).not.toContain('서버');
  });

  it('icons로 아이콘을 바꾸고 closeLabel과 className을 받는다', () => {
    const { container } = render(
      <ToastProvider
        className="extra"
        closeLabel="Close"
        icons={{ success: <i>ok</i>, close: <i>x</i> }}
      />,
    );

    add({ id: '1', type: 'success' });

    expect(container.firstElementChild).toHaveClass(styles.viewport, 'extra');
    expect(getToast('message 1')).toHaveTextContent('ok');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveTextContent(
      'x',
    );
  });

  it('store에 추가된 토스트를 보여준다', () => {
    render(<ToastProvider />);

    add({ id: '1', message: '저장했어요', description: '방금 전' });

    const toast = getToast('저장했어요');
    expect(toast).toHaveTextContent('방금 전');
    expect(toast).toHaveAttribute('data-state', 'open');
    expect(toast).toHaveAttribute('data-type', 'default');
  });

  it('error 토스트는 alert role을 쓴다', () => {
    render(<ToastProvider />);

    add({ id: '1', type: 'error', message: '실패' });

    expect(screen.getByRole('alert')).toHaveTextContent('실패');
  });

  it.each(['info', 'success', 'error', 'warning', 'loading'] as const)(
    '%s 타입은 기본 아이콘을 보여준다',
    (type) => {
      render(<ToastProvider />);

      add({ id: '1', type });

      const icon = getToast('message 1').firstElementChild;
      expect(icon).toHaveClass(styles.iconVariants[type]);
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      expect(icon?.querySelector('svg')).toBeInTheDocument();
    },
  );

  it('default 타입은 타입 아이콘 없이 닫기 아이콘만 있다', () => {
    render(<ToastProvider />);

    add({ id: '1' });

    expect(getToast('message 1').querySelectorAll('svg')).toHaveLength(1);
  });

  it('닫기 버튼을 누르면 닫히는 상태가 된다', async () => {
    render(<ToastProvider />);
    add({ id: '1' });

    fireEvent.click(screen.getByRole('button', { name: '토스트 닫기' }));

    expect(getToast('message 1')).toHaveAttribute('data-state', 'closing');
    expect(getSnapshot()[0].visible).toBe(false);

    await waitFor(() =>
      expect(screen.queryByText('message 1')).not.toBeInTheDocument(),
    );
  });

  describe('겹쳐 쌓기', () => {
    const getById = (id: string) => getToast(`message ${id}`);

    it('보이는 토스트 3개를 넘는 것은 숨기고, 앞이 닫히면 다시 보인다', () => {
      render(<ToastProvider />);
      ['1', '2', '3', '4'].forEach((id) => add({ id }));

      expect(getById('4')).not.toHaveAttribute('data-hidden');
      expect(getById('2')).not.toHaveAttribute('data-hidden');
      expect(getById('1')).toHaveAttribute('data-hidden');
      expect(getById('1')).toHaveAttribute('inert');

      act(() => removeToast('4'));

      expect(getById('1')).not.toHaveAttribute('data-hidden');
      expect(getById('1')).not.toHaveAttribute('inert');
    });

    it('숨은 토스트의 닫기 버튼은 키보드 포커스 순서에서 빠지도록 inert 영역 안에 있다', () => {
      render(<ToastProvider />);
      ['1', '2', '3', '4'].forEach((id) => add({ id }));

      const [visible, hidden] = [getById('2'), getById('1')];
      const closeIn = (toast: HTMLElement) =>
        within(toast).getByRole('button', { name: '토스트 닫기' });

      expect(closeIn(hidden).closest('[inert]')).toBe(hidden);
      expect(closeIn(visible).closest('[inert]')).toBeNull();
    });

    it('닫히는 중인 토스트는 순서를 차지하지 않는다', () => {
      render(<ToastProvider />);
      ['1', '2', '3'].forEach((id) => add({ id }));

      act(() => removeToast('3'));

      const index = (id: string) =>
        getById(id).style.getPropertyValue('--toast-index');

      expect(index('2')).toBe('0');
      expect(index('1')).toBe('1');
    });

    it('타입이 바뀌면 아이콘을 새로 만들고 error는 alert가 된다', () => {
      render(<ToastProvider />);
      add({ id: '1', type: 'loading' });

      const before = getById('1').firstElementChild;

      act(() => updateToast('1', { type: 'error' }));

      expect(getById('1').firstElementChild).not.toBe(before);
      expect(getById('1').firstElementChild).toHaveClass(
        styles.iconVariants.error,
      );
      expect(screen.getByRole('alert')).toBe(getById('1'));
    });
  });

  describe('타이머 일시정지', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('마우스를 올리면 멈추고, 벗어나면 다시 센다', () => {
      const { container } = render(<ToastProvider />);
      const viewport = container.firstElementChild!;
      add({ id: '1', duration: 4000 });

      fireEvent.pointerEnter(viewport);
      act(() => {
        vi.advanceTimersByTime(10_000);
      });
      expect(getToast('message 1')).toHaveAttribute('data-state', 'open');

      fireEvent.pointerLeave(viewport);
      act(() => {
        vi.advanceTimersByTime(4000);
      });
      expect(getToast('message 1')).toHaveAttribute('data-state', 'closing');
    });

    it('포커스가 들어오면 멈추고, 나가면 다시 센다', () => {
      render(<ToastProvider />);
      add({ id: '1', duration: 4000 });
      const close = screen.getByRole('button', { name: '토스트 닫기' });

      act(() => close.focus());
      act(() => {
        vi.advanceTimersByTime(10_000);
      });
      expect(getToast('message 1')).toHaveAttribute('data-state', 'open');

      act(() => close.blur());
      act(() => {
        vi.advanceTimersByTime(4000);
      });
      expect(getToast('message 1')).toHaveAttribute('data-state', 'closing');
    });
  });

  describe('사라진 토스트가 남긴 일시정지', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

    it('포커스가 있던 토스트가 blur 없이 없어져도 남은 타이머가 다시 흐른다', () => {
      const { container } = render(<ToastProvider />);
      const viewport = container.firstElementChild!;
      add({ id: '1', duration: 4000 });
      add({ id: '2' });

      const close = within(getToast('message 2')).getByRole('button');
      act(() => close.focus());
      fireEvent.click(close);
      advance(TOAST_EXIT_MS);
      fireEvent.pointerEnter(viewport);
      fireEvent.pointerLeave(viewport);
      advance(4000);

      expect(getSnapshot()[0].visible).toBe(false);
    });

    it('마우스를 올린 채 모두 없어진 뒤에도 다음 토스트는 사라진다', () => {
      const { container } = render(<ToastProvider />);
      const viewport = container.firstElementChild!;
      add({ id: '1' });

      fireEvent.pointerEnter(viewport);
      act(() => removeToast('1'));
      advance(TOAST_EXIT_MS);
      add({ id: '2', duration: 4000 });
      const close = screen.getByRole('button', { name: '토스트 닫기' });
      act(() => close.focus());
      act(() => close.blur());
      advance(4000);

      expect(getSnapshot()[0].visible).toBe(false);
    });
  });

  describe('스와이프로 닫기', () => {
    const swipe = (target: Element, from: number, to: number) => {
      fireEvent.pointerDown(target, { clientX: from, pointerId: 1 });
      fireEvent.pointerMove(target, { clientX: to, pointerId: 1 });
      fireEvent.pointerUp(target, { clientX: to, pointerId: 1 });
    };

    it('왼쪽으로 80px 이상 밀면 닫힌다', () => {
      render(<ToastProvider />);
      add({ id: '1' });

      swipe(getToast('message 1'), 200, 100);

      const toast = getToast('message 1');
      expect(toast).toHaveAttribute('data-state', 'closing');
      expect(toast).toHaveAttribute('data-swiped', 'left');
    });

    it('오른쪽으로 80px 이상 밀면 닫힌다', () => {
      render(<ToastProvider />);
      add({ id: '1' });

      swipe(getToast('message 1'), 200, 290);

      expect(getToast('message 1')).toHaveAttribute('data-swiped', 'right');
    });

    it('80px보다 짧게 밀면 제자리로 돌아온다', () => {
      render(<ToastProvider />);
      add({ id: '1' });

      swipe(getToast('message 1'), 200, 150);

      const toast = getToast('message 1');
      expect(toast).toHaveAttribute('data-state', 'open');
      expect(toast).not.toHaveAttribute('data-swiped');
      expect(toast).not.toHaveAttribute('data-swiping');
      expect(toast.style.getPropertyValue('--toast-swipe-x')).toBe('0px');
    });

    it('설명의 링크에서 시작한 드래그는 무시한다', () => {
      render(<ToastProvider />);
      add({ id: '1', description: <a href="/sign-in">로그인</a> });
      const toast = getToast('message 1');

      fireEvent.pointerDown(screen.getByRole('link', { name: '로그인' }), {
        clientX: 200,
        pointerId: 1,
      });

      expect(toast).not.toHaveAttribute('data-swiping');
    });

    it('닫기 버튼에서 시작한 드래그는 무시한다', () => {
      render(<ToastProvider />);
      add({ id: '1' });
      const toast = getToast('message 1');

      fireEvent.pointerDown(
        screen.getByRole('button', { name: '토스트 닫기' }),
        { clientX: 200, pointerId: 1 },
      );
      fireEvent.pointerMove(toast, { clientX: 50, pointerId: 1 });
      fireEvent.pointerUp(toast, { clientX: 50, pointerId: 1 });

      expect(toast).toHaveAttribute('data-state', 'open');
      expect(toast).not.toHaveAttribute('data-swiping');
    });
  });
});
