import { type ColorMode, ColorModeToggle, vars } from '@seh-ui/react';
import { type ComponentProps, useEffect, useState } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type ToggleProps = ComponentProps<typeof ColorModeToggle>;

const sizes = ['sm', 'md', 'lg'] as const satisfies readonly NonNullable<
  ToggleProps['size']
>[];

const ColorModeToggleExample = () => {
  const [mode, setMode] = useState<ColorMode>('light');
  const [isSystemDark, setIsSystemDark] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setIsSystemDark(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const theme = mode === 'system' ? (isSystemDark ? 'dark' : 'light') : mode;

  return (
    <div
      data-theme={theme}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: vars.spacing.sm,
        padding: vars.spacing.md,
        backgroundColor: vars.color.bg,
        color: vars.color.text,
      }}
    >
      {sizes.map((size) => (
        <ColorModeToggle
          key={size}
          size={size}
          mode={mode}
          onModeChange={setMode}
        />
      ))}
      <span>{mode}</span>
    </div>
  );
};

export default ColorModeToggleExample;

export const meta: PageMeta = {
  usage: [
    'mode와 onModeChange를 함께 줘요. ColorModeToggle은 스스로 상태를 들고 있지 않고 받은 mode를 보여 주기만 하므로 상태는 사용하는 쪽이 가져요. 위 미리보기에서 세 크기 모두 같은 mode를 공유해요.',
    '값은 light, dark, system 셋이에요. system을 실제 테마로 바꾸고 문서에 적용하는 일(data-theme 지정, matchMedia, 저장)은 ColorModeToggle이 하지 않아요. 미리보기의 예제가 matchMedia로 이 일을 하는 한 가지 방식이에요. 그 효과는 미리보기 상자 안에서만 보이고 이 문서 전체의 테마는 바뀌지 않아요.',
    '누르면 라이트, 다크, 기기 설정 목록이 열리고 고르면 onModeChange(mode)가 불리고 목록이 닫혀요. 같은 모드를 다시 고르면 onModeChange는 불리지 않아요.',
    'lightIcon, darkIcon, systemIcon으로 모드별 아이콘을 바꿔요. 지금 모드의 아이콘이 버튼 안에 보이고 목록 항목에도 같은 아이콘이 붙어요.',
    '나머지 button 속성(disabled, className, aria-describedby 등)은 버튼에 넘어가요. 아래 표는 이 컴포넌트가 따로 다루는 것만 적었어요.',
  ],
  props: defineProps<ToggleProps>()([
    {
      name: 'mode',
      type: "'light' | 'dark' | 'system'",
      description:
        '필수. 지금 모드예요. 목록의 선택과 버튼의 아이콘이 이 값을 따라요.',
    },
    {
      name: 'onModeChange',
      type: '(mode: ColorMode) => void',
      description: '필수. 다른 모드를 고르면 불려요.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '버튼의 크기예요. 버튼 칸과 아이콘 크기가 함께 바뀌어요.',
    },
    {
      name: 'lightIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="sun" />',
      description: 'light 모드의 아이콘이에요.',
    },
    {
      name: 'darkIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="moon" />',
      description: 'dark 모드의 아이콘이에요.',
    },
    {
      name: 'systemIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="monitor" />',
      description: 'system 모드의 아이콘이에요.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      description:
        '버튼을 막아요. 열린 채로 disabled가 되면 목록의 선택도 막아요.',
    },
    {
      name: 'aria-describedby',
      type: 'string',
      description:
        '넘긴 id의 설명 뒤에 지금 모드 이름(라이트, 다크, 기기 설정)이 이어서 붙어요.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐져요.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab',
      action:
        '버튼으로 포커스가 와요. 목록이 열려 있으면 값을 바꾸지 않고 닫아요.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space (닫힘)',
      action: '목록을 열고 지금 모드를 강조해요.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (닫힘)',
      action: '목록을 열고 지금 모드를 강조해요.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (열림)',
      action: '강조를 다음, 이전 항목으로 옮겨요.',
      level: 'auto',
    },
    {
      keys: 'Home, End (열림)',
      action: '강조를 첫 항목, 마지막 항목으로 옮겨요.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space (열림)',
      action: '강조한 항목을 고르고 목록을 닫아요.',
      level: 'auto',
    },
    {
      keys: 'Escape (열림)',
      action: '값을 바꾸지 않고 목록을 닫아요.',
      level: 'auto',
    },
  ],
  decisions: [
    'Select 위에 얹은 얇은 컴포넌트예요. 버튼은 Select.Trigger이고 목록은 Select.Popup이에요(color-mode-toggle.tsx). 열고 닫기, 키보드, 포커스 처리는 Select의 것을 그대로 써요.',
    '버튼 안에는 글자 없이 지금 모드의 아이콘 하나만 보여요. 이름은 aria-label="색상 모드"이고, 지금 모드는 화면에서 안 보이는 VisuallyHidden 글자를 aria-describedby로 이어 설명으로 알려요. 아이콘은 aria-hidden이라 이름에 섞이지 않아요(color-mode-toggle.test.tsx).',
    '목록 항목에는 아이콘과 글자(라이트, 다크, 기기 설정)가 같이 있어 항목의 이름은 글자예요.',
    'aria-label은 ...props보다 먼저 놓여 있어 넘기면 이름을 바꿀 수 있어요. 그 경우에도 aria-describedby의 모드 설명은 유지돼요.',
    '크기는 칸(box)과 아이콘(glyph) 두 값을 한 쌍으로 바꾸는 CSS 변수로 줘요. 버튼은 테두리 없이 투명하고 hover 때 surface 배경이 150ms 동안 깔려요.',
    '값 목록과 한국어 이름(라이트, 다크, 기기 설정)은 컴포넌트 안에 고정돼 있어요. 이름을 바꾸는 props는 없어요.',
    'mode를 light, dark, system 셋으로 둔 것은 코드에서 확인되지만 system을 따로 두는 이유는 코드에 없어 추론이에요. 기기 설정을 따르는 선택지를 주려는 것으로 보여요.',
  ],
  a11y: {
    keyboard: [
      {
        text: '버튼은 Tab으로 닿고 Enter, Space, 방향키로 목록을 열어요. 위 키보드 표는 color-mode-toggle-page.test.tsx가 미리보기에서 실제로 눌러 검사한 동작이에요. 목록이 열린 동안 포커스는 버튼에 남고 강조는 aria-activedescendant로 옮겨요.',
        level: 'auto',
      },
      {
        text: '글자를 치면 이름이 그 글자로 시작하는 항목을 찾아 강조하는 기능이 Select에 있어요. 이 페이지에서는 눌러 본 적이 없어요.',
        level: 'none',
      },
      {
        text: '버튼의 포커스 표시는 color-mode-toggle.css.ts의 :focus-visible에 있는 2px accent 윤곽선(간격 3px)이에요. 브라우저에서 첫 버튼을 눌러 키보드(ArrowDown, Enter)로 다크를 고른 뒤 포커스가 버튼에 남아 윤곽선이 보이는 것과 미리보기 상자가 다크로 바뀌는 것을 확인했어요. 라이트 쪽 윤곽선과 Tab만으로 닿았을 때의 모양은 따로 보지 않았어요.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: '버튼은 role="combobox", aria-haspopup="listbox", aria-expanded를 갖고 이름은 "색상 모드"예요. color-mode-toggle.test.tsx와 color-mode-toggle-page.test.tsx가 이름과 지금 모드 설명(예: "라이트")을 검사해요.',
        level: 'auto',
      },
      {
        text: '목록은 listbox이고 항목은 option이며 지금 모드가 aria-selected예요. color-mode-toggle.test.tsx가 검사해요.',
        level: 'auto',
      },
      {
        text: '이 페이지는 color-mode-toggle-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사해요. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봐요.',
        level: 'auto',
      },
      {
        text: '모드를 바꾼 뒤 테마가 바뀌었다는 사실을 스크린 리더에 알리는 장치는 없어요. 선택한 값은 설명(aria-describedby)으로만 읽혀요.',
        level: 'none',
      },
      {
        text: '한 화면에 여러 개를 두면 모두 이름이 "색상 모드"로 같아요. 이 페이지 미리보기가 그 경우예요.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없어요.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '버튼 아이콘과 목록 글자(text)는 bg 위에서 4.5:1 이상이에요(color.test.ts). tokens의 contrast로 계산한 값은 라이트 15.82:1, 다크 12.26:1이에요.',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 bg 위에서 라이트 5.00:1, 다크 6.75:1이에요. surface 위에서는 라이트 4.69:1, 다크 6.17:1이에요(tokens의 contrast로 계산, color.test.ts는 글자 기준 4.5:1 이상을 검사). 윤곽선 기준은 3:1이에요.',
        level: 'auto',
      },
      {
        text: '버튼은 테두리가 없고 hover 배경(surface)은 bg와 라이트 1.06:1, 다크 1.09:1로 거의 구분되지 않아요(tokens의 contrast로 계산). 버튼의 위치는 아이콘이 알려 주고 hover 배경은 보조라서 정보 전달에 필요한 경계인지는 판단이 필요해 단정하지 않아요.',
        level: 'manual',
      },
      {
        text: '버튼에는 transition: background-color 150ms가 있고 prefers-reduced-motion 처리는 코드에 없어요. 움직이는 것은 hover 배경색뿐이에요.',
        level: 'none',
      },
    ],
  },
};
