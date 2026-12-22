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
  usage: [
    'name은 필수입니다. 이미지가 있으면 사람이 아니라 이 name이 접근성 이름이 되고, 이미지가 없으면 name의 첫 글자가 화면에 보입니다. 위 미리보기의 첫 줄이 이미지가 있는 경우, 둘째 줄이 이니셜입니다.',
    'src가 없거나 null이거나 이미지가 깨지면(onError) 이니셜로 바꿉니다. 깨진 뒤 src가 다른 값으로 바뀌면 다시 이미지를 시도합니다. 미리보기 둘째 줄 마지막의 "깨진 이미지"가 깨진 src의 예입니다.',
    '이니셜은 이름 앞뒤 공백을 지우고 NFC로 정규화한 뒤 첫 글자(grapheme) 하나를 대문자로 바꾼 것입니다. 한글은 첫 글자 그대로입니다. 두 글자 이니셜은 만들지 않습니다.',
    '크기는 size로 고릅니다. 기본값은 md입니다. 그 밖의 span 속성(className 등)은 바깥 span에 그대로 넘어갑니다. children은 받지 않습니다.',
  ],
  props: defineProps<AvatarProps>()([
    {
      name: 'name',
      type: 'string',
      description:
        '필수. 접근성 이름(aria-label)이자 이미지가 없을 때 보이는 이니셜의 바탕입니다.',
    },
    {
      name: 'src',
      type: 'string | null',
      description:
        '이미지 주소입니다. 없거나 null이거나 로딩에 실패하면 이니셜을 보여 줍니다.',
    },
    {
      name: 'size',
      type: unionType(Object.keys(sizeMap)),
      defaultValue: "'md'",
      description: '아바타의 크기입니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  decisions: [
    '바깥 span에 role="img"와 aria-label={name}을 둡니다. 이미지와 이니셜 어느 쪽이든 같은 이름 하나로 읽힙니다(avatar.tsx). aria-label은 ...props를 펼치기 전에 놓여 있어 넘기면 바꿀 수 있습니다(avatar.test.tsx).',
    '안쪽 img는 alt=""이고 이니셜 span은 aria-hidden입니다. 안쪽 요소가 이름에 섞이지 않고 이름은 바깥의 name 하나로만 정해집니다.',
    '이니셜 계산은 Intl.Segmenter가 있으면 grapheme 단위로, 없으면 Array.from(text)[0]으로 첫 글자를 잡습니다. 이유는 코드에 없지만 이모지나 결합 문자가 중간에 잘리지 않게 하려는 선택으로 보입니다(추론).',
    '이미지 로딩 실패는 실패한 src를 상태로 기억해 이니셜로 바꿉니다. src가 다른 값이 되면 다시 이미지를 시도합니다(avatar.test.tsx).',
    'name이 빈 문자열이면 이니셜이 비고 접근성 이름도 비게 됩니다. 이 경우를 막거나 안내하는 코드는 없고 브라우저에서도 확인하지 않았습니다.',
    '배경은 surface, 글자색은 text, 글자 굵기는 medium이고 모양은 radius full(원)입니다. 이미지는 object-fit: cover로 채워집니다. 테두리와 그림자는 없습니다.',
    'user-select: none이라 이니셜을 드래그해 복사할 수 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'Avatar는 포커스를 받지 않고 키보드 동작이 없습니다. 클릭 가능한 아바타가 필요하면 사용하는 쪽에서 버튼이나 링크로 감싸야 하고, 그때 포커스 표시는 감싼 요소의 몫입니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '이미지가 있을 때 이름은 name이고, 이미지가 깨져 이니셜로 바뀐 뒤에도 같습니다. avatar.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '안쪽 img의 alt가 빈 문자열이라 스크린 리더가 이미지를 따로 읽지 않습니다. avatar.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 avatar-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '브라우저에서 미리보기의 깨진 src(둘째 줄 마지막)가 실제로 이니셜("깨")로 바뀌어 보이는 것을 확인했습니다. 다크 테마에서도 이니셜 원이 보입니다.',
        level: 'manual',
      },
      {
        text: '같은 name을 가진 아바타가 한 화면에 여러 개 있어도 서로 구분하는 장치는 없습니다. 읽는 쪽에서 "희희, 이미지"가 반복됩니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '이니셜(text)은 배경(surface) 위에서 4.5:1 이상입니다(color.test.ts). tokens의 contrast로 계산한 값은 라이트 14.85:1, 다크 11.21:1입니다.',
        level: 'auto',
      },
      {
        text: '아바타 배경(surface)과 페이지 배경(bg)의 대비는 라이트 1.06:1, 다크 1.09:1로 낮아 이니셜 상태의 원 경계가 거의 보이지 않습니다(tokens의 contrast로 계산). 이름과 정보는 이니셜 글자와 aria-label이 전하므로 원의 경계가 정보 전달에 꼭 필요한지는 판단이 필요해 단정하지 않습니다.',
        level: 'manual',
      },
      {
        text: 'Avatar는 border 토큰을 쓰지 않아 border 대비 문제는 없습니다.',
        level: 'manual',
      },
    ],
  },
};
