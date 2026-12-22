# seh-ui

개인 디자인 시스템입니다. 특정 프레임워크에 묶이지 않도록 만들었습니다.

문서 사이트: https://sehee-session.github.io/seh-ui/

## 패키지

| 패키지                              | 설명                                   |
| ----------------------------------- | -------------------------------------- |
| [`@seh-ui/react`](packages/react)   | React 컴포넌트                         |
| [`@seh-ui/tokens`](packages/tokens) | 색, 크기, 그림자 같은 디자인 토큰      |
| `@seh-ui/docs`                      | 컴포넌트를 눈으로 확인하는 문서 사이트 |

`@seh-ui/react`는 `@seh-ui/tokens`를 의존합니다.

## 개발

Node 24 이상과 pnpm이 필요합니다.

```bash
pnpm install
```

```bash
pnpm dev
```

| 명령어           | 설명                               |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | 패키지를 빌드하고 문서 사이트 실행 |
| `pnpm build`     | 모든 패키지 빌드                   |
| `pnpm typecheck` | 타입 검사                          |
| `pnpm lint`      | ESLint                             |
| `pnpm test`      | 테스트                             |
| `pnpm format`    | Prettier로 포맷                    |

코드 스타일, 브랜치, 커밋 규칙은 [CLAUDE.md](CLAUDE.md)를 봐 주세요.

## 라이선스

[MIT](LICENSE)
