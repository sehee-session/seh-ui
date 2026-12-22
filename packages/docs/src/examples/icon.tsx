import {
  Button,
  Icon,
  type IconName,
  type IconSize,
  vars,
} from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { glyphs } from '../../../react/src/icon/glyphs';
import { defineProps, type PageMeta, unionType } from '../page-meta';

type IconProps = ComponentProps<typeof Icon>;

const names = Object.keys(glyphs) as IconName[];

const sizeMap = { sm: true, md: true, lg: true } satisfies Record<
  IconSize,
  true
>;

const sizes = Object.keys(sizeMap) as IconSize[];

const Heart = (props: ComponentProps<'svg'>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14.5 12 20 12 20z" />
  </svg>
);

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const cell: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.spacing.xs,
  width: '6rem',
  fontSize: vars.fontSize.xs,
};

const IconExample = () => (
  <>
    <div style={row}>
      {names.map((name) => (
        <span key={name} style={cell}>
          <Icon icon={name} size="lg" />
          <code>{name}</code>
        </span>
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Icon key={size} icon="success" size={size} />
      ))}
      <Icon icon="error" style={{ color: vars.color.danger }} />
      <Icon icon={Heart} size="lg" style={{ color: vars.color.accent }} />
    </div>
    <div style={row}>
      <Button variant="secondary">
        <Icon icon="check" />
        저장
      </Button>
      <Button variant="icon" aria-label="닫기">
        <Icon icon="close" />
      </Button>
      <Icon icon="warning" label="경고" />
    </div>
  </>
);

export default IconExample;

export const meta: PageMeta = {
  usage: [
    'icon에는 이름(IconName)이나 svg 컴포넌트를 줍니다. 이름은 위 미리보기에 있는 것이 전부입니다. 미리보기의 목록은 코드의 glyphs 객체 키에서 읽어 만든 것이라 글리프가 늘면 따라 늘어납니다.',
    '이름 대신 svg props를 받는 컴포넌트를 주면(미리보기의 Heart) 같은 크기와 접근성 설정으로 그립니다. 이름으로 쓰는 아이콘은 viewBox 0 0 24 24, 선 2px, 색 currentColor입니다. 직접 만든 컴포넌트의 viewBox와 색은 그 컴포넌트가 정합니다.',
    '장식으로 쓸 때는 label을 주지 않습니다. 옆에 글자가 있는 버튼(저장)이나 aria-label이 있는 아이콘 버튼(닫기)이 그 경우입니다. 그 자체가 뜻을 전할 때만 label을 줍니다(경고).',
    '색은 currentColor라 부모의 글자색을 따라가고 style의 color로 바꿉니다. 크기는 size로 고르며 기본값은 md입니다.',
  ],
  props: defineProps<IconProps>()([
    {
      name: 'icon',
      type: "IconName | ComponentType<ComponentProps<'svg'>>",
      description: `필수. 글리프 이름 ${names.length}개(${names.join(', ')}) 중 하나이거나 svg props를 받는 컴포넌트입니다.`,
    },
    {
      name: 'size',
      type: unionType(Object.keys(sizeMap)),
      defaultValue: "'md'",
      description: '아이콘의 크기입니다.',
    },
    {
      name: 'label',
      type: 'string',
      description:
        '있으면 role="img"와 aria-label로 이름을 알리고, 없으면 aria-hidden으로 스크린 리더에서 숨깁니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    'label이 있으면 role="img"와 aria-label을, 없으면 aria-hidden="true"를 붙입니다(icon.tsx). 장식이 기본이고 의미를 전할 때만 이름을 주게 하는 구조입니다.',
    'aria-label 속성은 타입에서 뺐고 label로만 줍니다(Omit). 두 가지가 함께 들어와 어긋나는 일을 막으려는 선택으로 보입니다(추론).',
    '접근성 속성을 먼저 놓고 받은 props를 그 뒤에 펼칩니다. 그래서 aria-hidden이나 role을 직접 넘기면 이쪽이 이깁니다. 이 순서가 의도인지는 코드에 없어 추론입니다.',
    '글리프는 glyphs.tsx의 객체에 있는 svg 조각이고 Icon이 viewBox, fill none, stroke currentColor, 둥근 끝과 이음새를 한 번에 입힙니다. 모든 이름 아이콘이 같은 선 스타일입니다.',
    '크기는 size 토큰(sm, md, lg)을 너비와 높이에 줍니다. 한 줄 안에서 글자와 맞추기 위해 vertical-align: middle이고 flex 안에서 줄어들지 않습니다(flex-shrink: 0).',
    'children은 받지 않습니다. 이름 있는 아이콘을 쓸 때 안쪽 글리프를 바꿀 수는 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Icon은 포커스를 받지 않고 키보드 동작이 없습니다. 눌러야 하는 아이콘은 버튼이나 링크 안에 넣어 쓰고 포커스 표시는 그 요소가 맡습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'label이 없으면 aria-hidden이 붙어 스크린 리더가 건너뛰고, label이 있으면 그 이름의 img로 알립니다. icon.test.tsx가 검사하고 icon-page.test.tsx가 미리보기에서도 검사합니다.',
        level: 'auto',
      },
      {
        text: '버튼 안의 장식 아이콘은 버튼의 이름에 섞이지 않습니다. icon.test.tsx가 검사하고, 미리보기의 닫기 버튼은 아이콘이 있어도 이름이 "닫기"입니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 icon-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '브라우저(다크 테마)에서 글리프 전체가 이름과 함께 격자로 그려지는 것을 확인했습니다.',
        level: 'manual',
      },
      {
        text: '아이콘만 있고 이름이 없는 버튼을 만드는 일은 막지 못합니다. 아이콘 전용 버튼의 이름은 사용하는 쪽이 aria-label이나 VisuallyHidden으로 줘야 합니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '이름 있는 아이콘은 currentColor라 대비는 놓인 곳의 글자색에 달려 있습니다. 기본 글자색(text)은 bg 위에서 라이트 15.82:1, 다크 12.26:1입니다(tokens의 contrast로 계산, color.test.ts는 4.5:1 이상을 검사). 정보를 전하는 아이콘의 기준은 3:1입니다.',
        level: 'auto',
      },
      {
        text: '미리보기의 success, error, accent 색 아이콘은 bg 위에서 4.5:1 이상으로 검사된 색입니다(color.test.ts). warning은 아이콘·테두리 기준 3:1 이상만 검사하고 글자 기준 4.5:1은 검사하지 않습니다.',
        level: 'auto',
      },
      {
        text: '아이콘이 쓰는 색에 border 토큰은 없습니다.',
        level: 'manual',
      },
    ],
  },
};
