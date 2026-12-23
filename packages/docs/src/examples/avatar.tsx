import { Avatar, type AvatarSize, vars } from '@seh-ui/react';
import type { ComponentProps, CSSProperties } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type AvatarProps = ComponentProps<typeof Avatar>;

const sizeMap = { sm: true, md: true, lg: true } satisfies Record<
  AvatarSize,
  true
>;

const sizes = Object.keys(sizeMap) as AvatarSize[];

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.md,
};

const photo = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="#9db8b1"/><circle cx="48" cy="38" r="18" fill="#fff"/><circle cx="48" cy="96" r="34" fill="#fff"/></svg>',
)}`;

const AvatarExample = () => (
  <>
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} name="희희" src={photo} />
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} name="희희" />
      ))}
      <Avatar name="sehee" />
      <Avatar name="깨진 이미지" src="data:image/png;base64,broken" />
    </div>
  </>
);

export default AvatarExample;

export const meta: PageMeta = {
  props: defineProps<AvatarProps>()([
    {
      name: 'name',
      type: 'string',
      description:
        '필수. 접근성 이름(aria-label)이자 이미지가 없을 때 보이는 이니셜의 바탕이에요.',
    },
    {
      name: 'src',
      type: 'string | null',
      description:
        '이미지 주소예요. 없거나 null이거나 로딩에 실패하면 이니셜을 보여 줘요.',
    },
    {
      name: 'size',
      type: unionType(Object.keys(sizeMap)),
      defaultValue: "'md'",
      description: '아바타의 크기예요.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐져요.',
    },
  ]),
  a11y: {
    keyboard: [
      {
        text: 'Avatar는 포커스를 받지 않고 키보드 동작이 없어요. 클릭 가능한 아바타가 필요하면 사용하는 쪽에서 버튼이나 링크로 감싸야 하고, 그때 포커스 표시는 감싼 요소의 몫이에요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '이미지가 있을 때 이름은 name이고, 이미지가 깨져 이니셜로 바뀐 뒤에도 같아요. avatar.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '안쪽 img의 alt가 빈 문자열이라 스크린 리더가 이미지를 따로 읽지 않아요. avatar.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 avatar-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '브라우저에서 미리보기의 깨진 src(둘째 줄 마지막)가 실제로 이니셜("깨")로 바뀌어 보이는 것을 확인했어요. 다크 테마에서도 이니셜 원이 보여요.',
        level: 'manual',
      },
      {
        text: '같은 name을 가진 아바타가 한 화면에 여러 개 있어도 서로 구분하는 장치는 없어요. 읽는 쪽에서 "희희, 이미지"가 반복돼요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '이니셜(text)은 배경(surface) 위에서 4.5:1 이상이에요(color.test.ts). tokens의 contrast로 계산한 값은 라이트 14.85:1, 다크 11.21:1이에요.',
        level: 'auto',
      },
      {
        text: '아바타 배경(surface)과 페이지 배경(bg)의 대비는 라이트 1.06:1, 다크 1.09:1로 낮아 이니셜 상태의 원 경계가 거의 보이지 않아요(tokens의 contrast로 계산). 이름과 정보는 이니셜 글자와 aria-label이 전하므로 원의 경계가 정보 전달에 꼭 필요한지는 판단이 필요해 단정하지 않아요.',
        level: 'manual',
      },
      {
        text: 'Avatar는 border 토큰을 쓰지 않아 border 대비 문제는 없어요.',
        level: 'manual',
      },
    ],
  },
};
