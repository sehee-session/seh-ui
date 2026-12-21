import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, createRef } from 'react';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  it,
  vi,
} from 'vitest';
import { Dialog } from '../index';

const showModal = vi.fn(function (this: HTMLDialogElement) {
  this.setAttribute('open', '');
});

const close = vi.fn(function (this: HTMLDialogElement) {
  this.removeAttribute('open');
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

const renderDialog = ({
  open = true,
  onOpenChange = vi.fn(),
  closeOnBackdropClick,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnBackdropClick?: boolean;
} = {}) => {
  render(
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content closeOnBackdropClick={closeOnBackdropClick}>
        <Dialog.Title>프로필 수정</Dialog.Title>
        <Dialog.Description>이름을 바꿉니다</Dialog.Description>
        <button type="button">안쪽 버튼</button>
        <Dialog.Actions>
          <Dialog.Close>닫기</Dialog.Close>
        </Dialog.Actions>
      </Dialog.Content>
    </Dialog.Root>,
  );
  return { onOpenChange };
};

const getDialog = () => screen.getByRole('dialog', { hidden: true });

describe('Dialog', () => {
  it('open이 false면 그리지 않는다', () => {
    renderDialog({ open: false });

    expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
    expect(showModal).not.toHaveBeenCalled();
  });

  it('open이면 모달로 연다', () => {
    renderDialog();

    expect(showModal).toHaveBeenCalledTimes(1);
    expect(getDialog()).toHaveAttribute('open');
  });

  it('제목과 설명을 dialog 이름과 설명으로 연결한다', () => {
    renderDialog();

    expect(getDialog()).toHaveAccessibleName('프로필 수정');
    expect(getDialog()).toHaveAccessibleDescription('이름을 바꿉니다');
  });

  it('제목과 설명이 없으면 aria 연결을 붙이지 않는다', () => {
    render(
      <Dialog.Root open onOpenChange={() => {}}>
        <Dialog.Content>내용</Dialog.Content>
      </Dialog.Root>,
    );

    expect(getDialog()).not.toHaveAttribute('aria-labelledby');
    expect(getDialog()).not.toHaveAttribute('aria-describedby');
  });

  it('Escape(cancel)로 닫기를 요청하고 기본 동작은 막는다', () => {
    const { onOpenChange } = renderDialog();

    const notPrevented = fireEvent(
      getDialog(),
      new Event('cancel', { cancelable: true }),
    );

    expect(notPrevented).toBe(false);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('배경(dialog 자체)을 누르면 닫기를 요청한다', async () => {
    const { onOpenChange } = renderDialog();

    await userEvent.click(getDialog());

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('안쪽을 누르면 닫지 않는다', async () => {
    const { onOpenChange } = renderDialog();

    await userEvent.click(screen.getByRole('button', { name: '안쪽 버튼' }));

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('closeOnBackdropClick이 false면 배경을 눌러도 닫지 않는다', async () => {
    const { onOpenChange } = renderDialog({ closeOnBackdropClick: false });

    await userEvent.click(getDialog());

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('Dialog.Close를 누르면 닫기를 요청한다', async () => {
    const { onOpenChange } = renderDialog();

    await userEvent.click(screen.getByRole('button', { name: '닫기' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('Dialog.Close의 onClick에서 preventDefault하면 닫지 않는다', async () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog.Root open onOpenChange={onOpenChange}>
        <Dialog.Content>
          <Dialog.Close onClick={(event) => event.preventDefault()}>
            닫기
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>,
    );

    await userEvent.click(screen.getByRole('button', { name: '닫기' }));

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('onCancel에서 preventDefault하면 닫기를 요청하지 않는다', () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog.Root open onOpenChange={onOpenChange}>
        <Dialog.Content onCancel={(event) => event.preventDefault()}>
          내용
        </Dialog.Content>
      </Dialog.Root>,
    );

    const notPrevented = fireEvent(
      getDialog(),
      new Event('cancel', { cancelable: true }),
    );

    expect(notPrevented).toBe(false);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('Title에 id를 넘겨도 dialog 이름 연결이 유지된다', () => {
    render(
      <Dialog.Root open onOpenChange={() => {}}>
        <Dialog.Content>
          <Dialog.Title id="custom-title">제목</Dialog.Title>
        </Dialog.Content>
      </Dialog.Root>,
    );

    expect(getDialog()).toHaveAccessibleName('제목');
  });

  it('Description에 id를 넘겨도 dialog 설명 연결이 유지된다', () => {
    render(
      <Dialog.Root open onOpenChange={() => {}}>
        <Dialog.Content>
          <Dialog.Description id="custom-description">설명</Dialog.Description>
        </Dialog.Content>
      </Dialog.Root>,
    );

    expect(getDialog()).toHaveAccessibleDescription('설명');
  });

  it('Content는 네이티브 open prop을 받지 않는다', () => {
    expectTypeOf<ComponentProps<typeof Dialog.Content>>().not.toHaveProperty(
      'open',
    );
  });

  it('close 이벤트로 이미 닫혔으면 닫기를 요청한다', () => {
    const { onOpenChange } = renderDialog();

    getDialog().removeAttribute('open');
    fireEvent(getDialog(), new Event('close'));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('open이 false가 되면 dialog를 닫는다', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dialog.Root open onOpenChange={onOpenChange}>
        <Dialog.Content>내용</Dialog.Content>
      </Dialog.Root>,
    );

    rerender(
      <Dialog.Root open={false} onOpenChange={onOpenChange}>
        <Dialog.Content>내용</Dialog.Content>
      </Dialog.Root>,
    );

    expect(close).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog', { hidden: true })).toBeNull();
  });

  it('ref로 dialog 요소를 받는다', () => {
    const ref = createRef<HTMLDialogElement>();
    render(
      <Dialog.Root open onOpenChange={() => {}}>
        <Dialog.Content ref={ref}>내용</Dialog.Content>
      </Dialog.Root>,
    );

    expect(ref.current).toBe(getDialog());
  });

  it('Root 밖에서 쓰면 에러를 던진다', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<Dialog.Title>제목</Dialog.Title>)).toThrow(
      'Dialog.Root 안에서 사용해야 합니다.',
    );
    spy.mockRestore();
  });
});
