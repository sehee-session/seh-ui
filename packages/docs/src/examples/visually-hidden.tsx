import { VisuallyHidden, vars } from '@seh-ui/react';

const VisuallyHiddenExample = () => (
  <>
    <label>
      <VisuallyHidden>제목</VisuallyHidden>
      <input placeholder="라벨은 화면에 안 보입니다" size={40} />
    </label>
    <p style={{ color: vars.color.textDim, fontSize: vars.fontSize.xs }}>
      스크린리더는 이 입력칸을 &apos;제목&apos;으로 읽습니다.
    </p>
  </>
);

export default VisuallyHiddenExample;
