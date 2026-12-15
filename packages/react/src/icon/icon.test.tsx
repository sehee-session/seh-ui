import { render, screen } from '@testing-library/react';
import { type ComponentProps, createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { Button, Icon, type IconName } from '../index';
import * as styles from './icon.css';

const allNames: Record<IconName, true> = {
  close: true,
  sun: true,
  moon: true,
  monitor: true,
  expand: true,
  check: true,
  info: true,
  success: true,
  error: true,
  warning: true,
  prev: true,
  next: true,
  up: true,
  down: true,
  sort: true,
  save: true,
  write: true,
  edit: true,
  delete: true,
  preview: true,
  image: true,
  copy: true,
  copySuccess: true,
  bold: true,
  italic: true,
  lineThrough: true,
  code: true,
  link: true,
  ul: true,
  ol: true,
  table: true,
  settings: true,
  signOut: true,
  withdrawal: true,
  latest: true,
  series: true,
  story: true,
  empty: true,
};

const names = Object.keys(allNames) as IconName[];

const renderIcon = (ui: Parameters<typeof render>[0]) =>
  render(ui).container.querySelector('svg')!;

const Custom = (props: ComponentProps<'svg'>) => (
  <svg data-custom {...props}>
    <path d="M0 0h1" />
  </svg>
);

describe('Icon', () => {
  it.each(names)('%s 아이콘을 글자색으로 그린다', (name) => {
    const svg = renderIcon(<Icon icon={name} />);

    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).not.toBeEmptyDOMElement();
  });

  it('label이 없으면 스크린리더에서 숨긴다', () => {
    const svg = renderIcon(<Icon icon="close" />);

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('role');
  });

  it('label이 있으면 그 이름의 그림으로 알린다', () => {
    render(<Icon icon="error" label="오류" />);

    expect(screen.getByRole('img', { name: '오류' })).not.toHaveAttribute(
      'aria-hidden',
    );
  });

  it('버튼 안의 아이콘은 버튼 이름에 섞이지 않는다', () => {
    render(
      <Button>
        <Icon icon="check" />
        저장
      </Button>,
    );

    expect(screen.getByRole('button', { name: '저장' })).toBeInTheDocument();
  });

  it('기본 크기는 md이고 className을 함께 붙인다', () => {
    const svg = renderIcon(<Icon icon="close" className="extra" />);

    expect(svg).toHaveClass(styles.iconSizes.md, 'extra');
  });

  it('size에 맞는 클래스를 붙인다', () => {
    const svg = renderIcon(<Icon icon="close" size="lg" />);

    expect(svg).toHaveClass(styles.iconSizes.lg);
    expect(svg).not.toHaveAttribute('size');
  });

  it('다른 아이콘을 넘기면 같은 크기와 접근성 설정으로 그린다', () => {
    const svg = renderIcon(<Icon icon={Custom} size="sm" />);

    expect(svg).toHaveAttribute('data-custom');
    expect(svg).toHaveClass(styles.iconSizes.sm);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).not.toHaveAttribute('viewBox');
  });

  it('다른 아이콘에도 label을 붙인다', () => {
    render(<Icon icon={Custom} label="하트" />);

    expect(screen.getByRole('img', { name: '하트' })).toHaveAttribute(
      'data-custom',
    );
  });

  it('ref로 svg 요소를 받는다', () => {
    const ref = createRef<SVGSVGElement>();
    const svg = renderIcon(<Icon icon="close" ref={ref} />);

    expect(ref.current).toBe(svg);
  });
});
