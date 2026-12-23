import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Card } from './card';
import * as styles from './card.css';
import { typographyVariants } from '../typography/typography.css';

describe('Card', () => {
  it('Root는 기본이 vertical이고 className과 div 속성, ref를 받는다', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Card.Root ref={ref} data-testid="card" className="extra" id="intro">
        내용
      </Card.Root>,
    );

    const card = screen.getByTestId('card');
    expect(card).toHaveClass(styles.rootDirections.vertical, 'extra');
    expect(card).toHaveAttribute('id', 'intro');
    expect(card).toHaveTextContent('내용');
    expect(ref.current).toBe(card);
  });

  it('direction에 맞는 클래스를 붙이고 속성으로 넘기지 않는다', () => {
    render(<Card.Root data-testid="card" direction="horizontal" />);

    const card = screen.getByTestId('card');
    expect(card).toHaveClass(styles.rootDirections.horizontal);
    expect(card).not.toHaveClass(styles.rootDirections.vertical);
    expect(card).not.toHaveAttribute('direction');
  });

  it('Title은 h2 제목에 Typography 스타일과 카드 스타일을 함께 쓴다', () => {
    render(
      <Card.Content>
        <Card.Title className="extra">제목</Card.Title>
      </Card.Content>,
    );

    const title = screen.getByRole('heading', { level: 2, name: '제목' });
    expect(title).toHaveClass(typographyVariants.h5, styles.title, 'extra');
  });

  it('Title은 as로 제목 단계를 바꿔도 스타일은 그대로다', () => {
    render(<Card.Title as="h3">제목</Card.Title>);

    const title = screen.getByRole('heading', { level: 3, name: '제목' });
    expect(title).toHaveClass(typographyVariants.h5, styles.title);
  });

  it('Description은 Typography 문단에 카드 스타일을 함께 쓴다', () => {
    render(<Card.Description className="extra">설명</Card.Description>);

    const description = screen.getByText('설명');
    expect(description.tagName).toBe('P');
    expect(description).toHaveClass(
      typographyVariants.p,
      styles.description,
      'extra',
    );
  });

  it('Thumbnail은 기본 alt가 비어 있고 src가 없으면 fallbackSrc를 쓴다', () => {
    render(
      <Card.Thumbnail data-testid="image" src={null} fallbackSrc="/no.png" />,
    );

    const image = screen.getByTestId('image');
    expect(image).toHaveAttribute('alt', '');
    expect(image).toHaveAttribute('src', '/no.png');
    expect(image).toHaveClass(styles.thumbnail);
  });

  it('Thumbnail은 이미지가 깨지면 fallbackSrc로 바꾸고 onError도 부른다', () => {
    const onError = vi.fn();
    render(
      <Card.Thumbnail
        data-testid="image"
        src="/broken.png"
        fallbackSrc="/no.png"
        onError={onError}
      />,
    );

    const image = screen.getByTestId('image');
    fireEvent.error(image);

    expect(image).toHaveAttribute('src', '/no.png');
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it('Thumbnail은 fallbackSrc가 없으면 깨져도 src를 바꾸지 않는다', () => {
    render(<Card.Thumbnail data-testid="image" src="/broken.png" />);

    const image = screen.getByTestId('image');
    fireEvent.error(image);

    expect(image).toHaveAttribute('src', '/broken.png');
  });

  it('Footer와 Actions는 클래스를 붙이고 Actions는 오른쪽 정렬 클래스를 더한다', () => {
    render(
      <>
        <Card.Footer data-testid="footer">메타</Card.Footer>
        <Card.Actions data-testid="actions">
          <button type="button">수정</button>
        </Card.Actions>
      </>,
    );

    expect(screen.getByTestId('footer')).toHaveClass(styles.footer);
    expect(screen.getByTestId('footer')).not.toHaveClass(styles.actions);
    expect(screen.getByTestId('actions')).toHaveClass(
      styles.footer,
      styles.actions,
    );
  });
});
