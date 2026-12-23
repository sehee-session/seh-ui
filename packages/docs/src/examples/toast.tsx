import {
  Button,
  toast,
  ToastProvider,
  type ToastOptions,
  vars,
} from '@seh-ui/react';
import type { ComponentProps } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type ProviderProps = ComponentProps<typeof ToastProvider>;

const types = ['info', 'success', 'error', 'warning'] as const;

const saveLater = () => {
  const id = toast.loading('저장하는 중');
  setTimeout(() => toast.success('저장했어요', { id }), 1500);
};

const ToastExample = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: vars.spacing.sm }}>
    <Button variant="secondary" onClick={() => toast('복사했어요')}>
      default
    </Button>
    {types.map((type) => (
      <Button
        key={type}
        variant="secondary"
        onClick={() =>
          toast[type](`${type} 토스트`, {
            description: '설명을 함께 보여줘요.',
          })
        }
      >
        {type}
      </Button>
    ))}
    <Button variant="secondary" onClick={saveLater}>
      loading → success
    </Button>
    <Button variant="ghost" onClick={() => toast.dismiss()}>
      모두 닫기
    </Button>
    <ToastProvider />
  </div>
);

export default ToastExample;

export const meta: PageMeta = {
  usage: [
    '앱 어딘가에 <ToastProvider />를 한 번 둬요. 토스트가 쌓이는 자리예요. 토스트를 띄우는 toast(...)는 컴포넌트 밖 어디서든 부를 수 있는 함수예요.',
    'toast(message), toast.info, toast.success, toast.error, toast.warning, toast.loading로 종류별 토스트를 띄워요. 모두 토스트의 id를 돌려줘요. default에는 종류 아이콘이 없고 나머지는 종류별 아이콘이 붙어요.',
    '두 번째 인자 options로 description(설명), duration(밀리초), id를 줘요. 기본 duration은 4000(4초)예요. loading은 기본이 Infinity라 스스로 사라지지 않아요.',
    '이미 있는 id로 다시 부르면 새로 만들지 않고 그 토스트를 바꿔요. 이 페이지의 "loading → success"가 그 예시예요. const id = toast.loading(...) 뒤에 toast.success(..., { id })를 불러요.',
    'toast.dismiss(id)는 그 토스트만, toast.dismiss()는 모든 토스트를 닫아요.',
    '한 번에 보이는 토스트는 3개까지이고 나머지는 숨어 있다가 앞의 것이 닫히면 보여요. 마우스를 올리거나 포커스가 들어오면 펼쳐져요.',
    '토스트는 오른쪽으로든 왼쪽으로든 80px 이상 밀어서 닫을 수 있어요. 설명 속 링크나 닫기 버튼에서 시작한 드래그는 무시해요.',
  ],
  propTables: [
    {
      title: 'toast(message, options)',
      rows: defineProps<ToastOptions>()([
        {
          name: 'id',
          type: 'string',
          description:
            '주지 않으면 toast-1, toast-2처럼 만들어요. 이미 있는 id면 그 토스트를 바꾸고 타이머를 다시 시작해요.',
        },
        {
          name: 'description',
          type: 'ReactNode',
          description:
            '메시지 아래에 textDim 색의 작은 글자로 보여요. 링크도 넣을 수 있어요. 없거나 빈 값이면 그리지 않아요.',
        },
        {
          name: 'duration',
          type: 'number',
          defaultValue: '4000 (loading은 Infinity)',
          description:
            '밀리초예요. Infinity면 닫을 때까지 남아요. 마우스를 올리거나 포커스가 있는 동안은 흐르지 않아요.',
        },
      ]),
    },
    {
      title: 'toast의 메서드',
      rows: defineProps<typeof toast>()([
        {
          name: 'info',
          type: '(message, options?) => string',
          description: 'info 아이콘(text 색)이 붙은 토스트예요.',
        },
        {
          name: 'success',
          type: '(message, options?) => string',
          description: '성공 아이콘(success 색)이 붙은 토스트예요.',
        },
        {
          name: 'error',
          type: '(message, options?) => string',
          description:
            '오류 아이콘(danger 색)이 붙고 role="alert"가 되는 유일한 종류예요.',
        },
        {
          name: 'warning',
          type: '(message, options?) => string',
          description: '경고 아이콘(warning 색)이 붙은 토스트예요.',
        },
        {
          name: 'loading',
          type: '(message, options?) => string',
          description:
            '도는 아이콘이 붙어요. 기본 duration이 Infinity예요. 같은 id로 다른 종류를 불러 결과로 바꿔요.',
        },
        {
          name: 'dismiss',
          type: '(id?: string) => void',
          description:
            'id를 주면 그 토스트만, 주지 않으면 모두 닫아요. 없는 id나 이미 닫힌 토스트는 아무 일도 하지 않아요.',
        },
      ]),
    },
    {
      title: 'ToastProvider',
      rows: defineProps<ProviderProps>()([
        {
          name: 'icons',
          type: 'Partial<Record<"info" | "success" | "error" | "warning" | "loading" | "close", ReactNode>>',
          description:
            '종류별 아이콘과 닫기 아이콘을 바꿔요. 주지 않은 것은 기본 아이콘을 써요.',
        },
        {
          name: 'closeLabel',
          type: 'string',
          defaultValue: "'토스트 닫기'",
          description: '닫기 버튼의 이름이에요.',
        },
        {
          name: 'className',
          type: 'string',
          description: '토스트가 쌓이는 자리(viewport)의 클래스 뒤에 합쳐져요.',
        },
      ]),
    },
  ],
  decisions: [
    '토스트의 상태는 컴포넌트 밖의 저장소(toast-store.ts)에 있고 ToastProvider가 useSyncExternalStore로 구독해요. 그래서 toast(...)를 React 바깥(요청 처리 함수 등)에서도 부를 수 있어요. 서버 렌더링에서는 빈 자리만 그려요.',
    'ToastProvider는 토스트가 없어도 aria-live="polite"인 자리를 먼저 그려 둬요. 나중에 들어오는 토스트를 스크린 리더가 알아채게 하려는 것으로 보이며 이유는 코드에 없어 추론이에요. 비어 있어도 그려진다는 것은 toast-provider.test.tsx가 검사해요.',
    'error만 role="alert"를 가져요. info, success, warning, loading, default는 role 없이 viewport의 aria-live="polite"에 맡겨요.',
    '토스트는 포커스를 가져오지 않아요. 포커스는 사용자가 있던 곳에 그대로 있어요.',
    '자동으로 닫는 시간은 모든 종류가 4000ms로 같고 error도 같아요(loading만 Infinity). 마우스를 올리거나 포커스가 들어오면 남은 시간을 기억한 채 멈추고 떠나면 남은 시간부터 다시 세요. 멈춘 채 토스트가 모두 없어지면 멈춤이 풀려요.',
    '보이는 토스트는 3개까지예요(MAX_VISIBLE_TOASTS). 그보다 뒤의 토스트는 inert로 숨겨 키보드 포커스 순서에서 빠져요. loading 토스트가 결과로 바뀔 때 4번째 이후에 있으면 맨 앞으로 올려 결과가 가려지지 않게 해요.',
    '닫는 동작은 300ms 동안 사라지는 애니메이션을 한 뒤 목록에서 지워요. prefers-reduced-motion: reduce이면 애니메이션과 transition을 끄고 닫히는 토스트는 바로 투명해져요(toast.css.ts). 도는 loading 아이콘도 멈춰요.',
    '색은 semantic 토큰만 써요. 배경은 bg, 글자는 text, 설명은 textDim, 테두리는 border, 아이콘은 종류별로 text, success, danger, warning이에요. 그림자는 shadow.md예요.',
    'viewport는 position: fixed로 화면 위 가운데에 두고 z-index 9999, pointer-events: none이며 토스트만 pointer-events: auto예요. 토스트 뒤의 화면을 누를 수 있게 하려는 것으로 보이며 이유는 코드에 없어 추론이에요.',
  ],
  a11y: {
    keyboard: [
      {
        text: '토스트 안에서 Tab으로 닿는 것은 닫기 버튼(Button)과 설명 속 링크예요. Escape 같은 닫기 단축키는 없어요.',
        level: 'auto',
      },
      {
        text: '포커스가 토스트 안으로 들어오면 자동 닫기가 멈추고 나가면 남은 시간부터 다시 세요. 3개를 넘어 숨은 토스트는 inert라 Tab 순서에서 빠져요(toast-provider.test.tsx가 검사해요).',
        level: 'auto',
      },
      {
        text: '토스트는 새로 뜰 때 포커스를 옮기지 않아요. 그래서 키보드 사용자는 4초 안에 토스트로 Tab해 가지 못하면 닫기 버튼에 닿을 수 없고, 내용을 놓칠 수 있어요. 멈추려면 이미 포커스나 마우스가 안에 있어야 해요. 이 점은 코드에서 읽은 것이며 키보드로 직접 시도하지는 않았어요.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'viewport가 aria-live="polite"이고 role이 없어 info, success, warning, loading, default 토스트는 "정중하게" 알려요. error는 토스트 자체에 role="alert"가 있어요(toast-provider.test.tsx가 검사해요).',
        level: 'auto',
      },
      {
        text: '종류 아이콘은 aria-hidden이라 읽히지 않아요. 그래서 종류(성공·오류 등)는 메시지 글자에 담아야 해요. 예제는 "info 토스트"처럼 글자에 적었어요. 닫기 버튼의 이름은 closeLabel(기본 "토스트 닫기")예요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 toast-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요(토스트를 띄우지 않은 상태, 색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인). 토스트가 떠 있는 상태는 axe로 검사하지 않았어요.',
        level: 'auto',
      },
      {
        text: 'role="alert"인 토스트가 aria-live="polite"인 viewport 안에 들어 있는 구조에서 스크린 리더가 어느 쪽 우선순위로 읽는지, loading 토스트가 같은 자리에서 결과로 바뀔 때 읽어 주는지는 실제 스크린 리더로 확인하지 못했어요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '메시지(text)는 bg 위에서 4.5:1 이상이고 설명(textDim)도 같아요(color.test.ts). 토스트의 배경은 bg예요.',
        level: 'auto',
      },
      {
        text: '아이콘 중 success와 danger는 bg 위에서 4.5:1 이상이고 warning은 3:1 이상이에요(color.test.ts).',
        level: 'auto',
      },
      {
        text: '토스트의 테두리는 border 토큰이고 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미쳐요(contrast 함수로 직접 계산). 토스트는 그림자(shadow.md)로도 구분되지만 테두리 자체는 흐려요. 이 테두리가 정보를 전달하는 경계로서 3:1 기준의 대상인지는 판단이 필요해요.',
        level: 'manual',
      },
    ],
  },
};
