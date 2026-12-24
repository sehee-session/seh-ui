# AGENTS.md

seh-ui는 개인 디자인 시스템이다. 특정 프레임워크(React Router, TanStack Start 등)에 묶이지 않게 만든다.

## 코드 스타일

### 함수는 화살표 함수로 작성한다

컴포넌트, 훅, 유틸 모두 `function` 선언 대신 화살표 함수를 쓴다.

```ts
// O
export const formatDate = (date: Date) => { ... };

// X
export function formatDate(date: Date) { ... }
```

### 타입은 `interface` 대신 `type`으로 정의한다

확장이 필요하면 intersection(`&`)을 쓴다.

```ts
type ButtonProps = ComponentProps<'button'> & {
  variant: 'primary' | 'ghost';
};
```

### 한 파일에서 같은 모듈은 import 한 줄로 합친다

```ts
// O
import { formatDate, parseDate } from './date';

// X
import { formatDate } from './date';
import { parseDate } from './date';
```

### React는 `React.`으로 쓴다

`react`에서는 이름을 골라 가져오지 않고 `React` 네임스페이스로 가져온다. 타입만 쓰는 파일은 `import type`을 쓴다. ESLint가 다른 방식을 막는다.

```ts
// O
import * as React from 'react';
import type * as React from 'react';

const [open, setOpen] = React.useState(false);

// X
import { useState } from 'react';
```

### 파일명은 kebab-case를 쓴다

`button.tsx`, `button.css.ts`

### 클래스 이름은 `utils/join`으로 합친다

`[a, b].filter(Boolean).join(' ')`을 직접 쓰지 않고 `packages/react/src/utils/join.ts`의 `join`을 쓴다. 컴포넌트마다 따로 정의하지 않는다. ESLint가 직접 쓴 패턴을 막는다.

```ts
// O
import { join } from '../utils/join';
className={join(styles.root, className)}

// X
className={[styles.root, className].filter(Boolean).join(' ')}
```

### 코드에 주석을 달지 않는다

## Git

### 브랜치

`main` ← `integration` ← `features/{이슈번호}` 순서로 합친다. 기능 개발은 `integration`에서 `features/{이슈번호}` 브랜치를 따서 한다.

```bash
git switch integration
git pull
git switch -c features/17
```

브랜치를 처음 만들면 바로 원격과 sync를 맞춘다.

```bash
git push --set-upstream origin features/17
```

### 커밋 메시지

형식은 `{head}: {설명} #{이슈번호}`이다.

```
feat: init get image #17
fix: update user intro api #17
```

| Head               | 설명                                         |
| ------------------ | -------------------------------------------- |
| `feat`             | 기능 추가                                    |
| `fix`              | 버그 수정                                    |
| `design`           | 디자인                                       |
| `!breaking change` | 큰 API 변경                                  |
| `!hotfix`          | 급한 버그                                    |
| `perf`             | 성능 개선                                    |
| `style`            | 코드 포맷 변경                               |
| `refactor`         | 리팩토링                                     |
| `comment`          | 주석 추가                                    |
| `docs`             | 문서 작성                                    |
| `test`             | 테스트                                       |
| `build`            | 빌드 설정, 외부 의존성 변경                  |
| `ci`               | CI 설정 변경                                 |
| `chore`            | 그 외 잡일 (소스·테스트에 영향 없는 설정 등) |
| `revert`           | 이전 커밋 되돌리기                           |
| `rename`           | 파일명 수정                                  |
| `remove`           | 파일 삭제                                    |
