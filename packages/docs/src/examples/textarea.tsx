import {
  Textarea,
  vars,
  type TextareaSize,
  type TextareaVariant,
} from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type TextareaProps = ComponentProps<typeof Textarea>;

const variantNotes = {
  border:
    '사방에 borderStrong 테두리와 radius.md 모서리를 두고 세로로만 크기를 바꿀 수 있습니다(resize: vertical). 기본값입니다.',
  underline:
    '아래쪽 2px 선만 두고 모서리를 없앱니다. 글자는 fontWeight.medium이고 크기 조절 손잡이가 없습니다(resize: none).',
} satisfies Record<TextareaVariant, string>;

const sizeNotes = {
  sm: 'fontSize.xs, 좌우 여백 spacing.sm, 위아래 여백 spacing.xs',
  md: 'fontSize.sm, 좌우 여백 spacing.md, 위아래 여백 spacing.sm. 기본값입니다.',
  lg: 'fontSize.md, 좌우 여백 spacing.lg, 위아래 여백 spacing.md',
} satisfies Record<TextareaSize, string>;

const variants = Object.keys(variantNotes) as TextareaVariant[];

const sizes = Object.keys(sizeNotes) as TextareaSize[];

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  maxWidth: '24rem',
  marginBottom: vars.spacing.xl,
};

const TextareaExample = () => (
  <>
    {variants.map((variant) => (
      <div key={variant} style={column}>
        {sizes.map((size) => (
          <Textarea
            key={size}
            variant={variant}
            size={size}
            aria-label={`${variant} ${size}`}
            placeholder={`${variant} ${size}`}
          />
        ))}
        <Textarea
          variant={variant}
          aria-label={`${variant} 오류`}
          aria-invalid
          defaultValue="잘못된 값"
        />
        <Textarea
          variant={variant}
          aria-label={`${variant} 비활성`}
          disabled
          defaultValue="비활성"
        />
      </div>
    ))}
  </>
);

