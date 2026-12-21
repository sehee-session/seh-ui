import { Badge, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type BadgeProps = ComponentProps<typeof Badge>;

const variantNotes = {
  neutral: 'surface 배경에 border 테두리와 text 글자. 기본값입니다.',
  accent: 'accent 배경에 onAccent 글자',
  success: 'success 배경에 onAccent 글자',
  warning: 'warning 배경에 onAccent 글자',
  danger: 'danger 배경에 onAccent 글자',
} satisfies Record<(typeof variants)[number], string>;

const sizeNotes = {
  sm: 'size.md의 1.25배 높이, fontSize.xs, 좌우 여백 spacing.sm',
  md: 'size.lg 높이, fontSize.sm, 좌우 여백 spacing.sm. 기본값입니다.',
} satisfies Record<(typeof sizes)[number], string>;

const variants = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;

const sizes = ['sm', 'md'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.sm,
  marginBottom: vars.spacing.md,
};

const BadgeExample = () => (
  <>
    {sizes.map((size) => (
      <div key={size} style={row}>
        {variants.map((variant) => (
          <Badge key={variant} variant={variant} size={size}>
            {variant}
          </Badge>
        ))}
      </div>
    ))}
  </>
);

export default BadgeExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(variantNotes).map(
      ([name, note]) => `variant="${name}": ${note}`,
    ),
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    '<Badge variant="success">완료</Badge>처럼 짧은 글자로 상태나 분류를 붙입니다. 글자가 내용이므로 색만으로 뜻을 전하지 않고 항상 글자를 함께 적습니다.',
    'Badge는 눌리지 않는 표시입니다. 누르는 동작이 필요하면 Button이나 링크 안에 넣어 씁니다.',
    '나머지 span 속성(id, style, aria-* 등)과 ref가 바깥 span에 그대로 넘어갑니다. children이 곧 글자입니다.',
  ],
  props: defineProps<BadgeProps>()([
    {
      name: 'variant',
      type: unionType(variants),
      defaultValue: "'neutral'",
      description: '색을 정합니다.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '높이와 글자 크기를 정합니다.',
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'Badge 안의 글자입니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    '의미 없는 span 하나로 만듭니다. role도 aria-live도 없고 스스로 상태를 알리지 않습니다. 화면에 있는 글자가 그대로 읽힙니다.',
    'neutral만 테두리(border)를 가지고 나머지 네 가지는 색을 채웁니다. 모든 variant가 1px 투명 테두리를 가지므로 variant를 바꿔도 크기가 같습니다(의도는 코드에 없어 추론).',
    '채운 variant는 배경만 accent, success, warning, danger로 바꾸고 글자는 모두 onAccent입니다. 배경과 글자의 대비는 color.test.ts가 라이트·다크 모두 4.5:1 이상으로 보장합니다.',
    '모서리는 radius.full이고 줄을 바꾸지 않습니다(white-space: nowrap). 긴 글자는 Badge를 넓힙니다. line-height는 1이고 높이를 size 토큰으로 정합니다.',
    'size는 sm, md 둘뿐입니다. 높이는 둘 다 size 토큰에서 오고 sm은 size.md를 1.25배한 값입니다.',
    '색은 semantic 토큰만 씁니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Badge는 포커스를 받지 않고 키보드 동작이 없습니다.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: 'Badge는 role이 없는 span이라 안의 글자가 그대로 읽힙니다. 색(variant)은 스크린 리더에 전달되지 않으므로 "완료", "오류"처럼 뜻을 글자에 담아야 합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지의 예제는 variant 이름을 글자로 적었습니다. 실제 화면에서는 색 이름이 아니라 상태("완료" 등)를 적습니다.',
        level: 'none',
      },
      {
        text: 'Badge 값이 바뀔 때(예: 알림 개수) 스크린 리더가 알리지 않습니다. 바뀐 것을 알려야 하면 쓰는 쪽에서 aria-live를 따로 줘야 합니다. 코드에서 읽은 것입니다.',
        level: 'none',
      },
      {
        text: '이 페이지는 badge-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인).',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'accent, success, warning, danger 배경 위의 글자(onAccent)는 라이트·다크 모두 4.5:1 이상입니다(color.test.ts). 직접 계산한 값은 라이트 약 5.00 / 5.24 / 4.75 / 6.07:1, 다크 약 6.75 / 5.74 / 9.87 / 7.03:1(accent / success / warning / danger 순)입니다.',
        level: 'auto',
      },
      {
        text: 'neutral의 글자(text)는 surface 위에서 4.5:1 이상입니다(color.test.ts). 라이트 약 14.85:1, 다크 약 11.21:1입니다(contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: 'neutral의 테두리는 border 토큰이고 surface 위 대비가 라이트 약 1.16:1, 다크 약 1.14:1로 3:1에 못 미칩니다(bg 위에서는 라이트 약 1.23:1, 다크 약 1.24:1, contrast 함수로 직접 계산). 글자가 뜻을 전하고 테두리는 보조라 정보를 전달하는 경계로서 3:1 기준의 대상인지는 판단이 필요합니다.',
        level: 'manual',
      },
      {
        text: 'neutral은 surface 배경이 페이지 배경(bg)과 거의 같아 모양이 눈에 띄지 않습니다. 색만으로 variant를 구분하는 것은 피하고 글자에 뜻을 담는다는 규칙에 기댑니다.',
        level: 'none',
      },
    ],
  },
};
