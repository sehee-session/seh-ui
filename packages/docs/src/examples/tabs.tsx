import { Tabs, vars } from '@seh-ui/react';

const variants = ['underline', 'border'] as const;

const TabsExample = () => (
  <>
    {variants.map((variant) => (
      <Tabs.Root
        key={variant}
        variant={variant}
        defaultValue="write"
        style={{ marginBottom: vars.spacing.xl }}
      >
        <Tabs.List aria-label={variant}>
          <Tabs.Tab value="write">작성</Tabs.Tab>
          <Tabs.Tab value="preview">미리보기</Tabs.Tab>
          <Tabs.Tab value="history" disabled>
            기록
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="write">글을 작성하는 패널입니다.</Tabs.Panel>
        <Tabs.Panel value="preview">미리보기 패널입니다.</Tabs.Panel>
        <Tabs.Panel value="history">기록 패널입니다.</Tabs.Panel>
      </Tabs.Root>
    ))}
  </>
);

export default TabsExample;
