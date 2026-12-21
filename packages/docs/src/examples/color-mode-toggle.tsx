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
    'mode와 onModeChange를 함께 줍니다. ColorModeToggle은 스스로 상태를 들고 있지 않고 받은 mode를 보여 주기만 하므로 상태는 사용하는 쪽이 갖습니다. 위 미리보기에서 세 크기 모두 같은 mode를 공유합니다.',
    '값은 light, dark, system 셋입니다. system을 실제 테마로 바꾸고 문서에 적용하는 일(data-theme 지정, matchMedia, 저장)은 ColorModeToggle이 하지 않습니다. 미리보기의 예제가 matchMedia로 이 일을 하는 한 가지 방식입니다. 그 효과는 미리보기 상자 안에서만 보이고 이 문서 전체의 테마는 바뀌지 않습니다.',
    '누르면 라이트, 다크, 기기 설정 목록이 열리고 고르면 onModeChange(mode)가 불리고 목록이 닫힙니다. 같은 모드를 다시 고르면 onModeChange는 불리지 않습니다.',
    'lightIcon, darkIcon, systemIcon으로 모드별 아이콘을 바꿉니다. 지금 모드의 아이콘이 버튼 안에 보이고 목록 항목에도 같은 아이콘이 붙습니다.',
    '나머지 button 속성(disabled, className, aria-describedby 등)은 버튼에 넘어갑니다. 아래 표는 이 컴포넌트가 따로 다루는 것만 적었습니다.',
  ],
  props: defineProps<ToggleProps>()([
    {
      name: 'mode',
      type: "'light' | 'dark' | 'system'",
      description:
        '필수. 지금 모드입니다. 목록의 선택과 버튼의 아이콘이 이 값을 따릅니다.',
    },
    {
      name: 'onModeChange',
      type: '(mode: ColorMode) => void',
      description: '필수. 다른 모드를 고르면 불립니다.',
    },
    {
      name: 'size',
      type: unionType(sizes),
      defaultValue: "'md'",
      description: '버튼의 크기입니다. 버튼 칸과 아이콘 크기가 함께 바뀝니다.',
    },
    {
      name: 'lightIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="sun" />',
      description: 'light 모드의 아이콘입니다.',
    },
    {
      name: 'darkIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="moon" />',
      description: 'dark 모드의 아이콘입니다.',
    },
    {
      name: 'systemIcon',
      type: 'ReactNode',
      defaultValue: '<Icon icon="monitor" />',
      description: 'system 모드의 아이콘입니다.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      description:
        '버튼을 막습니다. 열린 채로 disabled가 되면 목록의 선택도 막습니다.',
    },
    {
      name: 'aria-describedby',
      type: 'string',
      description:
        '넘긴 id의 설명 뒤에 지금 모드 이름(라이트, 다크, 기기 설정)이 이어서 붙습니다.',
    },
    {
      name: 'className',
      type: 'string',
      description: '컴포넌트 클래스 뒤에 합쳐집니다.',
    },
  ]),
  keyTable: [
    {
      keys: 'Tab',
      action:
        '버튼으로 포커스가 옵니다. 목록이 열려 있으면 값을 바꾸지 않고 닫습니다.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space (닫힘)',
      action: '목록을 열고 지금 모드를 강조합니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (닫힘)',
      action: '목록을 열고 지금 모드를 강조합니다.',
      level: 'auto',
    },
    {
      keys: 'ArrowDown, ArrowUp (열림)',
      action: '강조를 다음, 이전 항목으로 옮깁니다.',
      level: 'auto',
    },
    {
      keys: 'Home, End (열림)',
      action: '강조를 첫 항목, 마지막 항목으로 옮깁니다.',
      level: 'auto',
    },
    {
      keys: 'Enter, Space (열림)',
      action: '강조한 항목을 고르고 목록을 닫습니다.',
      level: 'auto',
    },
    {
      keys: 'Escape (열림)',
      action: '값을 바꾸지 않고 목록을 닫습니다.',
      level: 'auto',
    },
  ],
  decisions: [
    'Select 위에 얹은 얇은 컴포넌트입니다. 버튼은 Select.Trigger이고 목록은 Select.Popup입니다(color-mode-toggle.tsx). 열고 닫기, 키보드, 포커스 처리는 Select의 것을 그대로 씁니다.',
    '버튼 안에는 글자 없이 지금 모드의 아이콘 하나만 보입니다. 이름은 aria-label="색상 모드"이고, 지금 모드는 화면에서 안 보이는 VisuallyHidden 글자를 aria-describedby로 이어 설명으로 알립니다. 아이콘은 aria-hidden이라 이름에 섞이지 않습니다(color-mode-toggle.test.tsx).',
    '목록 항목에는 아이콘과 글자(라이트, 다크, 기기 설정)가 같이 있어 항목의 이름은 글자입니다.',
    'aria-label은 ...props보다 먼저 놓여 있어 넘기면 이름을 바꿀 수 있습니다. 그 경우에도 aria-describedby의 모드 설명은 유지됩니다.',
    '크기는 칸(box)과 아이콘(glyph) 두 값을 한 쌍으로 바꾸는 CSS 변수로 줍니다. 버튼은 테두리 없이 투명하고 hover 때 surface 배경이 150ms 동안 깔립니다.',
    '값 목록과 한국어 이름(라이트, 다크, 기기 설정)은 컴포넌트 안에 고정돼 있습니다. 이름을 바꾸는 props는 없습니다.',
    'mode를 light, dark, system 셋으로 둔 것은 코드에서 확인되지만 system을 따로 두는 이유는 코드에 없어 추론입니다. 기기 설정을 따르는 선택지를 주려는 것으로 보입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '버튼은 Tab으로 닿고 Enter, Space, 방향키로 목록을 엽니다. 위 키보드 표는 color-mode-toggle-page.test.tsx가 미리보기에서 실제로 눌러 검사한 동작입니다. 목록이 열린 동안 포커스는 버튼에 남고 강조는 aria-activedescendant로 옮깁니다.',
        level: 'auto',
      },
      {
        text: '글자를 치면 이름이 그 글자로 시작하는 항목을 찾아 강조하는 기능이 Select에 있습니다. 이 페이지에서는 눌러 본 적이 없습니다.',
        level: 'none',
      },
      {
        text: '버튼의 포커스 표시는 color-mode-toggle.css.ts의 :focus-visible에 있는 2px accent 윤곽선(간격 3px)입니다. 브라우저에서 첫 버튼을 눌러 키보드(ArrowDown, Enter)로 다크를 고른 뒤 포커스가 버튼에 남아 윤곽선이 보이는 것과 미리보기 상자가 다크로 바뀌는 것을 확인했습니다. 라이트 쪽 윤곽선과 Tab만으로 닿았을 때의 모양은 따로 보지 않았습니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: '버튼은 role="combobox", aria-haspopup="listbox", aria-expanded를 갖고 이름은 "색상 모드"입니다. color-mode-toggle.test.tsx와 color-mode-toggle-page.test.tsx가 이름과 지금 모드 설명(예: "라이트")을 검사합니다.',
        level: 'auto',
      },
      {
        text: '목록은 listbox이고 항목은 option이며 지금 모드가 aria-selected입니다. color-mode-toggle.test.tsx가 검사합니다.',
        level: 'auto',
      },
      {
        text: '이 페이지는 color-mode-toggle-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다. 색 대비 규칙은 jsdom이 색을 계산하지 못해 끄고 아래 색 대비 항목으로 따로 봅니다.',
        level: 'auto',
      },
      {
        text: '모드를 바꾼 뒤 테마가 바뀌었다는 사실을 스크린 리더에 알리는 장치는 없습니다. 선택한 값은 설명(aria-describedby)으로만 읽힙니다.',
        level: 'none',
      },
      {
        text: '한 화면에 여러 개를 두면 모두 이름이 "색상 모드"로 같습니다. 이 페이지 미리보기가 그 경우입니다.',
        level: 'none',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '버튼 아이콘과 목록 글자(text)는 bg 위에서 4.5:1 이상입니다(color.test.ts). tokens의 contrast로 계산한 값은 라이트 15.82:1, 다크 12.26:1입니다.',
        level: 'auto',
      },
      {
        text: '포커스 윤곽선(accent)은 bg 위에서 라이트 5.00:1, 다크 6.75:1입니다. surface 위에서는 라이트 4.69:1, 다크 6.17:1입니다(tokens의 contrast로 계산, color.test.ts는 글자 기준 4.5:1 이상을 검사). 윤곽선 기준은 3:1입니다.',
        level: 'auto',
      },
      {
        text: '버튼은 테두리가 없고 hover 배경(surface)은 bg와 라이트 1.06:1, 다크 1.09:1로 거의 구분되지 않습니다(tokens의 contrast로 계산). 버튼의 위치는 아이콘이 알려 주고 hover 배경은 보조라서 정보 전달에 필요한 경계인지는 판단이 필요해 단정하지 않습니다.',
        level: 'manual',
      },
      {
        text: '버튼에는 transition: background-color 150ms가 있고 prefers-reduced-motion 처리는 코드에 없습니다. 움직이는 것은 hover 배경색뿐입니다.',
        level: 'none',
      },
    ],
  },
};
