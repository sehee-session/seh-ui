import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';

import { App } from './app';

let scrollY = 0;

const scrollTo = (next: number) => {
  scrollY = next;
  act(() => {
    window.dispatchEvent(new Event('scroll'));
  });
};

const header = () =>
  screen.getByRole('link', { name: 'seh-ui' }).parentElement!;

const hidden = () =>
  document
    .querySelector<HTMLElement>('.docs-layout')!
    .style.getPropertyValue('--docs-header-hidden');

beforeEach(() => {
  window.location.hash = '';
  scrollY = 0;
  vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => scrollY);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(56);
});

test('스크롤을 내리면 머리글이 숨고 사이드바에 숨은 높이를 알려 준다', async () => {
  render(<App />);
  scrollTo(500);
  expect(header().style.translate).toBe('0px -56px');
  await waitFor(() => expect(hidden()).toBe('56px'));

  scrollTo(400);
  expect(header().style.translate).toBe('');
  await waitFor(() => expect(hidden()).toBe('0px'));
});

test('메뉴를 열어 두면 머리글이 숨지 않는다', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: '메뉴' }));
  scrollTo(500);
  expect(header().style.translate).toBe('');
});
