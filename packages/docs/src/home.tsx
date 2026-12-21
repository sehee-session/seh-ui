const install = 'pnpm add @seh-ui/react react react-dom';

const usage = `import '@seh-ui/react/styles.css';
import '@seh-ui/react/global.css';
import { Button, Input } from '@seh-ui/react';

export const Example = () => (
  <>
    <Input placeholder="이름" />
    <Button variant="primary" size="md">
      저장
    </Button>
  </>
);`;

export const Home = () => (
  <article className="docs-article">
    <h1 className="docs-page-title">seh-ui</h1>
    <p className="docs-lead">
      seh-ui는 React 컴포넌트와 디자인 토큰으로 이루어진 개인 디자인
      시스템입니다. 이 사이트에서 컴포넌트를 미리 보고, 소스 코드와 설계 결정,
      접근성 확인 결과를 함께 볼 수 있습니다.
    </p>

    <section className="docs-section" aria-labelledby="home-start">
      <h2 id="home-start" className="docs-section-title">
        시작하기
      </h2>
      <p>React 19 이상에서 설치합니다.</p>
      <pre
        className="docs-code"
        tabIndex={0}
        role="region"
        aria-label="설치 명령"
      >
        <code>{install}</code>
      </pre>
      <p>
        CSS 두 개를 앱 진입점에서 한 번 불러오면 컴포넌트를 바로 쓸 수 있습니다.
        빠지면 컴포넌트가 스타일 없이 나옵니다.
      </p>
      <pre
        className="docs-code"
        tabIndex={0}
        role="region"
        aria-label="사용 예"
      >
        <code>{usage}</code>
      </pre>
    </section>
  </article>
);
