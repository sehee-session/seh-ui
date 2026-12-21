import { Card, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.lg,
  maxWidth: '32rem',
};

const thumbnail = (label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#9db8b1"/><text x="160" y="96" font-size="20" text-anchor="middle" fill="#fff">${label}</text></svg>`,
  )}`;

const date: CSSProperties = { marginLeft: 'auto' };

const CardExample = () => (
  <div style={column}>
    <Card.Root>
      <Card.Thumbnail src={thumbnail('vertical')} />
      <Card.Content>
        <Card.Title>세로 카드</Card.Title>
        <Card.Description>
          썸네일, 제목, 설명을 세로로 쌓습니다. 설명은 두 줄까지만 보여주고
          넘치면 줄여서 보여줍니다. 이 문장은 일부러 길게 써서 줄임이 동작하는지
          확인합니다.
        </Card.Description>
      </Card.Content>
      <Card.Footer>
        <span>희희</span>
        <time style={date}>2026.12.16</time>
      </Card.Footer>
    </Card.Root>

    <Card.Root direction="horizontal">
      <Card.Thumbnail src={thumbnail('horizontal')} />
      <Card.Content>
        <Card.Title>가로 카드</Card.Title>
        <Card.Description>글 3개</Card.Description>
      </Card.Content>
    </Card.Root>

    <Card.Root>
      <Card.Content>
        <Card.Title>썸네일 없는 카드</Card.Title>
        <Card.Description>필요한 부분만 골라 조합합니다.</Card.Description>
      </Card.Content>
    </Card.Root>
  </div>
);

export default CardExample;
