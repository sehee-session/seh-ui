import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, StrictMode, useState } from 'react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from 'vitest';
import { Button } from '../button/button';
import { buttonVariants } from '../button/button.css';
import { Confirm } from './confirm';
import * as styles from './confirm.css';
import { ConfirmProvider } from './confirm-provider';
import { confirm, type ConfirmOptions } from './confirm-store';

const showModal = vi.fn(function (this: HTMLDialogElement) {
  if (this.open) return;
  this.setAttribute('open', '');
});

const close = vi.fn(function (this: HTMLDialogElement) {
  if (!this.open) return;
  this.removeAttribute('open');
  setTimeout(() => this.dispatchEvent(new Event('close')));
});

beforeEach(() => {
  showModal.mockClear();
  close.mockClear();
  Object.assign(HTMLDialogElement.prototype, { showModal, close });
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
});

const tick = () => new Promise((done) => setTimeout(done));

const setup = (onConfirm: () => void | Promise<void> = vi.fn()) => {
  render(
    <Confirm
      trigger={<Button>삭제</Button>}
      title="삭제할까요?"
      description="되돌릴 수 없어요."
      confirmText="삭제하기"
      confirmVariant="danger"
      onConfirm={onConfirm}
    />,
  );

  return { onConfirm, user: userEvent.setup() };
};

const button = (name: string) => screen.getByRole('button', { name });

const dialog = () => screen.getByRole('alertdialog');

const open = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(button('삭제'));
  return dialog();
};

const expectClosed = () =>
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();

const deferred = () => {
  let resolve!: () => void;
  const promise = new Promise<void>((done) => (resolve = done));
  return { resolve, onConfirm: vi.fn(() => promise) };
};

