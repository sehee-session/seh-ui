import { Badge, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type BadgeProps = ComponentProps<typeof Badge>;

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
  props: defineProps<BadgeProps>()([
    {
      name: 'variant',
      type: unionType(variants),
      defaultValue: "'neutral'",
      description: '색을 정해요.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '높이와 글자 크기를 정해요.',
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'Badge 안의 글자예요.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐져요.',
    },
  ]),
  a11y: {
    keyboard: [
      {
        text: 'Badge는 포커스를 받지 않고 키보드 동작이 없어요.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: 'Badge는 role이 없는 span이라 안의 글자가 그대로 읽혀요. 색(variant)은 스크린 리더에 전달되지 않으므로 "완료", "오류"처럼 뜻을 글자에 담아야 해요.',
        level: 'auto',
      },
      {
        text: '이 페이지의 예제는 variant 이름을 글자로 적었어요. 실제 화면에서는 색 이름이 아니라 상태("완료" 등)를 적어요.',
        level: 'none',
      },
      {
        text: 'Badge 값이 바뀔 때(예: 알림 개수) 스크린 리더가 알리지 않아요. 바뀐 것을 알려야 하면 쓰는 쪽에서 aria-live를 따로 줘야 해요. 코드에서 읽은 것이에요.',
        level: 'none',
      },
      {
        text: '이 페이지는 badge-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요(색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인).',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: 'accent, success, warning, danger 배경 위의 글자(onAccent)는 라이트·다크 모두 4.5:1 이상이에요(color.test.ts). 직접 계산한 값은 라이트 약 5.00 / 5.24 / 4.75 / 6.07:1, 다크 약 6.75 / 5.74 / 9.87 / 7.03:1(accent / success / warning / danger 순)이에요.',
        level: 'auto',
      },
      {
        text: 'neutral의 글자(text)는 surface 위에서 4.5:1 이상이에요(color.test.ts). 라이트 약 14.85:1, 다크 약 11.21:1이에요(contrast 함수로 직접 계산).',
        level: 'auto',
      },
      {
        text: 'neutral의 테두리는 border 토큰이고 surface 위 대비가 라이트 약 1.16:1, 다크 약 1.14:1로 3:1에 못 미쳐요(bg 위에서는 라이트 약 1.23:1, 다크 약 1.24:1, contrast 함수로 직접 계산). 글자가 뜻을 전하고 테두리는 보조라 정보를 전달하는 경계로서 3:1 기준의 대상인지는 판단이 필요해요.',
        level: 'manual',
      },
      {
        text: 'neutral은 surface 배경이 페이지 배경(bg)과 거의 같아 모양이 눈에 띄지 않아요. 색만으로 variant를 구분하는 것은 피하고 글자에 뜻을 담는다는 규칙에 기대요.',
        level: 'none',
      },
    ],
  },
};
