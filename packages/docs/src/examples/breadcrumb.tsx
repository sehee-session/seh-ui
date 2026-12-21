import { Breadcrumb } from '@seh-ui/react';

const BreadcrumbExample = () => (
  <Breadcrumb.Root>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#/">홈</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#/breadcrumb">컴포넌트</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.Root>
);

export default BreadcrumbExample;
