import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, expect, test } from 'vitest';

import { App } from './app';
import { openTab } from './page-test-utils';

const goTo = (hash: string) => {
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
};

beforeEach(() => {
  window.location.hash = '';
});

test('버튼을 누르면 라이트와 다크가 바뀐다', () => {
  render(<App />);
  expect(document.documentElement.dataset.theme).toBe('light');

  fireEvent.click(screen.getByRole('button', { name: '다크 모드' }));
  expect(document.documentElement.dataset.theme).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: '라이트 모드' }));
  expect(document.documentElement.dataset.theme).toBe('light');
});

test('예제 목록에서 사이드바 링크를 만든다', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: '문서' });
  const button = within(nav).getByRole('link', { name: 'button' });
  expect(button).toHaveAttribute('href', '#/button');
  expect(within(nav).getByRole('link', { name: 'tabs' })).toBeInTheDocument();
});

test('해시로 페이지가 바뀌고 현재 항목이 표시된다', () => {
  window.location.hash = '#/button';
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'button' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'button' })).toHaveAttribute(
    'aria-current',
    'page',
  );

  goTo('#/tabs');
  expect(
    screen.getByRole('heading', { level: 1, name: 'tabs' }),
  ).toBeInTheDocument();
});

test('없는 경로는 홈으로 보낸다', () => {
  window.location.hash = '#/nope';
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'seh-ui' }),
  ).toBeInTheDocument();
  expect(window.location.hash).toBe('#/');
});

test('페이지 틀에 네 칸이 있다', () => {
  window.location.hash = '#/button';
  render(<App />);
  for (const name of ['미리보기', '소스 코드', '설계 결정']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
  openTab('접근성');
  for (const name of ['접근성', '키보드', '스크린 리더', '색 대비']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('소스 코드 영역은 키보드로 스크롤할 수 있다', () => {
  window.location.hash = '#/button';
  render(<App />);
  const source = screen.getByLabelText('button 소스 코드', { selector: 'pre' });
  expect(source).toHaveAttribute('tabindex', '0');
  expect(source).toHaveTextContent('ButtonExample');
});

test('메뉴 버튼으로 모바일 사이드바를 열고 닫는다', () => {
  render(<App />);
  const menu = screen.getByRole('button', { name: '메뉴' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(menu);
  expect(screen.getByRole('button', { name: '메뉴 닫기' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.getByRole('button', { name: '메뉴' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

test('홈에 소개, 시작하기, 설계 원칙, 컴포넌트 둘러보기가 있다', () => {
  render(<App />);
  for (const name of [
    '시작하기',
    '설계 원칙',
    '색은 scale과 semantic으로 나눈다',
    '접근성을 기본으로 둔다',
    '특정 프레임워크에 묶이지 않는다',
    '컴포넌트 둘러보기',
  ]) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('홈의 컴포넌트 둘러보기 링크가 해당 페이지로 이어진다', () => {
  render(<App />);
  const main = screen.getByRole('main');
  expect(within(main).getByRole('link', { name: 'button' })).toHaveAttribute(
    'href',
    '#/button',
  );
  expect(within(main).getByRole('link', { name: 'tokens' })).toHaveAttribute(
    'href',
    '#/tokens',
  );
});

test('홈의 코드 영역은 키보드로 스크롤할 수 있다', () => {
  render(<App />);
  expect(screen.getByLabelText('사용 예', { selector: 'pre' })).toHaveAttribute(
    'tabindex',
    '0',
  );
});
