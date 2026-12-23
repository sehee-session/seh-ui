import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Accordion } from '../index';

type RootProps = React.ComponentProps<typeof Accordion.Root>;

type Props = {
  type?: 'single' | 'multiple';
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

const renderAccordion = (props: Props = {}, disabledB = false) =>
  render(
    <Accordion.Root {...(props as RootProps)}>
      <Accordion.Item value="a">
        <Accordion.Trigger>첫째</Accordion.Trigger>
        <Accordion.Panel>첫째 내용</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="b" disabled={disabledB}>
        <Accordion.Trigger>둘째</Accordion.Trigger>
        <Accordion.Panel>둘째 내용</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="c">
        <Accordion.Trigger>셋째</Accordion.Trigger>
        <Accordion.Panel>셋째 내용</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>,
  );

const trigger = (name: string) => screen.getByRole('button', { name });

describe('Accordion', () => {
  it('처음에는 모두 접혀 있다', () => {
    renderAccordion();

    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region')).toBeNull();
  });

  it('defaultValue의 항목을 펼친 채 시작한다', () => {
    renderAccordion({ defaultValue: ['b'] });

    expect(trigger('둘째')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: '둘째' })).toHaveTextContent(
      '둘째 내용',
    );
  });

  it('Trigger와 Panel을 aria-controls로 연결한다', () => {
    renderAccordion({ defaultValue: ['a'] });

    const panel = screen.getByRole('region', { name: '첫째' });
    expect(trigger('첫째')).toHaveAttribute('aria-controls', panel.id);
  });

  it('single이면 하나를 펼치면 다른 것은 접힌다', async () => {
    renderAccordion({ defaultValue: ['a'] });

    await userEvent.click(trigger('둘째'));

    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'false');
    expect(trigger('둘째')).toHaveAttribute('aria-expanded', 'true');
  });

  it('열린 항목을 다시 누르면 접힌다', async () => {
    renderAccordion({ defaultValue: ['a'] });

    await userEvent.click(trigger('첫째'));

    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'false');
  });

  it('multiple이면 여러 개를 함께 펼친다', async () => {
    renderAccordion({ type: 'multiple' });

    await userEvent.click(trigger('첫째'));
    await userEvent.click(trigger('셋째'));

    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'true');
    expect(trigger('셋째')).toHaveAttribute('aria-expanded', 'true');
  });

  it('onValueChange로 바뀐 값을 알린다', async () => {
    const onValueChange = vi.fn();
    renderAccordion({ type: 'multiple', onValueChange });

    await userEvent.click(trigger('첫째'));
    await userEvent.click(trigger('둘째'));

    expect(onValueChange).toHaveBeenNthCalledWith(1, ['a']);
    expect(onValueChange).toHaveBeenNthCalledWith(2, ['a', 'b']);
  });

  it('value를 넘기면 제어 모드로 동작한다', async () => {
    const onValueChange = vi.fn();
    renderAccordion({ value: ['c'], onValueChange });

    await userEvent.click(trigger('첫째'));

    expect(onValueChange).toHaveBeenCalledWith(['a']);
    expect(trigger('셋째')).toHaveAttribute('aria-expanded', 'true');
    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'false');
  });

  it('disabled 항목은 누를 수 없다', async () => {
    renderAccordion({}, true);

    await userEvent.click(trigger('둘째'));

    expect(trigger('둘째')).toBeDisabled();
    expect(trigger('둘째')).toHaveAttribute('aria-expanded', 'false');
  });

  it('화살표·Home·End로 Trigger 사이를 옮기고 disabled는 건너뛴다', async () => {
    renderAccordion({}, true);

    trigger('첫째').focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(trigger('셋째')).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}');
    expect(trigger('첫째')).toHaveFocus();

    await userEvent.keyboard('{ArrowUp}');
    expect(trigger('셋째')).toHaveFocus();

    await userEvent.keyboard('{Home}');
    expect(trigger('첫째')).toHaveFocus();

    await userEvent.keyboard('{End}');
    expect(trigger('셋째')).toHaveFocus();
  });

  it('Item이 disabled이면 Trigger에 disabled={false}를 넘겨도 누를 수 없다', async () => {
    render(
      <Accordion.Root>
        <Accordion.Item value="a" disabled>
          <Accordion.Trigger disabled={false}>첫째</Accordion.Trigger>
          <Accordion.Panel>첫째 내용</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );

    await userEvent.click(trigger('첫째'));

    expect(trigger('첫째')).toBeDisabled();
    expect(trigger('첫째')).toHaveAttribute('aria-expanded', 'false');
  });

  it('중첩된 Accordion의 Trigger는 바깥 키보드 이동에 포함되지 않는다', async () => {
    render(
      <Accordion.Root defaultValue={['a']}>
        <Accordion.Item value="a">
          <Accordion.Trigger>바깥 첫째</Accordion.Trigger>
          <Accordion.Panel>
            <Accordion.Root>
              <Accordion.Item value="x">
                <Accordion.Trigger>안쪽</Accordion.Trigger>
                <Accordion.Panel>안쪽 내용</Accordion.Panel>
              </Accordion.Item>
            </Accordion.Root>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>바깥 둘째</Accordion.Trigger>
          <Accordion.Panel>바깥 둘째 내용</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );

    trigger('바깥 첫째').focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(trigger('바깥 둘째')).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}');
    expect(trigger('바깥 첫째')).toHaveFocus();

    await userEvent.keyboard('{End}');
    expect(trigger('바깥 둘째')).toHaveFocus();
  });

  it('Trigger를 heading으로 감싸고 단계를 바꿀 수 있다', () => {
    render(
      <Accordion.Root>
        <Accordion.Item value="a">
          <Accordion.Trigger headingLevel={2}>제목</Accordion.Trigger>
          <Accordion.Panel>내용</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );

    expect(screen.getByRole('heading', { level: 2 })).toContainElement(
      trigger('제목'),
    );
  });

  it('Root가 ref와 className을 받는다', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Accordion.Root ref={ref} className="extra" data-testid="root" />);

    expect(ref.current).toBe(screen.getByTestId('root'));
    expect(ref.current).toHaveClass('extra');
  });

  it('Root 밖에서 쓰면 에러를 던진다', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<Accordion.Panel />)).toThrow(
      'Accordion.Root 안에서 사용해야 합니다.',
    );
    spy.mockRestore();
  });
});
