import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './select';

const items = [
  { value: 'apple', label: '사과' },
  { value: 'pear', label: '배' },
  { value: 'grape', label: '포도' },
  { value: 'peach', label: '복숭아' },
];

type Options = {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
};

const renderSelect = ({
  value,
  defaultValue,
  onValueChange = vi.fn(),
  placeholder,
  disabled,
}: Options = {}) => {
  const children = (
    <>
      <Select.Label>과일</Select.Label>
      <Select.Trigger placeholder={placeholder} />
      <Select.Popup>
        {items.map((item) => (
          <Select.Item
            key={item.value}
            value={item.value}
            disabled={item.value === 'grape'}
          >
            {item.label}
          </Select.Item>
        ))}
      </Select.Popup>
    </>
  );

  return render(
    <>
      {value === undefined ? (
        <Select.Root
          items={items}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          disabled={disabled}
        >
          {children}
        </Select.Root>
      ) : (
        <Select.Root
          items={items}
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
        >
          {children}
        </Select.Root>
      )}
      <button type="button">바깥</button>
    </>,
  );
};

const trigger = () => screen.getByRole('combobox', { name: '과일' });

const option = (name: string) => screen.getByRole('option', { name });

const expectHighlighted = (name: string) => {
  expect(trigger()).toHaveAttribute('aria-activedescendant', option(name).id);
  expect(option(name)).toHaveAttribute('data-highlighted');
};

const expectClosed = () => {
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  expect(trigger()).not.toHaveAttribute('aria-activedescendant');
};

const focusTrigger = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.tab();
  expect(trigger()).toHaveFocus();
};

