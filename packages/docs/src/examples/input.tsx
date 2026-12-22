import {
  Button,
  Field,
  Input,
  vars,
  type InputSize,
  type InputVariant,
} from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type InputProps = ComponentProps<typeof Input>;

const variantNotes = {
  border:
    '사방에 borderStrong 테두리와 radius.md 모서리를 둡니다. 기본값입니다.',
  underline:
    '아래쪽 2px 선만 두고 모서리를 없앱니다. 글자는 fontWeight.medium입니다.',
} satisfies Record<InputVariant, string>;

const sizeNotes = {
  sm: 'size.xl 높이, fontSize.xs, 좌우 여백 spacing.sm',
  md: 'size.xl의 1.25배 높이, fontSize.sm, 좌우 여백 spacing.md. 기본값입니다.',
  lg: 'size.2xl 높이, fontSize.md, 좌우 여백 spacing.lg',
} satisfies Record<InputSize, string>;

const variants = [
  'border',
  'underline',
] as const satisfies readonly InputVariant[];

const sizes = ['sm', 'md', 'lg'] as const satisfies readonly InputSize[];

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  maxWidth: '24rem',
  marginBottom: vars.spacing.xl,
};

const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.sm,
};

const InputExample = () => (
  <>
    {variants.map((variant) => (
      <div key={variant} style={column}>
        {sizes.map((size) => (
          <div key={size} style={row}>
            <Input
              variant={variant}
              size={size}
              aria-label={`${variant} ${size}`}
              placeholder={`${variant} ${size}`}
            />
            <Button size={size}>저장</Button>
          </div>
        ))}
        <Input
          variant={variant}
          aria-label={`${variant} 오류`}
          aria-invalid
          defaultValue="잘못된 값"
        />
        <Input
          variant={variant}
          aria-label={`${variant} 비활성`}
          disabled
          defaultValue="비활성"
        />
      </div>
    ))}
    <div style={column}>
      <Field.Root>
        <Field.Label>이메일</Field.Label>
        <Field.Control>
          <Input placeholder="me@example.com" />
        </Field.Control>
        <Field.Description>로그인에 쓰는 주소입니다.</Field.Description>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>이메일 (오류)</Field.Label>
        <Field.Control>
          <Input defaultValue="seh" />
        </Field.Control>
        <Field.Description>로그인에 쓰는 주소입니다.</Field.Description>
        <Field.Error>올바른 주소가 아닙니다.</Field.Error>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>이메일 (비활성)</Field.Label>
        <Field.Control>
          <Input />
        </Field.Control>
      </Field.Root>
    </div>
  </>
);

