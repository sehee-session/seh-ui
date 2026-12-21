import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ReactNode, type SubmitEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Button, buttonClassName } from './button';
import * as styles from './button.css';

const renderInForm = (button: ReactNode) => {
  const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault());
  render(<form onSubmit={onSubmit}>{button}</form>);
  return onSubmit;
};

describe('Button', () => {
  it('type을 주지 않으면 form을 제출하지 않는다', async () => {
    const onSubmit = renderInForm(<Button>취소</Button>);

    await userEvent.click(screen.getByRole('button', { name: '취소' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('type="submit"이면 form을 제출한다', async () => {
    const onSubmit = renderInForm(<Button type="submit">저장</Button>);

    await userEvent.click(screen.getByRole('button', { name: '저장' }));

    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('기본은 primary·md이고 className을 함께 붙인다', () => {
    render(<Button className="extra">저장</Button>);

    expect(screen.getByRole('button', { name: '저장' })).toHaveClass(
      styles.buttonVariants.primary,
      styles.buttonSizes.md,
      'extra',
    );
  });

  it('variant와 size에 맞는 클래스를 붙인다', () => {
    render(
      <Button variant="danger" size="sm">
        삭제
      </Button>,
    );

    const button = screen.getByRole('button', { name: '삭제' });
    expect(button).toHaveClass(
      styles.buttonVariants.danger,
      styles.buttonSizes.sm,
    );
    expect(button).not.toHaveAttribute('variant');
    expect(button).not.toHaveAttribute('size');
  });

  it('neutral variant는 고유한 클래스를 붙인다', () => {
    render(<Button variant="neutral">임시 저장</Button>);

    const { neutral, primary, secondary } = styles.buttonVariants;
    expect(neutral).toBeDefined();
    expect([primary, secondary]).not.toContain(neutral);
    expect(screen.getByRole('button', { name: '임시 저장' })).toHaveClass(
      neutral,
    );
  });

  it('disabled면 눌러도 동작하지 않는다', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        저장
      </Button>,
    );

    await userEvent.click(screen.getByRole('button', { name: '저장' }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it('ref로 button 요소를 받는다', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>저장</Button>);

    expect(ref.current).toBe(screen.getByRole('button', { name: '저장' }));
  });
});

describe('buttonClassName', () => {
  it('링크에 Button과 같은 클래스를 붙일 수 있다', () => {
    render(
      <>
        <Button variant="icon" size="lg" aria-label="버튼">
          +
        </Button>
        <a
          href="/write"
          className={buttonClassName({ variant: 'icon', size: 'lg' })}
        >
          링크
        </a>
      </>,
    );

    expect(screen.getByRole('link', { name: '링크' }).className).toBe(
      screen.getByRole('button', { name: '버튼' }).className,
    );
  });
});
