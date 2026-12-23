import { Button, Spinner, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type SpinnerProps = ComponentProps<typeof Spinner>;

const sizes = ['sm', 'md', 'lg'] as const;

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const SpinnerExample = () => (
  <>
    <div style={row}>
      {sizes.map((size) => (
        <Spinner key={size} size={size} />
      ))}
      <Spinner size="lg" style={{ color: vars.color.accent }} />
      <Spinner
        label="크게 보기"
        style={{ width: vars.size['3xl'], height: vars.size['3xl'] }}
      />
    </div>
    <div style={row}>
      <Button disabled>
        <Spinner aria-hidden />
        저장
      </Button>
      <Button variant="secondary" disabled>
        <Spinner size="sm" aria-hidden />
        불러오기
      </Button>
    </div>
  </>
);

export default SpinnerExample;

export const meta: PageMeta = {
  props: defineProps<SpinnerProps>()([
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '정사각형의 한 변을 size 토큰으로 정해요.',
    },
    {
      name: 'label',
      type: 'string',
      defaultValue: "'불러오는 중'",
      description:
        '스크린 리더에만 읽히는 숨김 글자예요. role="status"인 span 안의 VisuallyHidden에 들어가요.',
    },
    {
      name: 'aria-hidden',
      type: 'boolean | "true" | "false"',
      description:
        '바깥이 이미 상태를 알릴 때 켜요. 그림과 숨김 글자 모두 스크린 리더에서 빠져요.',
    },
    {
      name: 'className',
      type: 'string',
      description: '크기 클래스 뒤에 합쳐져요.',
    },
  ]),
  decisions: [
    '바깥 span에 role="status"를 항상 붙이고 안에 숨김 글자(label)를 둬요. 그림(svg)은 aria-hidden이에요. 도는 그림만으로는 스크린 리더에 아무것도 전해지지 않아서 글자로 상태를 알리는 구조예요.',
    'role="status"는 암묵적으로 aria-live="polite"예요. role은 {...props} 뒤에 두기 때문에 props로 role을 넘겨도 "status"가 이겨요(spinner.tsx).',
    'children을 받지 않고 label만 받아요. 이름을 글자로만 주도록 하려는 것으로 보이며 이유는 코드에 없어 추론이에요.',
    '그림은 36x36 viewBox의 원 두 개예요. 배경 원(track)은 opacity 0.2, 도는 호(arc)는 둥근 끝의 stroke이며 둘 다 currentColor예요. 그래서 색 토큰을 따로 정하지 않고 쓰는 곳의 글자 색을 따라요.',
    '움직임은 2초에 한 바퀴 도는 원과 1.5초 주기로 길이가 늘었다 줄어드는 호예요. prefers-reduced-motion: reduce이면 도는 것과 늘었다 줄어드는 것을 모두 끄고 길이가 고정된 호가 2초 주기로 깜빡이듯 흐려졌다 돌아와요(spinner.css.ts).',
    'inline-flex에 vertical-align: middle, flex-shrink: 0이라 글자 줄이나 버튼 안에 놓아도 찌그러지지 않아요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Spinner는 포커스를 받지 않고 키보드 동작이 없어요.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: 'role="status"인 span 안에 숨김 글자가 있고 기본 글자는 "불러오는 중"이에요. label로 바꿀 수 있고 그림은 aria-hidden이에요(spinner.test.tsx가 검사해요).',
        level: 'auto',
      },
      {
        text: 'aria-hidden을 주면 버튼의 이름에 Spinner의 글자가 섞이지 않아요(spinner.test.tsx가 검사해요).',
        level: 'auto',
      },
      {
        text: '이 페이지는 spinner-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요.',
        level: 'auto',
      },
      {
        text: 'role="status"는 live region이라 이미 화면에 있던 영역의 내용이 바뀔 때 읽는 것이 원칙이에요. 페이지에 Spinner가 처음부터 그려져 있을 때나 Spinner가 새로 나타날 때 "불러오는 중"이 실제로 읽히는지는 스크린 리더마다 달라 확인하지 못했어요.',
        level: 'none',
      },
      {
        text: '작업이 끝났을 때 Spinner를 없애는 것만으로는 "끝났다"는 알림이 나가지 않아요. 완료 알림은 Toast나 별도 live region으로 쓰는 쪽에서 따로 줘야 해요. 이 점은 코드에서 읽은 것이에요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '호의 색은 글자 색(currentColor)이라 놓이는 곳에 따라 값이 달라져요. 기본 글자(text)는 bg 위에서 라이트 약 15.82:1, 다크 약 12.26:1이고, accent는 bg 위에서 라이트 약 5.00:1, 다크 약 6.75:1이에요(contrast 함수로 직접 계산, 4.5:1 이상은 color.test.ts도 검사).',
        level: 'auto',
      },
      {
        text: '배경 원(track)은 같은 색에 opacity 0.2를 준 것이라 bg 위에서 대비가 낮아요. 상태는 호의 움직임과 숨김 글자로 알리며 track은 장식에 가까워요. 이 비텍스트 대비를 따로 계산하지는 않았어요.',
        level: 'none',
      },
      {
        text: 'prefers-reduced-motion: reduce일 때 움직임이 줄어드는 것은 spinner.css.ts에서 읽은 것이며, 시스템 설정을 바꿔서 확인하지는 않았어요.',
        level: 'none',
      },
    ],
  },
};
