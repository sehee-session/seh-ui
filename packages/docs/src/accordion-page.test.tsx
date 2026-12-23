import { fireEvent, screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/accordion';
import {
  expectNoAxeViolations,
  keyboardTable,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

const press = (key: string) =>
  fireEvent.keyDown(document.activeElement as Element, { key });

beforeEach(() => {
  window.location.hash = '';
});

test('accordion 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('accordion');
  expect(
    screen.getByRole('heading', { level: 1, name: 'accordion' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 Root·Item·Trigger·Panel 순서로 있고 Root는 type 값과 제어 props를 적는다', () => {
  openPage('accordion');
  const root = screen.getByRole('table', { name: 'props: Accordion.Root' });
  expect(rowNames(root)).toEqual([
    'type',
    'defaultValue',
    'value',
    'onValueChange',
    'className',
  ]);
  expect(within(root).getByRole('row', { name: /^type/ })).toHaveTextContent(
    "'single' | 'multiple'",
  );
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Accordion.Item' })),
  ).toEqual(['value', 'disabled', 'className']);
  const trigger = screen.getByRole('table', {
    name: 'props: Accordion.Trigger',
  });
  expect(rowNames(trigger)).toEqual([
    'headingLevel',
    'disabled',
    'onClick',
    'onKeyDown',
    'className',
  ]);
  expect(
    within(trigger).getByRole('row', { name: /^headingLevel/ }),
  ).toHaveTextContent('3');
  expect(
    rowNames(screen.getByRole('table', { name: 'props: Accordion.Panel' })),
  ).toEqual(['className']);
});

test('키보드 동작 표의 키가 실제로 Trigger 사이 포커스를 옮긴다', () => {
  openPage('accordion');
  const table = keyboardTable();
  expect(rowNames(table)).toEqual([
    'Tab',
    'ArrowDown',
    'ArrowUp',
    'Home',
    'End',
    'Alt/Ctrl/Meta + 방향키·Home·End',
    'Enter, Space',
    'ArrowLeft, ArrowRight',
  ]);
  openTab('미리보기');
  const triggers = screen
    .getByRole('region', { name: '미리보기' })
    .querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]');
  const [first, second, third, multiFirst, multiSecond, multiDisabled] =
    triggers;
  expect(multiDisabled).toBeDisabled();

  first.focus();
  press('ArrowDown');
  expect(second).toHaveFocus();
  expect(second).toHaveAttribute('aria-expanded', 'false');
  press('End');
  expect(third).toHaveFocus();
  press('ArrowDown');
  expect(first).toHaveFocus();
  press('ArrowUp');
  expect(third).toHaveFocus();
  press('Home');
  expect(first).toHaveFocus();

  multiSecond.focus();
  press('ArrowDown');
  expect(multiFirst).toHaveFocus();
  press('End');
  expect(multiSecond).toHaveFocus();
});

test('Alt·Ctrl·Meta를 함께 누르거나 좌우 방향키는 포커스를 옮기지 않는다', () => {
  openPage('accordion');
  const [first, second] = screen
    .getByRole('region', { name: '미리보기' })
    .querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]');
  first.focus();
  for (const modifier of ['altKey', 'ctrlKey', 'metaKey']) {
    fireEvent.keyDown(first, { key: 'ArrowDown', [modifier]: true });
    expect(first).toHaveFocus();
  }
  fireEvent.keyDown(first, { key: 'ArrowRight' });
  fireEvent.keyDown(first, { key: 'ArrowLeft' });
  expect(first).toHaveFocus();
  fireEvent.keyDown(first, { key: 'ArrowDown' });
  expect(second).toHaveFocus();
});

test('single 아코디언은 하나만 열고 multiple은 함께 열린다', () => {
  openPage('accordion');
  const [first, second, , multiFirst, multiSecond] = screen
    .getByRole('region', { name: '미리보기' })
    .querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]');
  expect(first).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(second);
  expect(first).toHaveAttribute('aria-expanded', 'false');
  expect(second).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(second);
  expect(second).toHaveAttribute('aria-expanded', 'false');
  expect(multiFirst).toHaveAttribute('aria-expanded', 'true');
  expect(multiSecond).toHaveAttribute('aria-expanded', 'true');
});

test('Trigger는 헤딩 안에 있고 Panel은 Trigger와 서로 이어진 region이다', () => {
  openPage('accordion');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const trigger = within(preview).getByRole('button', {
    name: '하나만 펼치기',
  });
  const heading = trigger.parentElement;
  expect(heading).toHaveAttribute('role', 'heading');
  expect(heading).toHaveAttribute('aria-level', '3');
  const panel = document.getElementById(
    trigger.getAttribute('aria-controls') ?? '',
  );
  expect(panel).toHaveAttribute('role', 'region');
  expect(panel).toHaveAttribute('aria-labelledby', trigger.id);
});

test('미리보기의 Panel 이름이 서로 겹치지 않는다', () => {
  openPage('accordion');
  const preview = screen.getByRole('region', { name: '미리보기' });
  const panels = preview.querySelectorAll('[role="region"][aria-labelledby]');
  const names = [...panels].map(
    (panel) =>
      document.getElementById(panel.getAttribute('aria-labelledby') ?? '')
        ?.textContent,
  );
  expect(names).toHaveLength(6);
  expect(new Set(names).size).toBe(names.length);
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  const items = [
    ...Object.values(meta.a11y ?? {}).flat(),
    ...(meta.keyTable ?? []),
  ];
  items.forEach(({ level }) =>
    expect(['auto', 'manual', 'none']).toContain(level),
  );
  openPage('accordion');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('accordion 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('accordion');
  await expectNoAxeViolations();
});
