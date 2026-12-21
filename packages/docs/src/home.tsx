import { groupNames } from './nav';
import { toHref } from './route';

const install = 'pnpm add @seh-ui/react react react-dom';

const usage = `import '@seh-ui/react/styles.css';
import '@seh-ui/react/global.css';
import { Button, Input } from '@seh-ui/react';

export const Example = () => (
  <>
    <Input aria-label="이름" placeholder="이름" />
    <Button variant="primary" size="md">
      저장
    </Button>
  </>
);`;

type HomeProps = {
  names: string[];
};

export const Home = ({ names }: HomeProps) => (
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

    <section className="docs-section" aria-labelledby="home-principles">
      <h2 id="home-principles" className="docs-section-title">
        설계 원칙
      </h2>
      <div className="docs-principle">
        <h3 className="docs-a11y-title">색은 scale과 semantic으로 나눈다</h3>
        <p>
          scale은 gray, orange, rose 같은 팔레트 단계이고, semantic은 bg, text,
          accent처럼 용도를 이름으로 한 색입니다. 컴포넌트는 semantic 이름만
          씁니다. 라이트와 다크에서 같은 용도가 다른 scale 단계를 가리켜도
          컴포넌트 코드는 바꾸지 않아도 됩니다. 예를 들어 accent는 라이트에서
          orange 700, 다크에서 orange 500입니다.
        </p>
      </div>
      <div className="docs-principle">
        <h3 className="docs-a11y-title">접근성을 기본으로 둔다</h3>
        <p>
          토큰 테스트가 라이트와 다크 양쪽에서 글자 색이 bg와 surface 위에서
          4.5:1 이상인지 검사합니다. 포커스를 받는 요소에는 포커스 표시를
          둡니다. 각 컴포넌트 페이지에는 키보드, 스크린 리더, 색 대비를 어떻게
          확인했는지 자동 검사, 직접 확인, 미확인으로 나누어 적습니다.
        </p>
      </div>
      <div className="docs-principle">
        <h3 className="docs-a11y-title">특정 프레임워크에 묶이지 않는다</h3>
        <p>
          React Router나 TanStack Start 같은 프레임워크에 기대지 않고 만듭니다.
          어떤 앱에서든 컴포넌트와 CSS만 불러 쓸 수 있고, 토큰은 React 없이도
          일반 객체로 쓸 수 있습니다.
        </p>
      </div>
      <p className="docs-empty">
        참고한 것: SEED Design System(seed-design.io)과 KRDS(대한민국 정부
        디자인 시스템). SEED는 fg.brand처럼 역할.의도-변형 이름의 3단 semantic
        구조와 carrot 팔레트를 쓰고, seh-ui는 bg, surface, accent, danger 같은
        평평한 11개 이름과 orange 팔레트를 씁니다.
      </p>
    </section>

    <section className="docs-section" aria-labelledby="home-browse">
      <h2 id="home-browse" className="docs-section-title">
        컴포넌트 둘러보기
      </h2>
      {groupNames(names)
        .filter(({ names: items }) => items.length > 0)
        .map(({ title, names: items }) => (
          <div key={title} className="docs-principle">
            <h3 className="docs-a11y-title">{title}</h3>
            <ul className="docs-link-list">
              {items.map((name) => (
                <li key={name}>
                  <a href={toHref(name)} className="docs-link">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </section>
  </article>
);
