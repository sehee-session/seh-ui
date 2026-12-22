import { Field, Input, Textarea, vars } from '@seh-ui/react';
import { type ComponentProps, type CSSProperties, useState } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RootProps = ComponentProps<typeof Field.Root>;
type LabelProps = ComponentProps<typeof Field.Label>;
type ControlProps = ComponentProps<typeof Field.Control>;
type DescriptionProps = ComponentProps<typeof Field.Description>;
type ErrorProps = ComponentProps<typeof Field.Error>;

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

export const meta: PageMeta = {
  usage: [
    '<Field.Root> 안에 <Field.Label>, <Field.Control>, <Field.Description>, <Field.Error>를 둡니다. Root가 id를 만들어 서로 이어 줍니다. 사용하는 쪽이 id나 htmlFor를 맞출 필요가 없습니다.',
    'Field.Control은 자식 요소 하나를 복제해 id, aria-describedby, aria-invalid, disabled를 넣어 줍니다. 이 속성을 받는 Input, Textarea 같은 요소와 함께 씁니다.',
    'Root의 invalid를 켜면 Error가 그려지고 Control이 aria-invalid를 켭니다. 꺼져 있으면 Error는 아무것도 그리지 않습니다. 예제의 이메일 입력창은 @가 없는 글자를 치면 invalid가 켜집니다.',
    'Root의 disabled를 켜면 Control이 disabled가 되고 Label 글자가 textDim이 됩니다.',
    'Description은 있으면 항상 aria-describedby에 들어가고 Error는 invalid일 때만 들어갑니다. Control 자식이 이미 가진 aria-describedby는 지우지 않고 앞에 둡니다.',
    '이 컴포넌트는 label과 도움말 글자를 위아래로 쌓는 틀(Root는 세로 flex, 간격 spacing.xs)이고 입력 요소 자체의 모양은 정하지 않습니다.',
  ],
  propTables: [
    {
      title: 'Field.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'invalid',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '켜면 Error를 그리고 Control에 aria-invalid를 넣고 Error를 aria-describedby에 잇습니다.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '켜면 Control에 disabled를 넣고 Label 글자를 textDim으로 바꿉니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Field.Label',
      rows: defineProps<LabelProps>()([
        {
          name: 'htmlFor',
          type: 'string',
          description:
            '받지 않는 것과 같습니다. 넘겨도 Control의 id로 덮어씁니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Field.Control',
      rows: defineProps<ControlProps>()([
        {
          name: 'children',
          type: 'ReactElement',
          description:
            'id, aria-describedby, aria-invalid, disabled를 받는 요소 하나입니다. 요소가 아니면 에러를 던집니다. 필수입니다.',
        },
      ]),
    },
    {
      title: 'Field.Description',
      rows: defineProps<DescriptionProps>()([
        {
          name: 'id',
          type: 'string',
          description:
            '받지 않는 것과 같습니다. 넘겨도 Root가 만든 id로 덮어씁니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
    {
      title: 'Field.Error',
      rows: defineProps<ErrorProps>()([
        {
          name: 'id',
          type: 'string',
          description:
            '받지 않는 것과 같습니다. 넘겨도 Root가 만든 id로 덮어씁니다.',
        },
        {
          name: 'role',
          type: 'string',
          defaultValue: "'alert'",
          description: '일반 p의 속성이지만 넘겨도 role="alert"로 덮어씁니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
  ],
  decisions: [
    'id를 Root에서 useId로 한 번 만들고 context로 Label, Control, Description, Error에 나눠 줍니다. 서버·클라이언트에서 같은 id가 나오고 사용하는 쪽이 id를 쓰지 않아도 됩니다.',
    'Description과 Error는 자기가 그려졌는지를 Root에 알립니다(useLayoutEffect로 hasDescription, hasError를 켭니다). 그래서 없는 요소의 id를 aria-describedby가 가리키지 않습니다. field.test.tsx가 invalid가 아닐 때 error id를 가리키지 않음을 검사합니다.',
    'Error는 invalid일 때만 그리고 role="alert"를 줍니다. 오류가 생기는 순간 보조 기술이 읽도록 한 것으로 보입니다. 같은 이유로 invalid가 켜질 때마다 읽힐 수 있어 입력 중에 계속 바뀌는 검증에 쓰면 시끄러울 수 있다는 점은 추론입니다.',
    '복제 방식(cloneElement)이라 Control 자식은 반드시 요소 하나여야 하고, 자식이 id나 aria-invalid를 받아 input에 전달해야 합니다. Input, Textarea는 그렇게 만들어져 있습니다.',
    'Control이 aria-invalid를 invalid || undefined로 넣기 때문에 Field가 invalid가 아니면 자식이 직접 준 aria-invalid도 지워집니다(개발 환경에서 렌더해 확인). 자식에 aria-invalid를 주고 싶다면 Field.Root의 invalid로 줘야 합니다.',
    'Label, Description, Error의 id와 htmlFor는 사용자가 넘겨도 Root가 만든 값이 이깁니다(field.test.tsx가 검사). 연결이 사용하는 쪽 실수로 깨지지 않게 하려는 것입니다.',
    '색은 semantic 토큰만 씁니다. Label은 text(비활성은 textDim)와 fontWeight.medium, Description은 textDim, Error는 danger이고 모두 fontSize.sm입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Field 자체는 키 처리나 포커스 관리가 없습니다. Label을 누르면 for로 이어진 Control이 포커스를 받는 것은 네이티브 label의 동작입니다. field.test.tsx가 getByLabelText로 연결을 검사하지만 키보드 동작은 눌러 보지 않았습니다.',
        level: 'none',
      },
      {
        text: '포커스 표시는 Control의 자식(Input 등)이 그립니다. Field.Root의 invalid로 오류가 되면 자식이 aria-invalid를 받으므로 Input 페이지에서 확인한 대로 underline 변형은 오류 상태에서 포커스 표시가 보이지 않는 문제를 그대로 가집니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Label은 htmlFor로 Control에 이어져 입력 요소의 이름이 됩니다. Description은 aria-describedby로, invalid일 때 Error도 aria-describedby로 이어집니다. 예제 이메일 입력창은 "로그인에 쓰는 주소입니다."를 설명으로 가집니다. 연결은 field.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 field-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 이메일에 @ 없는 글자를 쳐서 오류가 나타난 뒤의 상태도 검사합니다.',
        level: 'auto',
      },
      {
        text: 'Error는 role="alert"라 나타나는 즉시 읽히도록 만들어져 있습니다. 실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
      {
        text: 'Field.Control은 invalid가 아닐 때 자식이 직접 가진 aria-invalid를 지웁니다. 개발 환경에서 <Field.Root><Field.Control><Input aria-invalid /></Field.Control></Field.Root>를 렌더해 input에 aria-invalid가 없음을 확인했습니다.',
        level: 'manual',
      },
      {
        text: 'Checkbox를 Field.Control에 넣으면 id와 aria-describedby, aria-invalid가 input에 붙음을 개발 환경 렌더로 확인했습니다. Radio, Switch, Select.Trigger와의 조합과 그룹 전체의 오류를 잇는 방법은 확인하지 않았습니다.',
        level: 'manual',
      },
    ],
    contrast: [
      {
        text: 'Label(text)과 도움말(textDim), 오류 글자(danger)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts). bg 위에서 textDim은 라이트 약 5.27:1, 다크 약 5.62:1, danger는 라이트 약 6.07:1, 다크 약 7.03:1입니다(contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: '비활성 Label의 textDim과 컨트롤의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
      {
        text: '오류 상태를 색(danger)만으로 구분하지 않고 오류 문구를 글자로 함께 보여 줍니다.',
        level: 'manual',
      },
    ],
  },
};
