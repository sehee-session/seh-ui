import { Button, buttonClassName, Feedback, Icon, vars } from '@seh-ui/react';
import type { CSSProperties } from 'react';

const label: CSSProperties = {
  margin: `${vars.spacing.md} 0 0`,
  fontWeight: 600,
};

const large: CSSProperties = {
  width: vars.size['3xl'],
  height: vars.size['3xl'],
};

const FeedbackExample = () => (
  <>
    <p style={label}>error</p>
    <Feedback
      thumbnail={<Icon icon="error" style={large} />}
      title="스토리를 불러오지 못했습니다."
      description="데이터를 불러오지 못했습니다."
      action={<Button onClick={() => {}}>다시 시도</Button>}
    />

    <p style={label}>empty</p>
    <Feedback
      thumbnail={<Icon icon="empty" style={large} />}
      title="아직 스토리가 없습니다."
      description="첫 번째 스토리를 작성해 보세요."
      action={
        <a href="#/feedback" className={buttonClassName()}>
          스토리 작성하기
        </a>
      }
    />

    <p style={label}>empty (title only)</p>
    <Feedback
      thumbnail={<Icon icon="empty" style={large} />}
      title="아직 시리즈가 없습니다."
    />
  </>
);

export default FeedbackExample;
