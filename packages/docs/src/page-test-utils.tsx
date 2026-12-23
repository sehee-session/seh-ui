import { act, fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { expect } from 'vitest';

import { App } from './app';

export const openPage = (name: string) => {
  window.location.hash = `#/${name}`;
  return render(<App />);
};

export const openTab = (label: string) =>
  fireEvent.click(
    within(screen.getByRole('tablist', { name: / 문서$/ })).getByRole('tab', {
      name: label,
    }),
  );

export const keyboardTable = () => {
  openTab('접근성');
  return screen.getByRole('table', { name: '키보드 동작' });
};

export const rowNames = (table: HTMLElement) =>
  within(table)
    .getAllByRole('rowheader')
    .map((cell) => cell.textContent);

export const expectNoAxeViolations = async () => {
  for (const theme of ['light', 'dark']) {
    await act(async () => {
      document.documentElement.dataset.theme = theme;
    });
    const result = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(result.violations.map(({ id }) => id)).toEqual([]);
  }
};
