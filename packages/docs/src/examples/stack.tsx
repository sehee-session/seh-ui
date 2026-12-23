import { Button, HStack, VStack } from '@seh-ui/react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

const gaps = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;

const aligns = ['start', 'center', 'end', 'stretch', 'baseline'] as const;
const justifies = ['start', 'center', 'end', 'between'] as const;
const elements = [
  'div',
  'section',
  'header',
  'footer',
  'main',
  'nav',
  'form',
] as const;

const StackExample = () => (
  <VStack gap="lg">
    <VStack gap="sm">
      <span>첫 번째</span>
      <span>두 번째</span>
      <span>세 번째</span>
    </VStack>
    <HStack>
      <Button variant="primary">저장</Button>
      <Button variant="secondary">취소</Button>
    </HStack>
    <VStack divider>
      <span>프로필</span>
      <span>알림</span>
      <span>보안</span>
    </VStack>
    <HStack justify="between">
      <span>합계</span>
      <span>12,000원</span>
    </HStack>
    <HStack gap="sm" justify="end" wrap>
      <Button variant="secondary">임시 저장</Button>
      <Button variant="primary">발행</Button>
    </HStack>
    <HStack as="nav" aria-label="바닥글 메뉴" gap="sm" divider>
      <span>이용약관</span>
      <span>개인정보</span>
      <span>고객센터</span>
    </HStack>
  </VStack>
);

export default StackExample;

export const meta: PageMeta = {
  usage: [
    '<VStack>은 자식을 세로로, <HStack>은 가로로 쌓아요. 둘 다 flex를 적용한 배치용 컴포넌트예요.',
    'gap은 spacing 토큰 이름으로 정해요. 기본값은 md예요.',
    'divider를 주면 항목 사이마다 장식용 Divider를 넣어요. VStack은 가로선, HStack은 세로선이에요. null이나 false인 자식은 항목으로 세지 않아서 선이 겹치지 않고, Fragment로 묶은 자식은 항목 하나예요.',
    'align은 교차축, justify는 주축 정렬이에요. VStack에서 align은 가로 방향, justify는 세로 방향이에요. align의 기본값은 VStack이 stretch, HStack이 center예요.',
    'wrap을 주면 자리가 모자랄 때 다음 줄로 넘어가요.',
    'as로 그리는 태그를 바꿔요. 기본값은 div이고, 고른 태그의 속성을 그대로 받아요. 예를 들어 as="form"이면 action과 noValidate를 쓸 수 있어요.',
  ],
  props: defineProps<Parameters<typeof VStack>[0]>()([
    {
      name: 'gap',
      type: unionType(gaps),
      defaultValue: "'md'",
      description: '항목 사이 간격이에요. spacing 토큰을 써요.',
    },
    {
      name: 'align',
      type: unionType(aligns),
      defaultValue: "VStack 'stretch', HStack 'center'",
      description: '교차축 정렬이에요(align-items).',
    },
    {
      name: 'justify',
      type: unionType(justifies),
      defaultValue: "'start'",
      description: '주축 정렬이에요(justify-content).',
    },
    {
      name: 'wrap',
      type: 'boolean',
      defaultValue: 'false',
      description: 'true이면 자식이 다음 줄로 넘어갈 수 있어요.',
    },
    {
      name: 'as',
      type: unionType(elements),
      defaultValue: "'div'",
      description: '그릴 HTML 태그예요.',
    },
    {
      name: 'divider',
      type: 'boolean',
      defaultValue: 'false',
      description: 'true이면 항목 사이에 장식용 구분선을 넣어요.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐져요.',
    },
  ]),
  decisions: [
    'direction prop을 가진 Stack 하나 대신 VStack과 HStack으로 나눴어요. 코드에서 이름만 보고 방향을 알 수 있어요.',
    'gap은 spacing 토큰 이름만 받아요. 임의의 길이 값을 받으면 화면마다 간격이 달라지기 쉬워요.',
    'divider가 넣는 선은 decorative예요. 배치를 위한 선이라 항목 수만큼 구분선이 읽히지 않게 했어요. 의미 있는 구분이 필요하면 Divider를 직접 넣어 주세요.',
    'align과 justify는 자주 쓰는 값만 받아요. 그 밖의 정렬은 className으로 지정해 주세요.',
    'as에 ul과 ol은 넣지 않았어요. 바로 아래에 li만 올 수 있어서 divider가 넣는 선과 맞지 않아요.',
  ],
  a11y: {
    keyboard: [
      {
        text: 'VStack과 HStack은 포커스를 받지 않고 키보드 동작이 없어요. Tab 순서는 자식을 적은 순서 그대로예요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: '기본 div는 role이 없어 배치 자체는 읽히지 않아요. as로 nav, main 같은 태그를 고르면 그 태그의 의미대로 읽혀요. divider의 선은 role="none"이에요. stack.test.tsx와 stack-page.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 stack-page.test.tsx가 axe로 라이트·다크 모두 위반이 없는지 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 꺼요.',
        level: 'auto',
      },
    ],
    contrast: [
      {
        text: '배치 컴포넌트라 자체 색이 없어요. divider의 선은 꾸밈용이라 대비 기준의 대상으로 보지 않았어요. Divider 페이지의 색 대비 항목을 참고해 주세요.',
        level: 'none',
      },
    ],
  },
};
