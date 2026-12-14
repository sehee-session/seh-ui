import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ComponentProps, useState } from 'react';
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Tabs, type TabsVariant } from './tabs';
import * as styles from './tabs.css';

type Options = {
  variant?: TabsVariant;
  onValueChange?: (value: string) => void;
  onKeyDown?: ComponentProps<'div'>['onKeyDown'];
};

const renderTabs = ({ variant, onValueChange, onKeyDown }: Options = {}) =>
  render(
    <>
      <Tabs.Root
        defaultValue="write"
        variant={variant}
        onValueChange={onValueChange}
      >
        <Tabs.List onKeyDown={onKeyDown}>
          <Tabs.Tab value="write">Write</Tabs.Tab>
          <Tabs.Tab value="draft" disabled>
            Draft
          </Tabs.Tab>
          <Tabs.Tab value="preview">Preview</Tabs.Tab>
          <Tabs.Tab value="my history">History</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="write">write panel</Tabs.Panel>
        <Tabs.Panel value="draft">draft panel</Tabs.Panel>
        <Tabs.Panel value="preview">preview panel</Tabs.Panel>
        <Tabs.Panel value="my history">history panel</Tabs.Panel>
      </Tabs.Root>
      <button type="button">바깥</button>
    </>,
  );

const tab = (name: string) => screen.getByRole('tab', { name });

const expectSelected = (name: string) => {
  expect(tab(name)).toHaveAttribute('aria-selected', 'true');
  expect(screen.getAllByRole('tab', { selected: true })).toHaveLength(1);
};

describe('Tabs', () => {
  it('defaultValue 탭이 선택되고 그 패널만 보인다', () => {
    renderTabs();

    expectSelected('Write');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('write panel');
    expect(screen.queryByText('preview panel')).not.toBeInTheDocument();
  });

  it('탭과 패널이 id로 서로 연결된다', () => {
    renderTabs();

    const panels = screen.getAllByRole('tabpanel', { hidden: true });

    screen.getAllByRole('tab').forEach((element, index) => {
      expect(element.getAttribute('aria-controls')).toBe(panels[index].id);
      expect(panels[index].getAttribute('aria-labelledby')).toBe(element.id);
      expect(element.id).not.toMatch(/\s/);
      expect(panels[index].id).not.toMatch(/\s/);
    });
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Write');
  });

  it('탭을 누르면 해당 패널로 바뀐다', async () => {
    const onValueChange = vi.fn();
    renderTabs({ onValueChange });

    await userEvent.click(tab('Preview'));
    await userEvent.click(tab('Preview'));

    expectSelected('Preview');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('preview panel');
    expect(screen.queryByText('write panel')).not.toBeInTheDocument();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('preview');
  });

  it('value를 주면 바깥 값을 따른다', async () => {
    const onValueChange = vi.fn();
    const Controlled = () => {
      const [value, setValue] = useState('a');
      return (
        <>
          <button type="button" onClick={() => setValue('b')}>
            B로
          </button>
          <Tabs.Root value={value} onValueChange={onValueChange}>
            <Tabs.List>
              <Tabs.Tab value="a">A</Tabs.Tab>
              <Tabs.Tab value="b">B</Tabs.Tab>
            </Tabs.List>
          </Tabs.Root>
        </>
      );
    };
    render(<Controlled />);

    await userEvent.click(tab('B'));
    expectSelected('A');
    expect(onValueChange).toHaveBeenCalledWith('b');

    await userEvent.click(screen.getByRole('button', { name: 'B로' }));
    expectSelected('B');
  });

  it('value를 주면 onValueChange도 있어야 한다', () => {
    type RootProps = ComponentProps<typeof Tabs.Root>;

    expectTypeOf<{ value: string }>().not.toExtend<RootProps>();
    expectTypeOf<{ defaultValue: string }>().toExtend<RootProps>();
  });

  it.each(['b', 'none'])(
    '선택된 탭에 들어갈 수 없으면(%s) 첫 활성 탭으로 들어간다',
    async (defaultValue) => {
      render(
        <Tabs.Root defaultValue={defaultValue}>
          <Tabs.List>
            <Tabs.Tab value="a">A</Tabs.Tab>
            <Tabs.Tab value="b" disabled>
              B
            </Tabs.Tab>
            <Tabs.Tab value="c">C</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>,
      );

      await userEvent.tab();
      expect(tab('A')).toHaveFocus();

      await userEvent.keyboard('{ArrowRight}');
      expectSelected('C');
      expect(tab('C')).toHaveAttribute('tabindex', '0');
      expect(tab('A')).toHaveAttribute('tabindex', '-1');
    },
  );

  it('Tab 키는 선택된 탭 하나에만 들렀다가 패널로 간다', async () => {
    renderTabs();

    await userEvent.tab();
    expect(tab('Write')).toHaveFocus();

    await userEvent.tab();
    expect(screen.getByRole('tabpanel')).toHaveFocus();
  });

  it('좌우 방향키로 비활성 탭을 건너뛰며 선택하고 끝에서 돌아온다', async () => {
    renderTabs();
    await userEvent.tab();

    await userEvent.keyboard('{ArrowRight}');
    expect(tab('Preview')).toHaveFocus();
    expectSelected('Preview');

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(tab('Write')).toHaveFocus();
    expectSelected('Write');

    await userEvent.keyboard('{ArrowLeft}');
    expect(tab('History')).toHaveFocus();
    expectSelected('History');
  });

  it('Home과 End로 처음과 마지막 탭을 선택한다', async () => {
    renderTabs();
    await userEvent.tab();

    await userEvent.keyboard('{End}');
    expect(tab('History')).toHaveFocus();
    expectSelected('History');

    await userEvent.keyboard('{Home}');
    expect(tab('Write')).toHaveFocus();
    expectSelected('Write');
  });

  it('Alt·Ctrl·Meta와 함께 누른 방향키는 무시한다', async () => {
    renderTabs();
    await userEvent.tab();

    await userEvent.keyboard('{Alt>}{ArrowRight}{/Alt}');
    await userEvent.keyboard('{Control>}{ArrowRight}{/Control}');
    await userEvent.keyboard('{Meta>}{ArrowRight}{/Meta}');

    expectSelected('Write');
  });

  it('onKeyDown에서 preventDefault하면 이동하지 않는다', async () => {
    renderTabs({ onKeyDown: (event) => event.preventDefault() });
    await userEvent.tab();

    await userEvent.keyboard('{ArrowRight}');

    expectSelected('Write');
  });

  it('variant에 맞는 클래스를 붙이고 기본은 underline이다', () => {
    const { unmount } = renderTabs();
    expect(screen.getByRole('tablist')).toHaveClass(
      styles.listVariants.underline,
    );
    expect(tab('Write')).toHaveClass(styles.tabVariants.underline);
    unmount();

    renderTabs({ variant: 'border' });
    expect(screen.getByRole('tablist')).toHaveClass(styles.listVariants.border);
    expect(tab('Write')).toHaveClass(styles.tabVariants.border);
  });

  it('className은 기본 클래스에 덧붙이고 버튼은 form을 제출하지 않는다', () => {
    render(
      <Tabs.Root defaultValue="a" className="root">
        <Tabs.List className="list">
          <Tabs.Tab value="a" className="tab">
            A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a" className="panel">
          a
        </Tabs.Panel>
      </Tabs.Root>,
    );

    expect(screen.getByRole('tablist').parentElement).toHaveClass('root');
    expect(screen.getByRole('tablist')).toHaveClass(
      styles.listVariants.underline,
      'list',
    );
    expect(tab('A')).toHaveClass(styles.tabVariants.underline, 'tab');
    expect(screen.getByRole('tabpanel')).toHaveClass(styles.panel, 'panel');
    expect(tab('A')).toHaveAttribute('type', 'button');
  });
});