export default InputExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    '오류 상태는 aria-invalid 속성으로 표현합니다. aria-invalid가 있고 "false"가 아니면 테두리(underline은 아래 선)가 danger 색으로 바뀝니다.',
    '비활성은 disabled 속성으로 표현하며 opacity 0.5와 not-allowed 커서가 적용됩니다.',
    'input 요소의 나머지 속성(type, placeholder, value, onChange, ref 등)은 그대로 전달됩니다. size는 input의 네이티브 size 대신 위 size로 쓰입니다.',
    '라벨, 설명, 오류 메시지를 연결하려면 <Field.Root>, <Field.Label>, <Field.Control>로 감싸 씁니다. Field.Control이 Input에 id, aria-describedby, aria-invalid, disabled를 넣어 줍니다.',
  ],
  props: defineProps<InputProps>()([
    {
      name: 'variant',
      type: unionType(Object.keys(variantNotes)),
      defaultValue: "'border'",
      description: '입력창의 모양입니다.',
    },
    {
      name: 'size',
      type: unionType(Object.keys(sizeNotes)),
      defaultValue: "'md'",
      description: '높이, 좌우 여백, 글자 크기를 정합니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: '네이티브 disabled 속성입니다.',
    },
    {
      name: 'aria-invalid',
      type: 'boolean | "true" | "false" | "grammar" | "spelling"',
      description:
        '값이 있고 "false"가 아니면 오류 스타일이 적용됩니다. Input이 스스로 켜지는 않습니다.',
    },
  ]),
  decisions: [
    'border와 underline 두 변형은 같은 기본 스타일(styles/field.css.ts의 base)을 공유하고 테두리와 모서리만 다르게 덮어씁니다. Textarea, Select도 같은 fieldVariants를 씁니다. 왜 두 가지가 필요했는지는 코드에서 알 수 없어 추론입니다. 폼 안에서는 border, 가볍게 쓸 곳에서는 underline을 의도했을 것으로 보입니다.',
    '오류는 별도 prop이 아니라 aria-invalid로 표현합니다. 스타일이 접근성 속성에서 나오므로 화면 표시와 보조 기술에 전달되는 상태가 어긋날 수 없습니다. Field.Root의 invalid가 켜지면 Field.Control이 aria-invalid를 대신 넣어 줍니다.',
    '크기 3단계는 높이를 size 토큰으로, 안쪽 여백을 spacing 토큰으로 정하고 Button의 같은 size와 높이가 맞습니다. 그래서 예제처럼 한 줄에 나란히 놓아도 높이가 같습니다.',
    '터치 기기(pointer: coarse)에서 sm과 md의 글자는 fontSize.md로 커집니다(styles/field.css.ts). 코드에는 이유가 적혀 있지 않아 추론입니다. 작은 글자의 입력창에 포커스하면 모바일 브라우저가 화면을 확대하는 것을 피하려는 것으로 보입니다.',
    '색과 간격은 hex나 px 대신 semantic 토큰(borderStrong, accent, danger, text, textDim, spacing, size, radius 등)을 씁니다. 테마가 바뀌면 값이 따라 바뀝니다.',
    'Input은 라벨을 스스로 만들지 않습니다. 이름은 Field.Label이나 aria-label로 사용하는 쪽에서 줍니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '네이티브 input 요소라서 Tab으로 포커스가 가고 입력은 브라우저가 처리합니다. 별도 키 처리 코드는 없습니다.',
        level: 'manual',
      },
      {
        text: 'border는 :focus-visible일 때 테두리를 accent로 바꾸고 accent 2px 윤곽선을 안쪽에 그립니다. underline은 윤곽선을 투명하게 하고 아래 선만 accent로 바꿉니다(styles/field.css.ts). 개발 서버에서 라이트·다크 모두 Tab으로 확인했습니다.',
        level: 'manual',
      },
      {
        text: '오류 상태에서 border는 윤곽선이 danger 색으로 바뀝니다. underline은 오류와 포커스 규칙의 선택자 순서상 오류 규칙이 이겨 포커스를 받아도 오류 때와 같은 danger 선이라 포커스 여부가 선 색으로는 구분되지 않습니다. 개발 서버에서 Tab으로 확인했고, 이 문제는 컴포넌트 수정 이슈로 따로 다뤄야 합니다.',
        level: 'manual',
      },
      {
        text: 'disabled 입력창은 입력되지 않음을 input.test.tsx가 검사합니다. 포커스를 받지 않는 것은 브라우저 기본 동작입니다.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: '이 페이지는 input-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 예제의 입력창은 aria-label 또는 Field.Label로 이름이 있습니다.',
        level: 'auto',
      },
      {
        text: 'Input 단독으로는 이름이 없습니다. aria-label을 주거나 Field.Label로 감싸야 하며 컴포넌트가 이를 강제하지는 않습니다. Placeholder는 이름을 대신하지 않습니다.',
        level: 'manual',
      },
      {
        text: 'Input은 aria-invalid를 스스로 설정하지 않습니다. 직접 주거나 Field.Root의 invalid를 써야 하고, 오류 메시지를 aria-describedby로 연결하는 것도 Field가 맡습니다. Input만 쓰면 메시지 연결은 사용하는 쪽 몫입니다.',
        level: 'manual',
      },
      {
        text: 'Field.Error는 role="alert"라 나타나는 즉시 읽히도록 만들어져 있고, invalid일 때만 aria-describedby에 연결됩니다(field.tsx). 실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '입력한 글자(text)와 안내 글자(textDim, placeholder)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '기본 테두리(borderStrong)는 bg·surface 위에서 3:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '포커스의 accent와 오류의 danger는 bg·surface 위에서 글자 기준 4.5:1 이상이라 테두리·윤곽선 기준 3:1도 넘습니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'underline에서 포커스를 받을 때 borderStrong 선이 accent 선으로 바뀌는 변화의 대비는 측정하지 않았습니다.',
        level: 'none',
      },
      {
        text: 'disabled의 opacity 0.5가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
