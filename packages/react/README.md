# @seh-ui/react

seh-ui의 React 컴포넌트예요.

## 설치

```bash
pnpm add @seh-ui/react react react-dom
```

React 19 이상이 필요해요.

## 스타일 불러오기

앱 진입점에서 CSS 두 개를 한 번 import해요. 빠지면 컴포넌트가 스타일 없이 나와요.

```tsx
import '@seh-ui/react/styles.css';
import '@seh-ui/react/global.css';
```

| 파일         | 내용                                     |
| ------------ | ---------------------------------------- |
| `styles.css` | 컴포넌트 스타일과 색, 크기 같은 CSS 변수 |
| `global.css` | 리셋과 제목, 본문 기본 스타일            |

`global.css`가 필요 없다면 `styles.css`만 불러도 돼요.

## 사용

```tsx
import { Button, Input } from '@seh-ui/react';

export const Example = () => (
  <>
    <Input placeholder="이름" />
    <Button variant="primary" size="md">
      저장
    </Button>
  </>
);
```

`Button`의 `variant`는 `primary`, `secondary`, `ghost`, `icon`, `danger`예요.

### 토스트와 확인 창

`ToastProvider`와 `ConfirmProvider`를 앱에 한 번 넣어 두면 어디서든 함수로 호출할 수 있어요.

```tsx
import { ConfirmProvider, ToastProvider, confirm, toast } from '@seh-ui/react';

export const Root = () => (
  <>
    <App />
    <ToastProvider />
    <ConfirmProvider />
  </>
);

const remove = async () => {
  const confirmed = await confirm.open({
    title: '삭제할까요?',
    description: '되돌릴 수 없어요.',
    confirmVariant: 'danger',
  });

  if (confirmed) toast.success('삭제했어요');
};
```

## 라이트·다크 모드

`<html>`에 `data-theme="light"` 또는 `data-theme="dark"`를 붙이면 그 모드로 고정돼요. 붙이지 않으면 기기 설정을 따라요.

`ColorModeToggle`은 상태를 직접 관리하지 않으니, 선택한 값을 저장하고 `data-theme`에 반영하는 코드는 앱에서 작성해요.

```tsx
import { ColorModeToggle, type ColorMode } from '@seh-ui/react';
import * as React from 'react';

export const Toggle = () => {
  const [mode, setMode] = React.useState<ColorMode>('system');

  const change = (next: ColorMode) => {
    setMode(next);

    if (next === 'system') {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = next;
    }
  };

  return <ColorModeToggle mode={mode} onModeChange={change} />;
};
```

## CSS 변수와 토큰

`vars`로 색, 간격 같은 토큰을 CSS 변수로 쓸 수 있어요.

```tsx
import { vars } from '@seh-ui/react';

export const Box = () => (
  <div style={{ padding: vars.spacing.md, color: vars.color.text }} />
);
```

## 컴포넌트

Accordion, Appbar, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, ColorModeToggle, Confirm, Dialog, Divider, Feedback, Field, Footer, HStack, Icon, Input, Progress, Radio, Select, Spinner, Switch, Table, TableOfContents, Tabs, Textarea, Toast, Tooltip, Typography, VisuallyHidden, VStack

## 라이선스

MIT
