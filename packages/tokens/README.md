# @seh-ui/tokens

seh-ui의 디자인 토큰입니다. 값만 담은 일반 객체라서 React 없이도 쓸 수 있습니다.

## 설치

```bash
pnpm add @seh-ui/tokens
```

## 들어 있는 것

| 이름 | 설명 |
| --- | --- |
| `gray`, `orange`, `rose`, `green`, `yellow` | 색 단계(scale) |
| `lightColor`, `darkColor` | 라이트·다크 모드의 의미 색 (`bg`, `text`, `accent` 등) |
| `spacing` | `padding`, `margin`, `gap`에 쓰는 간격 |
| `size` | 너비, 높이 같은 치수 |
| `fontSize`, `fontWeight` | 글자 크기와 굵기 |
| `radius` | 모서리 둥글기 |
| `shadow` | 그림자 |

## 사용

```ts
import { darkColor, lightColor, spacing } from '@seh-ui/tokens';

const buttonStyle = {
  padding: spacing.md,
  color: lightColor.text,
  background: lightColor.accent,
};
```

React 컴포넌트와 함께 쓴다면 `@seh-ui/react`의 `vars`로 CSS 변수를 쓰는 편이 모드 전환에 맞습니다.

## 라이선스

MIT
