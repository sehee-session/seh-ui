import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './avatar';
import * as styles from './avatar.css';

const getImage = () => screen.getByRole('img').querySelector('img');

describe('Avatar', () => {
  it('src가 있으면 이미지를 보여주고 이름을 접근성 이름으로 쓴다', () => {
    render(<Avatar name="희희" src="/me.png" />);

    const avatar = screen.getByRole('img', { name: '희희' });
    expect(getImage()).toHaveAttribute('src', '/me.png');
    expect(getImage()).toHaveAttribute('alt', '');
    expect(avatar).toHaveTextContent('');
  });

  it.each([
    ['희희', '희'],
    ['sehee', 'S'],
    ['  kim', 'K'],
    ['희'.normalize('NFD'), '희'],
    ['🐰토끼', '🐰'],
    ['🇰🇷한국', '🇰🇷'],
    ['👍🏽좋아요', '👍🏽'],
    ['👨‍👩‍👧가족', '👨‍👩‍👧'],
  ])('src가 없으면 %s의 첫 글자를 보여준다', (name, initial) => {
    render(<Avatar name={name} />);

    expect(screen.getByRole('img').textContent).toBe(initial);
    expect(getImage()).toBeNull();
  });

  it.each([null, ''])('src가 %j이면 이니셜을 보여준다', (src) => {
    render(<Avatar name="희희" src={src} />);

    expect(screen.getByRole('img').textContent).toBe('희');
    expect(getImage()).toBeNull();
  });

  it('이미지가 깨지면 이니셜로 바꾸고, src가 바뀌면 다시 이미지를 시도한다', () => {
    const { rerender } = render(<Avatar name="희희" src="/broken.png" />);
    fireEvent.error(getImage()!);

    expect(getImage()).toBeNull();
    expect(screen.getByRole('img', { name: '희희' }).textContent).toBe('희');

    rerender(<Avatar name="희희" src="/next.png" />);
    expect(getImage()).toHaveAttribute('src', '/next.png');
  });

  it('size에 맞는 클래스를 붙이고 기본은 md다', () => {
    const { rerender } = render(<Avatar name="희희" />);
    expect(screen.getByRole('img')).toHaveClass(styles.avatarSizes.md);

    rerender(<Avatar name="희희" size="lg" />);
    expect(screen.getByRole('img')).toHaveClass(styles.avatarSizes.lg);
    expect(screen.getByRole('img')).not.toHaveAttribute('size');
  });

  it('className, span 속성, ref를 받고 aria-label을 바꿀 수 있다', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Avatar
        ref={ref}
        name="희희"
        className="extra"
        id="author"
        aria-label="작성자 희희"
      />,
    );

    const avatar = screen.getByRole('img', { name: '작성자 희희' });
    expect(avatar).toHaveClass(styles.avatarSizes.md, 'extra');
    expect(avatar).toHaveAttribute('id', 'author');
    expect(ref.current).toBe(avatar);
  });
});
