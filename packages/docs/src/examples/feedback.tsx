import { Button, buttonClassName, Feedback, Icon, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type FeedbackProps = ComponentProps<typeof Feedback>;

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

export const meta: PageMeta = {
  usage: [
    '<Feedback title>로 상태를 알리는 블록을 그립니다. thumbnail, description, action은 있을 때만 그려지고 없는 칸은 비어 있는 영역도 남기지 않습니다.',
    '오류나 빈 목록처럼 화면의 한 자리를 채우는 안내에 씁니다. thumbnail에는 Icon 같은 그림, action에는 Button이나 링크를 넣습니다.',
    'null, undefined, false, true, 빈 문자열은 비어 있는 것으로 보고 생략합니다. 숫자 0은 내용으로 보고 그립니다.',
    '나머지 div 속성(id, aria-*, style 등)은 바깥 div에 그대로 넘어갑니다.',
  ],
  props: defineProps<FeedbackProps>()([
    {
      name: 'title',
      type: 'ReactNode',
      description:
        '제목입니다. 필수입니다. typography h6 모양의 div로 그립니다.',
    },
    {
      name: 'thumbnail',
      type: 'ReactNode',
      description:
        'size.2xl 크기의 원형 칸 안에 가운데 맞춰 그립니다. 없으면 칸을 그리지 않습니다.',
    },
    {
      name: 'description',
      type: 'ReactNode',
      description:
        '제목 아래의 설명입니다. typography p 모양의 div이고 textDim 색입니다.',
    },
    {
      name: 'action',
      type: 'ReactNode',
      description: '맨 아래에 가운데 맞춰 그리는 버튼이나 링크입니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    '제목과 설명을 h6, p가 아니라 div에 typography 클래스를 입혀 그립니다. 블록 요소를 넣어도 p 안에 중첩되지 않게 하려는 것으로 보이며 이유는 코드에 없어 추론입니다(feedback.test.tsx가 중첩이 없음을 검사합니다).',
    '내용이 있는지는 hasNode로 판단합니다. 그래서 description={0}처럼 숫자 0은 그리고 빈 문자열과 null은 그리지 않습니다.',
    'role도 aria-live도 직접 정하지 않습니다. 상태를 소리로 알리는 일은 쓰는 쪽이 맡고, 필요하면 role이나 aria-live를 props로 넘깁니다.',
    '색은 semantic 토큰만 씁니다. 제목은 text, 설명은 textDim, 썸네일 칸 배경은 bg입니다. 칸 모양은 radius.full입니다.',
    '이 컴포넌트는 가운데 정렬의 세로 배치 하나뿐이고 variant와 size가 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Feedback 자체는 포커스를 받는 요소가 아닙니다. action에 넣은 Button이나 링크가 Tab 순서에 들어갑니다.',
        level: 'auto',
      },
      {
        text: '이 페이지의 action 버튼에 포커스를 두었을 때의 표시는 Button 페이지의 내용을 따릅니다. Feedback 안에서 따로 확인하지는 않았습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'Feedback은 role과 aria-live를 정하지 않아 일반 div입니다. 화면이 바뀐 뒤 나타나는 오류 안내를 스크린 리더가 자동으로 읽게 하려면 쓰는 쪽에서 role="alert"나 aria-live를 넘겨야 합니다(div 속성이 그대로 넘어가는 것은 feedback.test.tsx가 검사합니다).',
        level: 'auto',
      },
      {
        text: '제목은 heading이 아니라 div입니다. 스크린 리더의 제목 목록으로는 찾을 수 없고 페이지 구조에서의 제목 단계는 쓰는 쪽이 정합니다.',
        level: 'auto',
      },
      {
        text: '썸네일의 Icon은 label을 주지 않으면 aria-hidden이라 읽히지 않습니다. 이 페이지의 예제가 그렇습니다. 그림이 뜻을 더한다면 Icon의 label을 주어야 합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 feedback-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인).',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '제목(text)과 설명(textDim)은 bg·surface 위에서 4.5:1 이상입니다(color.test.ts). 페이지 배경은 bg입니다.',
        level: 'auto',
      },
      {
        text: '썸네일 칸의 배경은 bg입니다. 칸에는 테두리가 없고 배경이 페이지 배경과 같아 모양이 눈에 띄지 않으며, 안의 그림은 text 색이라 bg 위에서 라이트 약 15.82:1, 다크 약 12.26:1입니다(contrast 함수로 직접 계산).',
        level: 'manual',
      },
    ],
  },
};
