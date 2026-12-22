import { act, render, within } from '@testing-library/react';
import axe from 'axe-core';
import { expect } from 'vitest';

import { App } from './app';

export const openPage = (name: string) => {
  window.location.hash = `#/${name}`;
  return render(<App />);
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
