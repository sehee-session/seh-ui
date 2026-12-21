import { Footer, Typography } from '@seh-ui/react';

const FooterExample = () => (
  <Footer.Root>
    <Footer.Brand>
      <Typography variant="h5" as="h3">
        희희의 프로젝트
      </Typography>
      <span>직접 만들고 직접 쓰는 것들을 모았습니다.</span>
    </Footer.Brand>

    <Footer.Links title="seh-ui">
      <Footer.Link href="https://github.com/sehee-session/seh-ui">
        GitHub
      </Footer.Link>
      <span>프레임워크에 묶이지 않는 개인 디자인 시스템</span>
    </Footer.Links>

    <Footer.Links title="heestory">
      <Footer.Link href="https://github.com/sehee-session/heestory">
        GitHub
      </Footer.Link>
      <span>React Router와 Supabase로 만든 개인 블로그</span>
    </Footer.Links>

    <Footer.Bottom>
      <span>© {new Date().getFullYear()} 희희</span>
      <span>Built with seh-ui</span>
    </Footer.Bottom>
  </Footer.Root>
);

export default FooterExample;
