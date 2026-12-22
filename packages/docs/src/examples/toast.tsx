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
    '앱 어딘가에 <ToastProvider />를 한 번 둡니다. 토스트가 쌓이는 자리입니다. 토스트를 띄우는 toast(...)는 컴포넌트 밖 어디서든 부를 수 있는 함수입니다.',
    'toast(message), toast.info, toast.success, toast.error, toast.warning, toast.loading로 종류별 토스트를 띄웁니다. 모두 토스트의 id를 돌려줍니다. default에는 종류 아이콘이 없고 나머지는 종류별 아이콘이 붙습니다.',
    '두 번째 인자 options로 description(설명), duration(밀리초), id를 줍니다. 기본 duration은 4000(4초)입니다. loading은 기본이 Infinity라 스스로 사라지지 않습니다.',
    '이미 있는 id로 다시 부르면 새로 만들지 않고 그 토스트를 바꿉니다. 이 페이지의 "loading → success"가 그 예입니다. const id = toast.loading(...) 뒤에 toast.success(..., { id })를 부릅니다.',
    'toast.dismiss(id)는 그 토스트만, toast.dismiss()는 모든 토스트를 닫습니다.',
    '한 번에 보이는 토스트는 3개까지이고 나머지는 숨어 있다가 앞의 것이 닫히면 보입니다. 마우스를 올리거나 포커스가 들어오면 펼쳐집니다.',
    '토스트는 오른쪽으로든 왼쪽으로든 80px 이상 밀어서 닫을 수 있습니다. 설명 속 링크나 닫기 버튼에서 시작한 드래그는 무시합니다.',
  ],
  propTables: [
    {
      title: 'toast(message, options)',
      rows: defineProps<ToastOptions>()([
        {
          name: 'id',
          type: 'string',
          description:
            '주지 않으면 toast-1, toast-2처럼 만듭니다. 이미 있는 id면 그 토스트를 바꾸고 타이머를 다시 시작합니다.',
        },
        {
          name: 'description',
          type: 'ReactNode',
          description:
            '메시지 아래에 textDim 색의 작은 글자로 보입니다. 링크도 넣을 수 있습니다. 없거나 빈 값이면 그리지 않습니다.',
        },
        {
          name: 'duration',
          type: 'number',
          defaultValue: '4000 (loading은 Infinity)',
          description:
            '밀리초입니다. Infinity면 닫을 때까지 남습니다. 마우스를 올리거나 포커스가 있는 동안은 흐르지 않습니다.',
        },
      ]),
    },
    {
      title: 'toast의 메서드',
      rows: defineProps<typeof toast>()([
        {
          name: 'info',
          type: '(message, options?) => string',
          description: 'info 아이콘(text 색)이 붙은 토스트입니다.',
        },
        {
          name: 'success',
          type: '(message, options?) => string',
          description: '성공 아이콘(success 색)이 붙은 토스트입니다.',
        },
        {
          name: 'error',
          type: '(message, options?) => string',
          description:
            '오류 아이콘(danger 색)이 붙고 role="alert"가 되는 유일한 종류입니다.',
        },
        {
          name: 'warning',
          type: '(message, options?) => string',
          description: '경고 아이콘(warning 색)이 붙은 토스트입니다.',
        },
        {
          name: 'loading',
          type: '(message, options?) => string',
          description:
            '도는 아이콘이 붙습니다. 기본 duration이 Infinity입니다. 같은 id로 다른 종류를 불러 결과로 바꿉니다.',
        },
        {
          name: 'dismiss',
          type: '(id?: string) => void',
          description:
            'id를 주면 그 토스트만, 주지 않으면 모두 닫습니다. 없는 id나 이미 닫힌 토스트는 아무 일도 하지 않습니다.',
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
            '종류별 아이콘과 닫기 아이콘을 바꿉니다. 주지 않은 것은 기본 아이콘을 씁니다.',
        },
        {
          name: 'closeLabel',
          type: 'string',
          defaultValue: "'토스트 닫기'",
          description: '닫기 버튼의 이름입니다.',
        },
        {
          name: 'className',
          type: 'string',
          description:
            '토스트가 쌓이는 자리(viewport)의 클래스 뒤에 합쳐집니다.',
        },
      ]),
    },
  ],
  decisions: [
    '토스트의 상태는 컴포넌트 밖의 저장소(toast-store.ts)에 있고 ToastProvider가 useSyncExternalStore로 구독합니다. 그래서 toast(...)를 React 바깥(요청 처리 함수 등)에서도 부를 수 있습니다. 서버 렌더링에서는 빈 자리만 그립니다.',
    'ToastProvider는 토스트가 없어도 aria-live="polite"인 자리를 먼저 그려 둡니다. 나중에 들어오는 토스트를 스크린 리더가 알아채게 하려는 것으로 보이며 이유는 코드에 없어 추론입니다. 비어 있어도 그려진다는 것은 toast-provider.test.tsx가 검사합니다.',
    'error만 role="alert"를 가집니다. info, success, warning, loading, default는 role 없이 viewport의 aria-live="polite"에 맡깁니다.',
    '토스트는 포커스를 가져오지 않습니다. 포커스는 사용자가 있던 곳에 그대로 있습니다.',
    '자동으로 닫는 시간은 모든 종류가 4000ms로 같고 error도 같습니다(loading만 Infinity). 마우스를 올리거나 포커스가 들어오면 남은 시간을 기억한 채 멈추고 떠나면 남은 시간부터 다시 셉니다. 멈춘 채 토스트가 모두 없어지면 멈춤이 풀립니다.',
    '보이는 토스트는 3개까지입니다(MAX_VISIBLE_TOASTS). 그보다 뒤의 토스트는 inert로 숨겨 키보드 포커스 순서에서 빠집니다. loading 토스트가 결과로 바뀔 때 4번째 이후에 있으면 맨 앞으로 올려 결과가 가려지지 않게 합니다.',
    '닫는 동작은 300ms 동안 사라지는 애니메이션을 한 뒤 목록에서 지웁니다. prefers-reduced-motion: reduce이면 애니메이션과 transition을 끄고 닫히는 토스트는 바로 투명해집니다(toast.css.ts). 도는 loading 아이콘도 멈춥니다.',
    '색은 semantic 토큰만 씁니다. 배경은 bg, 글자는 text, 설명은 textDim, 테두리는 border, 아이콘은 종류별로 text, success, danger, warning입니다. 그림자는 shadow.md입니다.',
    'viewport는 position: fixed로 화면 위 가운데에 두고 z-index 9999, pointer-events: none이며 토스트만 pointer-events: auto입니다. 토스트 뒤의 화면을 누를 수 있게 하려는 것으로 보이며 이유는 코드에 없어 추론입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '토스트 안에서 Tab으로 닿는 것은 닫기 버튼(Button)과 설명 속 링크입니다. Escape 같은 닫기 단축키는 없습니다.',
        level: 'auto',
      },
      {
        text: '포커스가 토스트 안으로 들어오면 자동 닫기가 멈추고 나가면 남은 시간부터 다시 셉니다. 3개를 넘어 숨은 토스트는 inert라 Tab 순서에서 빠집니다(toast-provider.test.tsx가 검사합니다).',
        level: 'auto',
      },
      {
        text: '토스트는 새로 뜰 때 포커스를 옮기지 않습니다. 그래서 키보드 사용자는 4초 안에 토스트로 Tab해 가지 못하면 닫기 버튼에 닿을 수 없고, 내용을 놓칠 수 있습니다. 멈추려면 이미 포커스나 마우스가 안에 있어야 합니다. 이 점은 코드에서 읽은 것이며 키보드로 직접 시도하지는 않았습니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'viewport가 aria-live="polite"이고 role이 없어 info, success, warning, loading, default 토스트는 "정중하게" 알립니다. error는 토스트 자체에 role="alert"가 있습니다(toast-provider.test.tsx가 검사합니다).',
        level: 'auto',
      },
      {
        text: '종류 아이콘은 aria-hidden이라 읽히지 않습니다. 그래서 종류(성공·오류 등)는 메시지 글자에 담아야 합니다. 예제는 "info 토스트"처럼 글자에 적었습니다. 닫기 버튼의 이름은 closeLabel(기본 "토스트 닫기")입니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 toast-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(토스트를 띄우지 않은 상태, 색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인). 토스트가 떠 있는 상태는 axe로 검사하지 않았습니다.',
        level: 'auto',
      },
      {
        text: 'role="alert"인 토스트가 aria-live="polite"인 viewport 안에 들어 있는 구조에서 스크린 리더가 어느 쪽 우선순위로 읽는지, loading 토스트가 같은 자리에서 결과로 바뀔 때 읽어 주는지는 실제 스크린 리더로 확인하지 못했습니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '메시지(text)는 bg 위에서 4.5:1 이상이고 설명(textDim)도 같습니다(color.test.ts). 토스트의 배경은 bg입니다.',
        level: 'auto',
      },
      {
        text: '아이콘 중 success와 danger는 bg 위에서 4.5:1 이상이고 warning은 3:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '토스트의 테두리는 border 토큰이고 bg 위 대비가 라이트 약 1.23:1, 다크 약 1.24:1로 3:1에 못 미칩니다(contrast 함수로 직접 계산). 토스트는 그림자(shadow.md)로도 구분되지만 테두리 자체는 흐립니다. 이 테두리가 정보를 전달하는 경계로서 3:1 기준의 대상인지는 판단이 필요합니다.',
        level: 'manual',
      },
    ],
  },
};
