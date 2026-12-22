import { Typography, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

import type { PageMeta } from '../page-meta';

const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'] as const;

const column: CSSProperties = {
  display: 'grid',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const TypographyExample = () => (
  <>
    <div style={column}>
      {variants.map((variant) => (
        <Typography key={variant} variant={variant}>
          {variant} · 다람쥐 헌 쳇바퀴에 타고파
        </Typography>
      ))}
    </div>
    <Typography variant="h4" as="h2">
      h2 태그, h4 모양
    </Typography>
  </>
);

export default TypographyExample;

export const meta: PageMeta = {
  decisions: [
    'variant는 모양과 기본 태그를 함께 정합니다. variant="h4"는 h4 태그를 그립니다.',
    'as로 태그만 바꿀 수 있어서, 문서 구조상 h2가 필요하지만 모양은 h4인 경우를 처리합니다.',
    '글자 크기와 굵기는 fontSize·fontWeight 토큰을 씁니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '조작하는 요소가 없어 키보드 동작이 없습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'variant가 h1~h6이면 실제 제목 태그가 렌더링됩니다(typography.test.tsx가 검사). 제목 순서는 사용하는 쪽에서 as로 맞춥니다.',
        level: 'auto',
      },
    ],
    contrast: [
      {
        text: 'text·textDim 글자의 bg·surface 대비는 color.test.ts가 검사합니다(tokens 페이지 참고).',
        level: 'auto',
      },
    ],
  },
};
