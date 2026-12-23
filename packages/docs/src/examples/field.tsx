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
        <Field.Description>로그인에 쓰는 주소예요.</Field.Description>
        <Field.Error>올바른 주소가 아니에요.</Field.Error>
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
  propTables: [
    {
      title: 'Field.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'invalid',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '켜면 Error를 그리고 Control에 aria-invalid를 넣고 Error를 aria-describedby에 이어요.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description:
            '켜면 Control에 disabled를 넣고 Label 글자를 textDim으로 바꿔요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
    {
      title: 'Field.Label',
      rows: defineProps<LabelProps>()([
        {
          name: 'htmlFor',
          type: 'string',
          description: '받지 않는 것과 같아요. 넘겨도 Control의 id로 덮어써요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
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
            'id, aria-describedby, aria-invalid, disabled를 받는 요소 하나예요. 요소가 아니면 에러를 던져요. 필수예요.',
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
            '받지 않는 것과 같아요. 넘겨도 Root가 만든 id로 덮어써요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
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
            '받지 않는 것과 같아요. 넘겨도 Root가 만든 id로 덮어써요.',
        },
        {
          name: 'role',
          type: 'string',
          defaultValue: "'alert'",
          description: '일반 p의 속성이지만 넘겨도 role="alert"로 덮어써요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '컴포넌트 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
  ],
  decisions: [
    'id를 Root에서 useId로 한 번 만들고 context로 Label, Control, Description, Error에 나눠 줘요. 서버·클라이언트에서 같은 id가 나오고 사용하는 쪽이 id를 쓰지 않아도 돼요.',
    'Description과 Error는 자기가 그려졌는지를 Root에 알려요(useLayoutEffect로 hasDescription, hasError를 켜요). 그래서 없는 요소의 id를 aria-describedby가 가리키지 않아요. field.test.tsx가 invalid가 아닐 때 error id를 가리키지 않음을 검사해요.',
    'Error는 invalid일 때만 그리고 role="alert"를 줘요. 오류가 생기는 순간 보조 기술이 읽도록 한 것으로 보여요. 같은 이유로 invalid가 켜질 때마다 읽힐 수 있어 입력 중에 계속 바뀌는 검증에 쓰면 시끄러울 수 있다는 점은 추론이에요.',
    '복제 방식(cloneElement)이라 Control 자식은 반드시 요소 하나여야 하고, 자식이 id나 aria-invalid를 받아 input에 전달해야 해요. Input, Textarea는 그렇게 만들어져 있어요.',
    'Control이 aria-invalid를 invalid || undefined로 넣기 때문에 Field가 invalid가 아니면 자식이 직접 준 aria-invalid도 지워져요(개발 환경에서 렌더해 확인). 자식에 aria-invalid를 주고 싶다면 Field.Root의 invalid로 줘야 해요.',
    'Label, Description, Error의 id와 htmlFor는 사용자가 넘겨도 Root가 만든 값이 이겨요(field.test.tsx가 검사). 연결이 사용하는 쪽 실수로 깨지지 않게 하려는 것이에요.',
    '색은 semantic 토큰만 써요. Label은 text(비활성은 textDim)와 fontWeight.medium, Description은 textDim, Error는 danger이고 모두 fontSize.sm이에요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Field 자체는 키 처리나 포커스 관리가 없어요. Label을 누르면 for로 이어진 Control이 포커스를 받는 것은 네이티브 label의 동작이에요. field.test.tsx가 getByLabelText로 연결을 검사하지만 키보드 동작은 눌러 보지 않았어요.',
        level: 'none',
      },
      {
        text: '포커스 표시는 Control의 자식(Input 등)이 그려요. Field.Root의 invalid로 오류가 되면 자식이 aria-invalid를 받으므로 Input 페이지에서 확인한 대로 underline 변형은 오류 상태에서 포커스 표시가 보이지 않는 문제를 그대로 가져요.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'Label은 htmlFor로 Control에 이어져 입력 요소의 이름이 돼요. Description은 aria-describedby로, invalid일 때 Error도 aria-describedby로 이어져요. 예제 이메일 입력창은 "로그인에 쓰는 주소예요."를 설명으로 가져요. 연결은 field.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 field-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 이메일에 @ 없는 글자를 쳐서 오류가 나타난 뒤의 상태도 검사해요.',
        level: 'auto',
      },
      {
        text: 'Error는 role="alert"라 나타나는 즉시 읽히도록 만들어져 있어요. 실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
      {
        text: 'Field.Control은 invalid가 아닐 때 자식이 직접 가진 aria-invalid를 지워요. 개발 환경에서 <Field.Root><Field.Control><Input aria-invalid /></Field.Control></Field.Root>를 렌더해 input에 aria-invalid가 없음을 확인했어요.',
        level: 'manual',
      },
      {
        text: 'Checkbox를 Field.Control에 넣으면 id와 aria-describedby, aria-invalid가 input에 붙음을 개발 환경 렌더로 확인했어요. Radio, Switch, Select.Trigger와의 조합과 그룹 전체의 오류를 잇는 방법은 확인하지 않았어요.',
        level: 'manual',
      },
    ],
    contrast: [
      {
        text: 'Label(text)과 도움말(textDim), 오류 글자(danger)는 bg·surface 위에서 4.5:1 이상이에요(color.test.ts). bg 위에서 textDim은 라이트 약 5.27:1, 다크 약 5.62:1, danger는 라이트 약 6.07:1, 다크 약 7.03:1이에요(contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: '비활성 Label의 textDim과 컨트롤의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았어요. 비활성 요소는 WCAG 대비 기준의 예외예요.',
        level: 'none',
      },
      {
        text: '오류 상태를 색(danger)만으로 구분하지 않고 오류 문구를 글자로 함께 보여 줘요.',
        level: 'manual',
      },
    ],
  },
};
