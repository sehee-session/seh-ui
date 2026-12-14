import { Button, Feedback } from '@seh-ui/react';

const FeedbackExample = () => (
  <>
    <Feedback title="아직 작성한 글이 없어요" />
    <Feedback
      thumbnail="!"
      title="불러오지 못했어요"
      description="잠시 후 다시 시도해 주세요."
      action={<Button variant="secondary">다시 시도</Button>}
    />
  </>
);

export default FeedbackExample;
