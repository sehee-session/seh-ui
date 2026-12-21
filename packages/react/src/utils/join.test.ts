import { describe, expect, it } from 'vitest';
import { join } from './join';

describe('join', () => {
  it('클래스 이름을 공백으로 합친다', () => {
    expect(join('a', 'b', 'c')).toBe('a b c');
  });

  it('undefined, null, false, 빈 문자열은 건너뛴다', () => {
    expect(join('a', undefined, null, false, '', 'b')).toBe('a b');
  });

  it('값이 하나도 없으면 빈 문자열을 반환한다', () => {
    expect(join()).toBe('');
    expect(join(undefined, false)).toBe('');
  });
});