describe('Confirm', () => {
  it('trigger를 누르기 전에는 다이얼로그가 없다', () => {
    setup();

    expectClosed();
    expect(button('삭제')).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('showModal로 열고 제목과 설명을 연결한다', async () => {
    const { user } = setup();

    const element = await open(user);

    expect(showModal).toHaveBeenCalledOnce();
    expect(element.tagName).toBe('DIALOG');
    expect(element).toHaveClass(styles.dialog);
    expect(element).toHaveAccessibleName('삭제할까요?');
    expect(element).toHaveAccessibleDescription('되돌릴 수 없어요.');
    expect(button('삭제하기')).toHaveClass(buttonVariants.danger);
  });

  it('열면 취소 버튼에 포커스를 둔다', async () => {
    const { user } = setup();

    await open(user);

    expect(button('취소')).toHaveFocus();
  });

  it('trigger에 포커스를 준 뒤에 열어 닫을 때 돌아갈 곳을 남긴다', () => {
    let focused: Element | null = null;
    showModal.mockImplementationOnce(function (this: HTMLDialogElement) {
      focused = document.activeElement;
      this.setAttribute('open', '');
    });
    setup();

    fireEvent.click(button('삭제'));

    expect(focused).toBe(button('삭제'));
  });

  it.each(['취소', '삭제하기'])(
    '%s를 누르면 문서에서 빼기 전에 close()를 불러 닫는다',
    async (name) => {
      const { user } = setup();
      await open(user);
      let connected = false;
      close.mockImplementationOnce(function (this: HTMLDialogElement) {
        connected = this.isConnected;
      });

      await user.click(button(name));

      await waitFor(expectClosed);
      expect(connected).toBe(true);
    },
  );

  it('취소를 누르면 onConfirm을 부르지 않는다', async () => {
    const { user, onConfirm } = setup();
    await open(user);

    await user.click(button('취소'));

    expectClosed();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('Esc를 누르면 onConfirm 없이 닫힌다', async () => {
    const { user, onConfirm } = setup();
    await open(user);

    await user.keyboard('{Escape}');

    expectClosed();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('브라우저의 닫기 요청(cancel)은 직접 처리한다', async () => {
    const { user } = setup();
    await open(user);

    const allowed = fireEvent(
      dialog(),
      new Event('cancel', { cancelable: true }),
    );

    expect(allowed).toBe(false);
    expectClosed();
  });

  it('브라우저가 먼저 닫아 버리면 상태를 맞춘다', async () => {
    const { user } = setup();
    await open(user);

    close.call(dialog() as HTMLDialogElement);

    await waitFor(expectClosed);
    await open(user);
  });

  it('바깥(backdrop)을 눌러도 닫지 않는다', async () => {
    const { user } = setup();
    await open(user);

    await user.click(dialog());

    expect(dialog()).toBeInTheDocument();
  });

  it('처리 중에는 버튼과 Esc를 막고 끝나면 닫는다', async () => {
    const { resolve, onConfirm } = deferred();
    const { user } = setup(onConfirm);
    await open(user);

    await user.click(button('삭제하기'));

    expect(button('처리 중...')).toBeDisabled();
    expect(button('취소')).toBeDisabled();
    expect(dialog()).toHaveFocus();

    await user.keyboard('{Escape}');
    fireEvent(dialog(), new Event('cancel', { cancelable: true }));
    expect(dialog()).toBeInTheDocument();

    resolve();

    await waitFor(expectClosed);
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('처리 중에 브라우저가 닫아 버리면 다시 연다', async () => {
    const { resolve, onConfirm } = deferred();
    const { user } = setup(onConfirm);
    await open(user);
    await user.click(button('삭제하기'));

    close.call(dialog() as HTMLDialogElement);
    await tick();

    expect((dialog() as HTMLDialogElement).open).toBe(true);
    resolve();
    await waitFor(expectClosed);
  });

  it('onConfirm이 실패하면 열어 둔 채 버튼을 다시 풀어 준다', async () => {
    const onConfirm = vi.fn().mockRejectedValue(new Error('삭제 실패'));
    const { user } = setup(onConfirm);
    await open(user);

    await user.click(button('삭제하기'));

    await waitFor(() => expect(button('삭제하기')).toBeEnabled());
    expect(dialog()).toBeInTheDocument();
    expect(button('취소')).toBeEnabled();
  });

  it('trigger의 onClick도 부르고 preventDefault하면 열지 않는다', async () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault(),
    );
    render(
      <Confirm
        trigger={<Button onClick={onClick}>삭제</Button>}
        title="삭제할까요?"
        description="되돌릴 수 없어요."
        onConfirm={vi.fn()}
      />,
    );

    await userEvent.click(button('삭제'));

    expect(onClick).toHaveBeenCalledOnce();
    expectClosed();
  });

  it('StrictMode에서도 열린 채로 남는다', async () => {
    render(
      <StrictMode>
        <Confirm
          trigger={<Button>삭제</Button>}
          title="삭제할까요?"
          description="되돌릴 수 없어요."
          onConfirm={vi.fn()}
        />
      </StrictMode>,
    );

    await userEvent.click(button('삭제'));
    await tick();

    expect((dialog() as HTMLDialogElement).open).toBe(true);
  });
});

describe('Confirm open 방식', () => {
  const Controlled = ({ onConfirm }: { onConfirm: () => void }) => {
    const [isOpen, setOpen] = useState(true);
    return (
      <Confirm
        open={isOpen}
        onOpenChange={setOpen}
        title="나갈까요?"
        description="내용이 사라져요."
        onConfirm={onConfirm}
      />
    );
  };

  it('취소와 Esc는 onOpenChange(false)로 알린다', async () => {
    const onOpenChange = vi.fn();
    render(
      <Confirm
        open
        onOpenChange={onOpenChange}
        title="나갈까요?"
        description="내용이 사라져요."
        onConfirm={vi.fn()}
      />,
    );

    await userEvent.click(button('취소'));
    await userEvent.keyboard('{Escape}');

    expect(onOpenChange.mock.calls).toEqual([[false], [false]]);
    expect(dialog()).toBeInTheDocument();
  });

  it('바깥에서 open을 끄면 닫힌다', async () => {
    render(<Controlled onConfirm={vi.fn()} />);

    await userEvent.click(button('취소'));

    expectClosed();
  });

  it('확인해도 onOpenChange를 부르지 않아 여닫는 것은 밖에 맡긴다', async () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Confirm
        open
        onOpenChange={onOpenChange}
        title="나갈까요?"
        description="내용이 사라져요."
        onConfirm={onConfirm}
      />,
    );

    await userEvent.click(button('확인'));

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(dialog()).toBeInTheDocument();
  });

  it('open을 주면 onOpenChange도 있어야 한다', () => {
    type Props = ComponentProps<typeof Confirm>;
    type Base = Pick<Props, 'title' | 'description' | 'onConfirm'>;

    expectTypeOf<Base & { open: boolean }>().not.toExtend<Props>();
    expectTypeOf<
      Base & { open: boolean; onOpenChange: (open: boolean) => void }
    >().toExtend<Props>();
  });
});

describe('confirm.open', () => {
  const request = (options: Partial<ConfirmOptions> = {}) => {
    const result = vi.fn();
    act(() => {
      void confirm
        .open({
          title: '발행할까요?',
          description: '모두가 볼 수 있어요.',
          ...options,
        })
        .then(result);
    });
    return result;
  };

  it('확인하면 onConfirm이 끝난 뒤 true를 돌려주고 닫는다', async () => {
    render(<ConfirmProvider />);
    const { resolve, onConfirm } = deferred();
    const result = request({ onConfirm, confirmText: '발행하기' });

    await userEvent.click(button('발행하기'));
    await tick();

    expect(button('처리 중...')).toBeDisabled();
    expect(result).not.toHaveBeenCalled();

    resolve();

    await waitFor(expectClosed);
    expect(result).toHaveBeenCalledExactlyOnceWith(true);
  });

  it('onConfirm 없이도 확인하면 true를 돌려준다', async () => {
    render(<ConfirmProvider />);
    const result = request();

    await userEvent.click(button('확인'));

    await waitFor(expectClosed);
    expect(result).toHaveBeenCalledExactlyOnceWith(true);
  });

  it.each(['취소', 'Esc'])('%s로 닫으면 false를 돌려준다', async (way) => {
    render(<ConfirmProvider />);
    const onConfirm = vi.fn();
    const result = request({ onConfirm });

    if (way === 'Esc') await userEvent.keyboard('{Escape}');
    else await userEvent.click(button('취소'));

    await waitFor(expectClosed);
    expect(result).toHaveBeenCalledExactlyOnceWith(false);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('onConfirm이 실패하면 열어 두고 취소해야 false가 된다', async () => {
    render(<ConfirmProvider />);
    const result = request({
      onConfirm: vi.fn().mockRejectedValue(new Error('발행 실패')),
    });

    await userEvent.click(button('확인'));
    await waitFor(() => expect(button('확인')).toBeEnabled());
    expect(result).not.toHaveBeenCalled();

    await userEvent.click(button('취소'));

    await waitFor(expectClosed);
    expect(result).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('여러 번 부르면 하나씩 차례로 보여준다', async () => {
    render(<ConfirmProvider />);
    const first = request({ title: '첫 번째' });
    const second = request({ title: '두 번째' });

    expect(dialog()).toHaveAccessibleName('첫 번째');
    await userEvent.click(button('확인'));

    await waitFor(() => expect(dialog()).toHaveAccessibleName('두 번째'));
    expect((dialog() as HTMLDialogElement).open).toBe(true);
    expect(button('취소')).toHaveFocus();
    expect(second).not.toHaveBeenCalled();

    await userEvent.click(button('취소'));

    await waitFor(expectClosed);
    expect(first).toHaveBeenCalledExactlyOnceWith(true);
    expect(second).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('Provider가 붙기 전에 부른 것도 보여준다', async () => {
    const result = request();
    render(<ConfirmProvider />);

    await userEvent.click(button('취소'));

    await waitFor(expectClosed);
    expect(result).toHaveBeenCalledExactlyOnceWith(false);
  });
});