describe('Select', () => {
  it('Label이 버튼 이름이 되고, 버튼에는 고른 값의 이름이 보인다', () => {
    renderSelect({ value: 'pear' });

    expect(trigger()).toHaveTextContent('배');
  });

  it('고른 값이 없으면 placeholder를 보여주고, 고르면 값의 이름을 보여준다', async () => {
    const user = userEvent.setup();
    renderSelect({ placeholder: '과일 선택' });

    expect(screen.getByText('과일 선택')).toHaveAttribute('data-placeholder');

    await user.click(trigger());
    await user.click(option('배'));

    expect(trigger()).toHaveTextContent('배');
    expect(trigger()).not.toHaveTextContent('과일 선택');
  });

  it('열면 listbox가 나오고 고른 항목이 선택·강조 상태다', async () => {
    const user = userEvent.setup();
    renderSelect({ value: 'pear' });
    expectClosed();

    await user.click(trigger());

    const listbox = screen.getByRole('listbox', { name: '과일' });
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-controls', listbox.id);
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual([
      '사과',
      '배',
      '포도',
      '복숭아',
    ]);
    expect(option('배')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('option', { selected: true })).toHaveLength(1);
    expectHighlighted('배');
  });

  it('항목을 누르면 값을 알리고 닫으며, 포커스는 버튼에 남는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ value: 'apple', onValueChange });

    await user.click(trigger());
    await user.click(option('배'));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('pear');
    expectClosed();
    expect(trigger()).toHaveFocus();
  });

  it('이미 고른 값을 다시 고르면 알리지 않는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ value: 'apple', onValueChange });

    await user.click(trigger());
    await user.click(option('사과'));

    expect(onValueChange).not.toHaveBeenCalled();
    expectClosed();
  });

  it('value가 null인 항목으로 선택을 비울 수 있다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select.Root items={items} value="pear" onValueChange={onValueChange}>
        <Select.Trigger aria-label="과일" />
        <Select.Popup>
          <Select.Item value={null}>선택 안 함</Select.Item>
        </Select.Popup>
      </Select.Root>,
    );

    await user.click(trigger());
    await user.click(option('선택 안 함'));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(null);
  });

  it.each(['{Enter}', ' ', '{ArrowDown}', '{ArrowUp}'])(
    '닫힌 상태에서 %s 키로 연다',
    async (key) => {
      const user = userEvent.setup();
      renderSelect({ value: 'pear' });
      await focusTrigger(user);

      await user.keyboard(key);

      expectHighlighted('배');
    },
  );

  it('Home과 End로 열면 처음과 끝 항목을 강조한다', async () => {
    const user = userEvent.setup();
    renderSelect({ value: 'pear' });
    await focusTrigger(user);

    await user.keyboard('{End}');
    expectHighlighted('복숭아');

    await user.keyboard('{Escape}{Home}');
    expectHighlighted('사과');
  });

  it('방향키, Home, End로 이동하고 비활성 항목은 건너뛰며 끝에서 멈춘다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ value: 'apple', onValueChange });
    await focusTrigger(user);
    await user.keyboard('{Enter}');

    await user.keyboard('{ArrowUp}');
    expectHighlighted('사과');
    await user.keyboard('{ArrowDown}');
    expectHighlighted('배');
    await user.keyboard('{ArrowDown}');
    expectHighlighted('복숭아');
    await user.keyboard('{ArrowDown}');
    expectHighlighted('복숭아');
    await user.keyboard('{Home}');
    expectHighlighted('사과');
    await user.keyboard('{End}');
    expectHighlighted('복숭아');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it.each(['{Enter}', ' ', '{Alt>}{ArrowUp}{/Alt}'])(
    '열린 상태에서 %s 키로 고르고 닫는다',
    async (key) => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      renderSelect({ value: 'apple', onValueChange });
      await focusTrigger(user);
      await user.keyboard('{Enter}{ArrowDown}');

      await user.keyboard(key);

      expect(onValueChange).toHaveBeenCalledExactlyOnceWith('pear');
      expectClosed();
    },
  );

  it('Esc는 값을 바꾸지 않고 닫으며 바깥으로 전파하지 않는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <div onKeyDown={(event) => onKeyDown(event.key)}>
        <Select.Root items={items} value="apple" onValueChange={onValueChange}>
          <Select.Trigger aria-label="과일" />
          <Select.Popup>
            <Select.Item value="pear">배</Select.Item>
          </Select.Popup>
        </Select.Root>
      </div>,
    );
    await focusTrigger(user);
    await user.keyboard('{Enter}');
    onKeyDown.mockClear();

    await user.keyboard('{Escape}');

    expectClosed();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(onKeyDown).not.toHaveBeenCalled();

    await user.keyboard('{Escape}');
    expect(onKeyDown).toHaveBeenCalledWith('Escape');
  });

  it('Tab은 값을 바꾸지 않고 닫으며 다음 요소로 넘어간다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ value: 'apple', onValueChange });
    await focusTrigger(user);
    await user.keyboard('{Enter}{ArrowDown}');

    await user.tab();

    expectClosed();
    expect(screen.getByRole('button', { name: '바깥' })).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('바깥을 누르면 닫는다', async () => {
    const user = userEvent.setup();
    renderSelect();
    await user.click(trigger());

    fireEvent.pointerDown(document.body);

    expectClosed();
  });

  it('버튼을 다시 누르면 닫는다', async () => {
    const user = userEvent.setup();
    renderSelect();

    await user.click(trigger());
    await user.click(trigger());

    expectClosed();
  });

  it('목록을 눌러도 버튼이 포커스를 잃지 않는다', async () => {
    const user = userEvent.setup();
    renderSelect();
    await user.click(trigger());

    await user.click(screen.getByRole('listbox'));

    expect(trigger()).toHaveFocus();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('비활성 항목은 눌러도 고르지 않는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ onValueChange });
    await user.click(trigger());

    await user.click(option('포도'));

    expect(option('포도')).toHaveAttribute('aria-disabled', 'true');
    expect(option('포도')).not.toHaveAttribute('data-highlighted');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('마우스를 올린 항목이 강조되고 Enter로 고른다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderSelect({ onValueChange });
    await user.click(trigger());

    await user.hover(option('복숭아'));
    expectHighlighted('복숭아');
    await user.keyboard('{Enter}');

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('peach');
  });

  it('글자를 치면 열면서 그 글자로 시작하는 항목을 강조한다', async () => {
    const user = userEvent.setup();
    renderSelect({ value: 'apple' });
    await focusTrigger(user);

    await user.keyboard('복');

    expectHighlighted('복숭아');
  });

  it('초성을 반복해 치면 같은 초성의 항목을 차례로 돈다', async () => {
    const user = userEvent.setup();
    renderSelect({ value: 'apple' });
    await focusTrigger(user);

    await user.keyboard('ㅂ');
    expectHighlighted('배');
    await user.keyboard('ㅂ');
    expectHighlighted('복숭아');
    await user.keyboard('ㅂ');
    expectHighlighted('배');
  });

  it('이어 친 글자는 합쳐서 찾고, 잠시 뒤에는 새로 찾는다', async () => {
    let now = 0;
    vi.spyOn(Date, 'now').mockImplementation(() => now);
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const cities = [
      { value: 'new-delhi', label: 'New Delhi' },
      { value: 'new-york', label: 'New York' },
      { value: 'paris', label: 'Paris' },
    ];
    render(
      <Select.Root items={cities} onValueChange={onValueChange}>
        <Select.Trigger aria-label="과일" />
        <Select.Popup>
          {cities.map((city) => (
            <Select.Item key={city.value} value={city.value}>
              {city.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>,
    );
    now = 1000;
    await focusTrigger(user);

    await user.keyboard('new y');
    expectHighlighted('New York');
    expect(onValueChange).not.toHaveBeenCalled();

    now = 2000;
    await user.keyboard('p');
    expectHighlighted('Paris');
  });

  it('defaultValue만 주면 스스로 값을 기억한다', async () => {
    const user = userEvent.setup();
    renderSelect({ defaultValue: 'apple' });

    await user.click(trigger());
    await user.click(option('배'));

    expect(trigger()).toHaveTextContent('배');
  });

  it('value를 준 경우에는 부모가 바꾸기 전까지 그대로다', async () => {
    const user = userEvent.setup();
    renderSelect({ value: 'apple' });

    await user.click(trigger());
    await user.click(option('배'));

    expect(trigger()).toHaveTextContent('사과');
  });

  it('disabled면 열리지 않는다', async () => {
    const user = userEvent.setup();
    renderSelect({ disabled: true });

    await user.click(trigger());

    expect(trigger()).toBeDisabled();
    expectClosed();
  });

  it('Label을 누르면 열지 않고 버튼에 포커스만 준다', async () => {
    const user = userEvent.setup();
    renderSelect();

    await user.click(screen.getByText('과일'));

    expect(trigger()).toHaveFocus();
    expectClosed();
  });

  it('아이콘을 바꿀 수 있고 ref는 버튼을 가리킨다', async () => {
    const user = userEvent.setup();
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Select.Root items={items} defaultValue="pear">
        <Select.Trigger ref={ref} aria-label="과일" icon={<i>열기</i>} />
        <Select.Popup>
          <Select.Item value="pear" icon={<i>선택됨</i>}>
            배
          </Select.Item>
        </Select.Popup>
      </Select.Root>,
    );

    await user.click(trigger());

    expect(ref.current).toBe(trigger());
    expect(trigger()).toContainElement(screen.getByText('열기'));
    expect(option('배')).toContainElement(screen.getByText('선택됨'));
  });

  it('Popover API가 있으면 목록을 top layer에 띄운다', async () => {
    const user = userEvent.setup();
    const showPopover = vi.fn();
    HTMLElement.prototype.showPopover = showPopover;
    renderSelect();

    await user.click(trigger());

    const listbox = screen.getByRole('listbox', { hidden: true });
    expect(listbox).toHaveAttribute('popover', 'manual');
    expect(showPopover).toHaveBeenCalledOnce();
    Reflect.deleteProperty(HTMLElement.prototype, 'showPopover');
  });

  it.each([
    { anchorTop: 100, top: '144px', maxHeight: '448px' },
    { anchorTop: 500, top: '296px', maxHeight: '488px' },
  ])(
    '버튼이 $anchorTop px에 있으면 남는 공간 쪽에 목록을 놓는다',
    async ({ anchorTop, top, maxHeight }) => {
      const user = userEvent.setup();
      vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(
        600,
      );
      vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(
        800,
      );
      vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(
        200,
      );
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
        new DOMRect(20, anchorTop, 300, 40),
      );
      renderSelect();

      await user.click(trigger());

      expect(screen.getByRole('listbox')).toHaveStyle({
        top,
        left: '20px',
        minWidth: '300px',
        maxHeight,
      });
    },
  );
});

const MultipleSelect = ({
  defaultValue,
  onValueChange,
}: {
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}) => (
  <Select.Root
    multiple
    items={items}
    defaultValue={defaultValue}
    onValueChange={onValueChange}
  >
    <Select.Label>과일</Select.Label>
    <Select.Trigger placeholder="여러 개 선택" />
    <Select.Popup>
      <Select.Item value={null}>모두 해제</Select.Item>
      {items.map((item) => (
        <Select.Item key={item.value} value={item.value}>
          {item.label}
        </Select.Item>
      ))}
    </Select.Popup>
  </Select.Root>
);

const selectedOptions = () =>
  screen
    .getAllByRole('option', { selected: true })
    .map((element) => element.textContent);

describe('Select multiple', () => {
  it('누를 때마다 더하고 빼며 목록은 열린 채로 둔다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<MultipleSelect onValueChange={onValueChange} />);
    expect(screen.getByText('여러 개 선택')).toHaveAttribute(
      'data-placeholder',
    );

    await user.click(trigger());
    expect(screen.getByRole('listbox')).toHaveAttribute(
      'aria-multiselectable',
      'true',
    );
    await user.click(option('배'));
    await user.click(option('사과'));

    expect(onValueChange).toHaveBeenLastCalledWith(['pear', 'apple']);
    expect(selectedOptions()).toEqual(['사과', '배']);
    expect(trigger()).toHaveTextContent('배, 사과');

    await user.click(option('배'));

    expect(onValueChange).toHaveBeenLastCalledWith(['apple']);
    expect(trigger()).toHaveTextContent('사과');
    expect(trigger()).not.toHaveTextContent('배');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('Enter와 Space로 고르고 Alt+ArrowUp은 고르지 않고 닫는다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <MultipleSelect defaultValue={['pear']} onValueChange={onValueChange} />,
    );
    await focusTrigger(user);

    await user.keyboard('{Enter}');
    expectHighlighted('배');
    await user.keyboard('{ArrowDown}{Enter}{ArrowDown} ');

    expect(onValueChange).toHaveBeenLastCalledWith(['pear', 'grape', 'peach']);
    expectHighlighted('복숭아');

    onValueChange.mockClear();
    await user.keyboard('{Alt>}{ArrowUp}{/Alt}');

    expectClosed();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('value가 null인 항목은 모두 해제한다', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <MultipleSelect
        defaultValue={['pear', 'apple']}
        onValueChange={onValueChange}
      />,
    );
    await user.click(trigger());

    await user.click(option('모두 해제'));
    await user.click(option('모두 해제'));

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
    expect(selectedOptions()).toEqual(['모두 해제']);
    expect(screen.getByText('여러 개 선택')).toBeInTheDocument();
  });
});

describe('Select 리뷰 반영', () => {
  it('닫았다 바로 다시 열면 이전에 친 글자를 이어 붙이지 않는다', async () => {
    const user = userEvent.setup();
    renderSelect();
    await focusTrigger(user);

    await user.keyboard('복');
    expectHighlighted('복숭아');
    fireEvent.pointerDown(document.body);
    expectClosed();
    await user.keyboard('숭');

    expectHighlighted('사과');
  });

  it('Label이 없으면 listbox가 없는 요소를 가리키지 않고 버튼의 이름을 따른다', async () => {
    const user = userEvent.setup();
    render(
      <Select.Root items={items} defaultValue="pear">
        <Select.Trigger aria-label="과일" />
        <Select.Popup>
          <Select.Item value="pear">배</Select.Item>
        </Select.Popup>
      </Select.Root>,
    );

    await user.click(trigger());

    expect(trigger()).toHaveAccessibleName('과일');
    expect(screen.getByRole('listbox')).not.toHaveAttribute('aria-labelledby');
    expect(screen.getByRole('listbox')).toHaveAccessibleName('과일');
  });

  it('Label이 있으면 버튼과 listbox 모두 Label이 이름이다', async () => {
    const user = userEvent.setup();
    renderSelect();

    await user.click(trigger());

    expect(screen.getByRole('listbox')).toHaveAccessibleName('과일');
  });
});
