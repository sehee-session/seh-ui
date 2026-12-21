import { Field, Input, Textarea, vars } from '@seh-ui/react';
import { type CSSProperties, useState } from 'react';

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.lg,
  maxWidth: '24rem',
};

const FieldExample = () => {
  const [email, setEmail] = useState('');
  const invalid = email !== '' && !email.includes('@');

  return (
    <div style={column}>
      <Field.Root invalid={invalid}>
        <Field.Label>이메일</Field.Label>
        <Field.Control>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field.Control>
        <Field.Description>로그인에 쓰는 주소입니다.</Field.Description>
        <Field.Error>올바른 주소가 아닙니다.</Field.Error>
      </Field.Root>
      <Field.Root>
        <Field.Label>소개</Field.Label>
        <Field.Control>
          <Textarea />
        </Field.Control>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>비활성</Field.Label>
        <Field.Control>
          <Input />
        </Field.Control>
      </Field.Root>
    </div>
  );
};

export default FieldExample;
