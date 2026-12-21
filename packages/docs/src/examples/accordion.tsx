import { Accordion, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const column: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.xl,
  maxWidth: '32rem',
};

const items = [
  { value: 'a', title: '하나만 펼치기', body: '기본은 single입니다.' },
  {
    value: 'b',
    title: '다시 누르면 접힘',
    body: '열린 항목을 다시 누르면 닫힙니다.',
  },
  {
    value: 'c',
    title: '키보드',
    body: '위·아래 화살표, Home, End로 옮깁니다.',
  },
];

const AccordionExample = () => (
  <div style={column}>
    <Accordion.Root defaultValue={['a']}>
      {items.map(({ value, title, body }) => (
        <Accordion.Item key={value} value={value}>
          <Accordion.Trigger>{title}</Accordion.Trigger>
          <Accordion.Panel>{body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
    <Accordion.Root type="multiple" defaultValue={['a', 'b']}>
      {items.map(({ value, title, body }) => (
        <Accordion.Item key={value} value={value} disabled={value === 'c'}>
          <Accordion.Trigger>{title}</Accordion.Trigger>
          <Accordion.Panel>{body}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  </div>
);

export default AccordionExample;
