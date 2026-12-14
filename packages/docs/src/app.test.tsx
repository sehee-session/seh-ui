import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import { App } from './app';

test('버튼을 누르면 라이트와 다크가 바뀐다', () => {
  render(<App />);
  expect(document.documentElement.dataset.theme).toBe('light');

  fireEvent.click(screen.getByRole('button', { name: '다크 모드' }));
  expect(document.documentElement.dataset.theme).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: '라이트 모드' }));
  expect(document.documentElement.dataset.theme).toBe('light');
});