describe('Tabs 선택 표시', () => {
  const layout: Record<string, [left: number, width: number]> = {
    A: [0, 40],
    B: [56, 80],
  };

  const mockLayout = () => {
    ['offsetLeft', 'offsetWidth'].forEach((property, index) => {
      Object.defineProperty(HTMLButtonElement.prototype, property, {
        configurable: true,
        get(this: HTMLButtonElement) {
          return layout[this.textContent!][index];
        },
      });
    });
  };

  afterEach(() => {
    Reflect.deleteProperty(HTMLButtonElement.prototype, 'offsetLeft');
    Reflect.deleteProperty(HTMLButtonElement.prototype, 'offsetWidth');
    vi.unstubAllGlobals();
  });

  const renderAB = (variant?: TabsVariant, defaultValue = 'a') => {
    render(
      <Tabs.Root defaultValue={defaultValue} variant={variant}>
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    );
    const list = screen.getByRole('tablist');
    return { list, indicator: list.lastElementChild as HTMLElement };
  };

  it('선택한 탭의 위치와 폭을 따라간다', async () => {
    mockLayout();
    const { list, indicator } = renderAB('border');

    expect(indicator).toHaveClass(styles.indicatorVariants.border);
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
    expect(indicator).toHaveStyle({ left: '0px', width: '40px' });
    expect(indicator).not.toHaveAttribute('data-ready');
    expect(list).toHaveAttribute('data-indicator');

    await userEvent.click(tab('B'));

    expect(indicator).toHaveStyle({ left: '56px', width: '80px' });
    expect(indicator).toHaveAttribute('data-ready');
  });

  it('탭 크기가 바뀌면 다시 잰다', () => {
    const observers: (() => void)[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          observers.push(callback);
        }
        observe() {}
        disconnect() {}
      },
    );
    mockLayout();
    const { indicator } = renderAB();

    layout.A = [0, 64];
    observers.at(-1)!();

    expect(indicator).toHaveStyle({ width: '64px' });
    layout.A = [0, 40];
  });

  it('잴 수 없거나 선택된 탭이 없으면 탭의 고정 스타일을 남긴다', () => {
    mockLayout();
    const { list } = renderAB('underline', 'none');

    expect(list).not.toHaveAttribute('data-indicator');
  });
});
