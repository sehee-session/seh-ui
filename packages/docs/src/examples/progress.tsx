import { Progress, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type ProgressProps = ComponentProps<typeof Progress>;

const sizes = ['sm', 'md', 'lg'] as const;

const sizeNotes = {
  sm: 'spacing.xs 높이',
  md: 'spacing.sm 높이. 기본값입니다.',
  lg: 'size.md 높이',
} satisfies Record<(typeof sizes)[number], string>;

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
};

const ProgressExample = () => (
  <div style={column}>
    <Progress value={40} size="sm" aria-label="작게" />
    <Progress value={40} aria-label="기본" />
    <Progress value={7} max={10} size="lg" aria-label="크게" />
    <Progress aria-label="불러오는 중" />
  </div>
);

export default ProgressExample;

export const meta: PageMeta = {
  usage: [
    ...Object.entries(sizeNotes).map(
      ([name, note]) => `size="${name}": ${note}`,
    ),
    '<Progress value={40} aria-label="업로드" />처럼 value만 주면 0~100 사이의 막대가 됩니다. 범위를 바꾸려면 max를 주고 value를 그 범위로 줍니다. 이 페이지의 "크게"는 7/10입니다.',
    'value를 주지 않으면 얼마나 남았는지 모르는 불확정 상태입니다. 막대가 트랙을 가로질러 움직입니다. aria-valuenow도 붙지 않습니다.',
    'value가 0보다 작거나 max보다 크면 0과 max 사이로 맞춰 그립니다. max가 숫자가 아니거나 0 이하면 100으로 봅니다.',
    '이름은 aria-label이나 aria-labelledby로 줍니다. 컴포넌트가 강제하지 않으므로 빼먹지 않도록 주의합니다.',
    '나머지 div 속성은 바깥 div에 그대로 넘어가고 ref도 받습니다. children과 role은 받지 않습니다.',
  ],
  props: defineProps<ProgressProps>()([
    {
      name: 'value',
      type: 'number',
      description:
        '현재 값입니다. 0과 max 사이로 맞춥니다. 주지 않으면 불확정 상태입니다.',
    },
    {
      name: 'max',
      type: 'number',
      defaultValue: '100',
      description:
        '최댓값입니다. 유한한 양수가 아니면 100으로 봅니다. 최솟값은 0으로 고정입니다.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '트랙의 높이를 정합니다.',
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        '진행 막대의 이름입니다. 컴포넌트가 강제하지 않으며 aria-labelledby로 대신할 수 있습니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '크기 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    'div에 role="progressbar", aria-valuemin={0}, aria-valuemax={max}를 항상 붙이고 aria-valuenow는 value가 있을 때만 붙입니다. WAI-ARIA에서 불확정 상태는 aria-valuenow를 빼는 것으로 표현합니다.',
    '비율은 value를 0과 max 사이로 맞춘 뒤 max로 나눈 백분율로 계산해 안쪽 막대의 width에 씁니다(progress.test.tsx가 검사합니다). aria-valuenow도 맞춘 값을 씁니다.',
    '값이 바뀔 때 막대의 width는 0.2초 transition으로 움직입니다. prefers-reduced-motion: reduce이면 transition을 끕니다(progress.css.ts).',
    '불확정 막대는 트랙 너비의 40%인 막대가 1.4초 주기로 왼쪽에서 오른쪽으로 흘러갑니다. prefers-reduced-motion: reduce이면 이동을 끄고 너비 100%의 막대가 2초 주기로 흐려졌다 돌아오는 깜빡임으로 바꿉니다(progress.css.ts).',
    '트랙 배경은 border 토큰, 막대는 accent 토큰입니다. radius.full이고 overflow: hidden이라 막대 끝도 둥글게 잘립니다.',
    '값을 글자로 보여 주는 칸은 없습니다. 퍼센트 숫자가 필요하면 쓰는 쪽에서 옆에 따로 그립니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Progress는 포커스를 받지 않고 키보드 동작이 없습니다. 값을 바꾸는 슬라이더가 아니라 보여 주기만 하는 막대입니다.',
        level: 'auto',
      },
    ],
    screenReader: [
      {
        text: 'role="progressbar"에 aria-valuemin 0, aria-valuemax(max), aria-valuenow(맞춘 값)가 붙고 value가 없으면 aria-valuenow가 없습니다(progress.test.tsx가 검사합니다). 이 페이지의 미리보기 네 개도 같은 속성을 가짐을 progress-page.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: 'Progress는 이름을 강제하지 않습니다. aria-label이나 aria-labelledby가 없으면 axe의 aria-progressbar-name 규칙에 걸립니다. 이 페이지의 예제는 모두 aria-label을 줍니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 progress-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인).',
        level: 'auto',
      },
      {
        text: 'value가 바뀔 때 스크린 리더가 새 값을 알리는지는 환경마다 다르고 aria-live를 따로 두지 않았습니다. 값이 바뀌는 것을 알려야 하면 쓰는 쪽에서 별도로 알려야 합니다. 이 점은 코드에서 읽은 것이며 실제로 확인하지는 않았습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '막대(accent)와 트랙(border)의 대비는 라이트 약 4.06:1, 다크 약 5.43:1로 3:1 이상입니다(contrast 함수로 직접 계산). 채워진 부분과 빈 부분을 색으로 구분할 수 있습니다.',
        level: 'manual',
      },
      {
        text: '트랙 배경은 border 토큰이고 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미칩니다(contrast 함수로 직접 계산). 막대가 차 있는 동안은 막대(accent)가 bg 위에서 라이트 약 5.00:1, 다크 약 6.75:1로 보이지만 value가 0이거나 불확정 상태의 트랙 자체가 정보를 전달하는 경계로서 3:1 기준의 대상인지는 판단이 필요합니다.',
        level: 'manual',
      },
      {
        text: 'prefers-reduced-motion: reduce일 때 transition과 이동이 꺼지는 것은 progress.css.ts에서 읽은 것이며, 시스템 설정을 바꿔서 확인하지는 않았습니다.',
        level: 'none',
      },
    ],
  },
};
