import { expect, test } from 'vitest';

import { nested } from './nested';

test('안쪽 radius는 바깥 radius에서 padding을 뺀 값이다', () => {
  expect(nested({ radius: 'lg', padding: 'xs' })).toEqual({
    outer: {
      borderRadius: 'var(--seh-ui-radius-lg)',
      padding: 'var(--seh-ui-spacing-xs)',
    },
    inner: {
      borderRadius:
        'max(0px, calc(var(--seh-ui-radius-lg) - var(--seh-ui-spacing-xs)))',
    },
  });
});

test('테두리가 있으면 테두리 두께도 뺀다', () => {
  const { outer, inner } = nested({
    radius: 'lg',
    padding: 'xs',
    border: '1px',
  });

  expect(outer).toMatchObject({ borderWidth: '1px' });
  expect(inner.borderRadius).toBe(
    'max(0px, calc(var(--seh-ui-radius-lg) - var(--seh-ui-spacing-xs) - 1px))',
  );
});
