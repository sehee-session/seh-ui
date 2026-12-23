import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Field, Input, Textarea } from '../index';

const renderField = (props: { invalid?: boolean; disabled?: boolean } = {}) =>
  render(
    <Field.Root {...props}>
      <Field.Label>이메일</Field.Label>
      <Field.Control>
        <Input />
      </Field.Control>
      <Field.Description>로그인에 쓰는 주소</Field.Description>
      <Field.Error>올바른 주소가 아닙니다</Field.Error>
    </Field.Root>,
  );

describe('Field', () => {
  it('라벨을 컨트롤과 연결한다', () => {
    renderField();

    expect(screen.getByLabelText('이메일')).toBe(screen.getByRole('textbox'));
  });

  it('도움말을 aria-describedby로 연결한다', () => {
    renderField();

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      '로그인에 쓰는 주소',
    );
  });

  it('invalid가 아니면 에러 문구를 그리지 않고 aria-invalid도 없다', () => {
    renderField();

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it('invalid가 아니면 존재하지 않는 에러 id를 가리키지 않는다', () => {
    renderField();

    expect(
      screen.getByRole('textbox').getAttribute('aria-describedby'),
    ).not.toMatch(/error/);
  });

  it('invalid면 에러 문구를 alert로 보여주고 컨트롤에 연결한다', () => {
    renderField({ invalid: true });

    expect(screen.getByRole('alert')).toHaveTextContent(
      '올바른 주소가 아닙니다',
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      '로그인에 쓰는 주소 올바른 주소가 아닙니다',
    );
  });

  it('도움말이 없으면 aria-describedby를 붙이지 않는다', () => {
    render(
      <Field.Root>
        <Field.Label>이름</Field.Label>
        <Field.Control>
          <Input />
        </Field.Control>
      </Field.Root>,
    );

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby');
  });

  it('컨트롤이 가진 aria-describedby를 지우지 않는다', () => {
    render(
      <>
        <p id="extra">추가 안내</p>
        <Field.Root>
          <Field.Control>
            <Input aria-describedby="extra" />
          </Field.Control>
          <Field.Description>도움말</Field.Description>
        </Field.Root>
      </>,
    );

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(
      '추가 안내 도움말',
    );
  });

  it('disabled면 컨트롤을 비활성화한다', () => {
    renderField({ disabled: true });

    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('Textarea 같은 다른 컨트롤에도 쓸 수 있다', () => {
    render(
      <Field.Root>
        <Field.Label>소개</Field.Label>
        <Field.Control>
          <Textarea />
        </Field.Control>
      </Field.Root>,
    );

    expect(screen.getByLabelText('소개')).toBe(screen.getByRole('textbox'));
  });

  it('사용자가 넘긴 htmlFor·id·role로 Field의 연결이 깨지지 않는다', () => {
    render(
      <Field.Root invalid>
        <Field.Label htmlFor="other">이메일</Field.Label>
        <Field.Control>
          <Input />
        </Field.Control>
        <Field.Description id="other-desc">
          로그인에 쓰는 주소
        </Field.Description>
        <Field.Error id="other-error" role="status">
          올바른 주소가 아닙니다
        </Field.Error>
      </Field.Root>,
    );

    const input = screen.getByRole('textbox');
    expect(screen.getByLabelText('이메일')).toBe(input);
    expect(input).toHaveAccessibleDescription(
      '로그인에 쓰는 주소 올바른 주소가 아닙니다',
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      '올바른 주소가 아닙니다',
    );
  });

  it('Root 밖에서 쓰면 에러를 던진다', () => {
    const spy = console.error;
    console.error = () => {};
    expect(() => render(<Field.Label>이름</Field.Label>)).toThrow(
      'Field.Root 안에서 사용해야 합니다.',
    );
    console.error = spy;
  });

  it('Root가 ref와 className을 받는다', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Field.Root ref={ref} className="extra" data-testid="root" />);

    expect(ref.current).toBe(screen.getByTestId('root'));
    expect(ref.current).toHaveClass('extra');
  });
});
