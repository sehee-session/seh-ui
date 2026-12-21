import { Appbar, Button, type ColorMode, ColorModeToggle } from '@seh-ui/react';
import { useState } from 'react';

const titles = [
  'stories',
  '모바일에서는 길어서 말줄임으로 보이는 아주 긴 제목',
];

const AppbarExample = () => {
  const [mode, setMode] = useState<ColorMode>('system');

  return (
    <>
      {titles.map((title) => (
        <Appbar.Root key={title}>
          <Appbar.Leading>
            <a
              href="#/appbar"
              aria-label="홈"
              style={{ textDecoration: 'none' }}
            >
              ~/
            </a>
          </Appbar.Leading>
          <Appbar.Title>{title}</Appbar.Title>
          <Appbar.Actions>
            <ColorModeToggle mode={mode} onModeChange={setMode} />
            <Button size="sm">글쓰기</Button>
            <Button size="sm" variant="ghost">
              로그아웃
            </Button>
          </Appbar.Actions>
        </Appbar.Root>
      ))}
    </>
  );
};

export default AppbarExample;
