import {
  Button,
  buttonClassName,
  vars,
  type ButtonSize,
  type ButtonVariant,
} from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type ButtonProps = ComponentProps<typeof Button>;

const variantNotes = {
  primary: 'accent 색으로 채우고 onAccent 글자를 씁니다. 기본값입니다.',
  neutral:
    'text 색으로 채우고 bg 색 글자를 씁니다. 라이트와 다크에서 반전됩니다.',
  secondary: 'bg 배경에 borderStrong 테두리를 두릅니다.',
  ghost: '배경과 테두리 없이 글자만 보이고, hover 때 surface 배경이 깔립니다.',
  danger: 'danger 색으로 채우고 onAccent 글자를 씁니다.',
  icon: 'ghost와 같은 모양에 패딩과 테두리를 없애 높이와 같은 정사각형으로 만듭니다.',
} satisfies Record<ButtonVariant, string>;

const sizeNotes = {
  sm: 'size.xl 높이, fontSize.xs',
  md: 'size.xl의 1.25배 높이, fontSize.sm. 기본값입니다.',
  lg: 'size.2xl 높이, fontSize.md',
} satisfies Record<ButtonSize, string>;

const variants = [
  'primary',
  'neutral',
  'secondary',
  'ghost',
  'danger',
] as const satisfies readonly ButtonVariant[];

const sizes = ['sm', 'md', 'lg'] as const satisfies readonly ButtonSize[];

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.md,
};

const Plus = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden>
    <path d="M8 3v10M3 8h10" strokeWidth="1.5" />
  </svg>
);

const ButtonExample = () => (
  <>
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
      <Button variant="icon" aria-label="추가">
        <Plus />
      </Button>
    </div>
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
      <Button variant="icon" aria-label="추가" disabled>
        <Plus />
      </Button>
    </div>
    {sizes.map((size) => (
      <div key={size} style={row}>
        <Button size={size}>{size}</Button>
        <Button size={size} variant="secondary">
          <Plus />
          {size}
        </Button>
        <Button size={size} variant="icon" aria-label={`추가 ${size}`}>
          <Plus />
        </Button>
      </div>
    ))}
    <div style={row}>
      <a href="#/button" className={buttonClassName()}>
        링크 버튼
      </a>
      <a href="#/button" className={buttonClassName({ variant: 'secondary' })}>
        <Plus />
        아이콘과 글자
      </a>
    </div>
  </>
);

export default ButtonExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    '비활성은 disabled prop으로 표현하며 opacity 0.5와 not-allowed 커서가 적용됩니다. 로딩 상태 prop은 없습니다.',
    'button 요소의 나머지 속성(onClick, aria-label 등)은 그대로 전달됩니다.',
    '<a> 같은 다른 요소에 같은 모양을 입히려면 buttonClassName({ variant, size, className })으로 클래스를 만들어 씁니다.',
  ],
  props: defineProps<ButtonProps>()([
    {
      name: 'variant',
      type: unionType(Object.keys(variantNotes)),
      defaultValue: "'primary'",
      description: '버튼의 색과 모양입니다.',
    },
    {
      name: 'size',
      type: unionType(Object.keys(sizeNotes)),
      defaultValue: "'md'",
      description: '높이, 안쪽 여백, 글자 크기, 아이콘 크기를 정합니다.',
    },
    {
      name: 'type',
      type: "'button' | 'submit' | 'reset'",
      defaultValue: "'button'",
      description:
        '네이티브 type 속성입니다. form 안에서 의도치 않게 제출되지 않도록 기본값이 button입니다.',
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
  ]),
  decisions: [
    'variant는 용도에 따라 나눴습니다. 가장 중요한 동작은 primary, 반전 강조는 neutral, 보조 동작은 secondary와 ghost, 되돌리기 어려운 동작은 danger, 아이콘만 있는 버튼은 icon입니다.',
    'icon은 별도 variant이지만 ghost 스타일을 그대로 가져와 패딩과 테두리만 덮어씁니다(button.css.ts). 아이콘 버튼은 size에 따라 높이와 같은 폭을 갖습니다.',
    'buttonClassName을 따로 내보내는 이유는 Button이 button 요소 전용이어서입니다. <a> 같은 요소에도 같은 클래스를 입힐 수 있도록 클래스 계산을 분리했고, Button도 내부에서 이 함수를 씁니다.',
    '색과 간격은 hex나 px 대신 semantic 토큰(accent, danger, onAccent, text, bg, borderStrong, spacing, size 등)을 씁니다. 테마가 바뀌면 값이 따라 바뀝니다.',
    'type 기본값은 button입니다. 지정하지 않아도 form 안에서 제출을 일으키지 않습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '네이티브 button 요소라서 Tab으로 포커스가 가고 Enter·Space 동작은 브라우저가 처리합니다. 별도 키 처리 코드는 없습니다.',
        level: 'manual',
      },
      {
        text: ':focus-visible일 때 accent 색 2px 윤곽선이 3px 떨어져 표시됩니다(button.css.ts). 개발 서버에서 라이트·다크 모두 Tab으로 확인했습니다.',
        level: 'manual',
      },
      {
        text: 'disabled 버튼은 포커스를 받지 않고 클릭되지 않습니다(브라우저 기본 동작).',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '글자가 있는 버튼은 그 글자가 이름이 됩니다. 이 페이지는 button-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다.',
        level: 'auto',
      },
      {
        text: 'variant="icon"은 보이는 글자가 없으므로 사용하는 쪽에서 aria-label을 줘야 합니다. 컴포넌트가 이를 강제하지는 않습니다. 예제의 아이콘 svg는 aria-hidden입니다.',
        level: 'manual',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'primary·danger의 onAccent 글자는 accent·danger 배경 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'neutral의 bg 글자는 text 배경 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: 'secondary·ghost·icon의 text 글자는 bg·surface 위에서 4.5:1 이상이고, secondary의 borderStrong 테두리는 bg·surface 위에서 3:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 bg·surface 위에서 3:1 이상입니다(글자 기준 4.5:1을 color.test.ts가 검사).',
        level: 'auto',
      },
      {
        text: 'disabled의 opacity 0.5와 hover의 opacity 0.9가 적용된 상태의 대비는 측정하지 않았습니다. 비활성 요소는 WCAG 대비 기준의 예외입니다.',
        level: 'none',
      },
    ],
  },
};
