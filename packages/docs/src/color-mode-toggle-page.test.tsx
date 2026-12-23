import { fireEvent, screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { meta } from './examples/color-mode-toggle';
import {
  expectNoAxeViolations,
  keyboardTable,
  openPage,
  openTab,
  rowNames,
} from './page-test-utils';

beforeEach(() => {
  window.location.hash = '';
});

const preview = () =>
  screen
    .getByRole('region', { name: '미리보기' })
    .querySelector<HTMLElement>('.docs-preview')!;

const triggers = () =>
  within(preview()).getAllByRole('combobox', { name: '색상 모드' });

const press = (key: string) =>
  fireEvent.keyDown(document.activeElement as Element, { key });

const active = () =>
  document.getElementById(
    document.activeElement?.getAttribute('aria-activedescendant') ?? '',
  )?.textContent;

test('color-mode-toggle 페이지가 라우팅으로 열리고 빈 칸이 없다', () => {
  openPage('color-mode-toggle');
  expect(
    screen.getByRole('heading', { level: 1, name: 'color-mode-toggle' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('아직 작성하지 않았어요.')).toBeNull();
});

test('props 표가 컴포넌트가 다루는 props를 순서대로 적고 키보드 표가 있다', () => {
  openPage('color-mode-toggle');
  const table = screen.getByRole('table', { name: 'props' });
  expect(rowNames(table)).toEqual([
    'mode',
    'onModeChange',
    'size',
    'lightIcon',
    'darkIcon',
    'systemIcon',
    'disabled',
    'aria-describedby',
    'className',
  ]);
  expect(within(table).getByRole('row', { name: /^size/ })).toHaveTextContent(
    "'sm' | 'md' | 'lg'",
  );
  expect(rowNames(keyboardTable())).toEqual(
    meta.keyTable?.map(({ keys }) => keys),
  );
});

test('미리보기의 버튼 셋은 이름이 색상 모드이고 지금 모드를 설명으로 읽는다', () => {
  openPage('color-mode-toggle');
  expect(triggers()).toHaveLength(3);
  triggers().forEach((trigger) => {
    expect(trigger).toHaveAccessibleDescription('라이트');
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});

test('키보드 표의 키가 실제로 목록을 열고 강조를 옮기고 값을 고른다', () => {
  openPage('color-mode-toggle');
  triggers()[0].focus();

  press('Enter');
  expect(screen.getByRole('listbox')).toBeInTheDocument();
  expect(triggers()[0]).toHaveAttribute('aria-expanded', 'true');
  expect(document.activeElement).toBe(triggers()[0]);
  expect(
    screen.getAllByRole('option').map((option) => option.textContent),
  ).toEqual(['라이트', '다크', '기기 설정']);
  expect(active()).toBe('라이트');

  press('ArrowDown');
  expect(active()).toBe('다크');
  press('End');
  expect(active()).toBe('기기 설정');
  press('Home');
  expect(active()).toBe('라이트');
  press('ArrowUp');
  expect(active()).toBe('라이트');

  press('Escape');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(within(preview()).getByText('light')).toBeInTheDocument();

  press('ArrowUp');
  expect(screen.getByRole('listbox')).toBeInTheDocument();
  press('Tab');
  expect(screen.queryByRole('listbox')).toBeNull();

  press(' ');
  press('ArrowDown');
  press(' ');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(within(preview()).getByText('dark')).toBeInTheDocument();
  triggers().forEach((trigger) =>
    expect(trigger).toHaveAccessibleDescription('다크'),
  );
});

test('접근성 항목마다 확인 수준이 있고 세 영역이 모두 채워져 있다', () => {
  expect(meta.a11y?.keyboard?.length).toBeGreaterThan(0);
  expect(meta.a11y?.screenReader?.length).toBeGreaterThan(0);
  expect(meta.a11y?.contrast?.length).toBeGreaterThan(0);
  Object.values(meta.a11y ?? {})
    .flat()
    .forEach(({ level }) =>
      expect(['auto', 'manual', 'none']).toContain(level),
    );
  openPage('color-mode-toggle');
  openTab('접근성');
  expect(screen.getAllByText('미확인').length).toBeGreaterThan(0);
  expect(screen.getAllByText('직접 확인').length).toBeGreaterThan(0);
});

test('color-mode-toggle 페이지는 라이트·다크 모두 axe 위반이 없다', async () => {
  openPage('color-mode-toggle');
  await expectNoAxeViolations();
});