export default TextareaExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    'Input과 같은 스타일 파일(styles/field.css.ts)을 공유합니다. 높이는 정해져 있지 않고 rows(기본 2줄)와 안쪽 위아래 여백으로 정해집니다.',
    '오류 상태는 aria-invalid 속성으로 표현합니다. aria-invalid가 있고 "false"가 아니면 테두리(underline은 아래 선)가 danger 색으로 바뀝니다.',
    '비활성은 disabled 속성으로 표현하며 opacity 0.5와 not-allowed 커서가 적용됩니다.',
    'textarea 요소의 나머지 속성(rows, placeholder, value, onChange, ref 등)은 그대로 전달됩니다.',
    '라벨, 설명, 오류 메시지를 연결하려면 <Field.Root>, <Field.Label>, <Field.Control>로 감싸 씁니다.',
  ],
  props: defineProps<TextareaProps>()([
    {
      name: 'variant',
      type: unionType(variants),
      defaultValue: "'border'",
      description: '입력창의 모양입니다.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '글자 크기와 안쪽 여백을 정합니다.',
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
      name: 'rows',
      type: 'number',
      description:
        '네이티브 rows 속성입니다. 따로 정하지 않으면 브라우저 기본값(2줄)입니다.',
    },
    {
      name: 'aria-invalid',
      type: 'boolean | "true" | "false" | "grammar" | "spelling"',
      description:
        '값이 있고 "false"가 아니면 오류 스타일이 적용됩니다. Textarea가 스스로 켜지는 않습니다.',
    },
  ]),
  decisions: [
    'Textarea는 Input과 같은 fieldVariants·fieldSizes(styles/field.css.ts)를 씁니다. 테두리, 포커스, 오류, 비활성 규칙이 두 컴포넌트에서 같습니다. Textarea만 줄 수에 따라 높이가 정해지도록 위아래 여백(paddingBlock)과 display: block을 더합니다.',
    '크기 조절은 border에서만 세로로 허용하고(resize: vertical) underline은 막습니다(resize: none). 가로 조절은 어느 변형에서도 막혀 있어 레이아웃 너비를 깨지 않습니다. 왜 변형마다 다르게 했는지는 코드에 없어 추론입니다. 아래 선만 있는 모양에는 손잡이가 어울리지 않아서로 보입니다.',
    '오류는 별도 prop이 아니라 aria-invalid로 표현합니다. 스타일이 접근성 속성에서 나오므로 화면 표시와 보조 기술에 전달되는 상태가 어긋날 수 없습니다.',
    '터치 기기(pointer: coarse)에서 sm과 md의 글자는 fontSize.md로 커집니다. 코드에는 이유가 적혀 있지 않아 추론입니다. 작은 글자의 입력창에 포커스하면 모바일 브라우저가 화면을 확대하는 것을 피하려는 것으로 보입니다.',
    '색과 간격은 hex나 px 대신 semantic 토큰(borderStrong, accent, danger, text, textDim, spacing, radius 등)을 씁니다.',
    'Textarea는 라벨을 스스로 만들지 않습니다. 이름은 Field.Label이나 aria-label로 사용하는 쪽에서 줍니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '네이티브 textarea 요소라서 Tab으로 포커스가 가고 줄바꿈(Enter)을 포함한 입력은 브라우저가 처리합니다. 줄바꿈 입력은 textarea.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: 'border는 :focus-visible일 때 테두리를 accent로 바꾸고 accent 2px 윤곽선을 안쪽에 그립니다. 오류 상태에서는 윤곽선이 danger 색입니다. 개발 서버에서 Tab으로 border 오류 입력창에 포커스해 다크에서 윤곽선과 테두리가 같은 danger 색(rgb 251, 113, 133)임을 확인했습니다.',
        level: 'manual',
      },
      {
        text: 'underline은 윤곽선을 투명하게 하고 아래 선만 accent로 바꿉니다. 그런데 styles/field.css.ts에서 오류 선택자가 :focus-visible 뒤에 있어 오류 상태에서는 포커스를 받아도 아래 선이 danger 그대로입니다. 개발 서버에서 Tab으로 underline 오류 입력창에 포커스해 윤곽선이 투명(rgba 0, 0, 0, 0)이고 아래 선이 라이트 rgb(190, 18, 60), 다크 rgb(251, 113, 133) 그대로임을 확인했습니다. 오류 상태의 underline Textarea는 포커스 표시가 보이지 않습니다. Input과 같은 원인이며 컴포넌트 수정 이슈로 따로 다뤄야 합니다.',
        level: 'manual',
      },
      {
        text: 'disabled 입력창은 포커스를 받지 않는 것이 브라우저 기본 동작입니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '이 페이지는 textarea-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 예제의 입력창은 모두 aria-label로 이름이 있습니다.',
        level: 'auto',
      },
      {
        text: 'Textarea 단독으로는 이름이 없습니다. aria-label을 주거나 Field.Label로 감싸야 하며 컴포넌트가 이를 강제하지는 않습니다. placeholder는 이름을 대신하지 않습니다.',
        level: 'manual',
      },
      {
        text: 'Textarea는 aria-invalid를 스스로 설정하지 않습니다. 직접 주거나 Field.Root의 invalid를 써야 하고, 오류 메시지를 aria-describedby로 잇는 것도 Field가 맡습니다.',
        level: 'manual',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '입력한 글자(text)와 안내 글자(textDim, placeholder)는 bg·surface 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '기본 테두리는 border가 아니라 borderStrong입니다. bg 위 대비가 라이트 약 3.25:1, 다크 약 3.47:1이고 surface 위에서는 라이트 약 3.05:1, 다크 약 3.17:1로 3:1 이상입니다(color.test.ts, 값은 contrast 함수로 직접 계산). 탭의 테두리처럼 3:1에 못 미치는 border 토큰은 입력창에 쓰지 않습니다.',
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
