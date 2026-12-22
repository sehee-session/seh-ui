import { Button, Dialog } from '@seh-ui/react';
import { type ComponentProps, useState } from 'react';

import { defineProps, type PageMeta } from '../page-meta';

type RootProps = ComponentProps<typeof Dialog.Root>;
type ContentProps = ComponentProps<typeof Dialog.Content>;
type CloseProps = ComponentProps<typeof Dialog.Close>;

const DialogExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>대화상자 열기</Button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content>
          <Dialog.Title>프로필 수정</Dialog.Title>
          <Dialog.Description>
            이름과 소개를 바꿀 수 있습니다.
          </Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close>닫기</Dialog.Close>
          </Dialog.Actions>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
};

export default DialogExample;

export const meta: PageMeta = {
  usage: [
    '<Dialog.Root open={open} onOpenChange={setOpen}> 안에 <Dialog.Content>를 두고, Title, Description, Actions, Close를 조합합니다. 열림 상태는 호출한 쪽이 들고 있습니다. Root는 열림 상태를 스스로 바꾸지 않습니다.',
    '열기 버튼은 Dialog에 포함되어 있지 않습니다. 이 페이지처럼 버튼에서 setOpen(true)를 부릅니다.',
    'Dialog.Title과 Dialog.Description을 넣으면 dialog의 이름(aria-labelledby)과 설명(aria-describedby)으로 자동 연결됩니다. 넣지 않으면 연결도 붙이지 않으므로, 이름이 없는 대화상자가 되지 않게 Title은 넣습니다.',
    'Esc, 배경(대화상자 바깥의 어두운 영역) 클릭, Dialog.Close 누르기는 모두 onOpenChange(false)를 부릅니다. 배경 클릭으로 닫지 않으려면 Content에 closeOnBackdropClick={false}를 줍니다.',
    '되돌릴 수 없는 동작을 확인받는 용도라면 Dialog가 아니라 Confirm을 씁니다. Confirm은 role="alertdialog"이고 처음 포커스를 취소 버튼에 둡니다.',
  ],
  propTables: [
    {
      title: 'Dialog.Root',
      rows: defineProps<RootProps>()([
        {
          name: 'open',
          type: 'boolean',
          description: '열려 있는지 정합니다. 필수입니다.',
        },
        {
          name: 'onOpenChange',
          type: '(open: boolean) => void',
          description:
            'Esc, 배경 클릭, Dialog.Close, 브라우저가 대화상자를 닫았을 때 false로 불립니다. 필수입니다. 여기서 open을 false로 바꾸지 않으면 닫히지 않습니다.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          description: 'Dialog.Content 등을 둡니다.',
        },
      ]),
    },
    {
      title: 'Dialog.Content',
      rows: defineProps<ContentProps>()([
        {
          name: 'closeOnBackdropClick',
          type: 'boolean',
          defaultValue: 'true',
          description:
            '배경을 눌러 닫을지 정합니다. dialog 요소 자체를 눌렀을 때만 닫고, 안쪽 내용을 누르면 닫지 않습니다.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'dialog 요소의 클래스 뒤에 합쳐집니다.',
        },
        {
          name: 'onCancel',
          type: 'ReactEventHandler<HTMLDialogElement>',
          description:
            'Esc를 눌렀을 때 먼저 불립니다. 여기서 event.preventDefault()를 하면 onOpenChange를 부르지 않아 닫히지 않습니다.',
        },
        {
          name: 'onClick',
          type: 'MouseEventHandler<HTMLDialogElement>',
          description:
            '먼저 불립니다. preventDefault()를 하면 배경 클릭으로 닫히지 않습니다.',
        },
        {
          name: 'onClose',
          type: 'ReactEventHandler<HTMLDialogElement>',
          description:
            '먼저 불립니다. dialog가 이미 닫혔으면 이어서 onOpenChange(false)를 부릅니다.',
        },
        {
          name: 'ref',
          type: 'Ref<HTMLDialogElement>',
          description: 'dialog 요소를 받습니다.',
        },
      ]),
    },
    {
      title: 'Dialog.Title, Dialog.Description, Dialog.Actions',
      rows: [
        {
          name: 'Dialog.Title',
          type: "ComponentProps<'h2'>",
          description:
            'h2입니다. id는 항상 컴포넌트가 만든 값으로 덮어씁니다. 마운트되면 Content의 aria-labelledby가 생깁니다.',
        },
        {
          name: 'Dialog.Description',
          type: "ComponentProps<'p'>",
          description:
            'p입니다. id는 항상 컴포넌트가 만든 값입니다. 마운트되면 Content의 aria-describedby가 생깁니다.',
        },
        {
          name: 'Dialog.Actions',
          type: "ComponentProps<'div'>",
          description: '버튼들을 오른쪽 정렬로 모으는 div입니다.',
        },
      ],
    },
    {
      title: 'Dialog.Close',
      rows: defineProps<CloseProps>()([
        {
          name: 'variant',
          type: 'ButtonVariant',
          defaultValue: "'secondary'",
          description: 'Button의 variant입니다.',
        },
        {
          name: 'onClick',
          type: 'MouseEventHandler<HTMLButtonElement>',
          description:
            '먼저 불립니다. preventDefault()를 하면 닫기를 요청하지 않습니다.',
        },
      ]),
    },
  ],
  keyTable: [
    {
      keys: 'Enter, Space (열기 버튼)',
      action:
        '대화상자가 모달로 열리고 포커스가 안쪽 첫 포커스 가능 요소(이 예제에서는 닫기 버튼)로 들어갑니다. 포커스를 어디로 보낼지 코드에서 정하지 않고 브라우저의 기본 동작에 맡깁니다.',
      level: 'manual',
    },
    {
      keys: 'Tab, Shift+Tab',
      action:
        '포커스가 대화상자 안에서만 돕니다. 배경 페이지로 나가지 않습니다(브라우저의 showModal 동작). 이 예제는 포커스 가능한 요소가 닫기 하나라 같은 버튼에 머무는 것까지 확인했습니다.',
      level: 'manual',
    },
    {
      keys: 'Escape',
      action:
        'cancel 이벤트가 오면 기본 닫기를 막고 onOpenChange(false)를 부릅니다. 호출한 쪽이 open을 false로 바꿔야 닫힙니다. Content의 onCancel에서 preventDefault()를 하면 닫히지 않습니다.',
      level: 'manual',
    },
    {
      keys: 'Enter, Space (닫기 버튼)',
      action: 'onOpenChange(false)를 부릅니다.',
      level: 'manual',
    },
  ],
  decisions: [
    '네이티브 <dialog>를 쓰고 열릴 때 showModal()을, 정리할 때 close()를 부릅니다. 포커스 가두기와 배경 비활성(inert)은 코드가 아니라 브라우저가 합니다. role은 따로 주지 않고 dialog 요소의 기본 역할을 씁니다.',
    '열려 있을 때만 dialog 요소를 그립니다(open이 false면 null). 닫혀 있는 동안은 DOM에 없습니다.',
    '열림 상태는 Root가 들고 있지 않고 open과 onOpenChange를 필수로 받습니다. 열고 닫는 책임이 호출한 쪽에 있는 제어 컴포넌트입니다.',
    'Esc의 cancel 이벤트는 기본 동작(바로 닫기)을 막고 onOpenChange(false)로 바꿉니다. 그래서 상태를 바꾸지 않으면 닫히지 않고, Content의 onCancel에서 preventDefault()하면 닫기를 거부할 수 있습니다.',
    '배경 클릭 닫기는 클릭 대상이 dialog 요소 자신일 때만 입니다. 내용은 안쪽 div(body)가 감싸 padding을 가지므로, 안쪽을 누르는 클릭은 대상이 달라 닫지 않습니다. closeOnBackdropClick={false}로 끌 수 있습니다.',
    'Title과 Description이 마운트되면 Root의 상태에 기록해 Content가 aria-labelledby, aria-describedby를 붙입니다. 없으면 붙이지 않습니다.',
    '열려 있는 동안 :root에 overflow: hidden을 줘 뒤쪽 페이지가 스크롤되지 않게 합니다. 배경은 rgb(0 0 0 / 0.5)이고, 테두리는 border 토큰, 그림자는 shadow.lg입니다.',
    '닫을 때 포커스를 열기 버튼으로 돌려주는 코드는 없습니다. 브라우저에서 확인한 결과 돌아가지 않았습니다(접근성 칸 참고). 이 동작을 의도했는지는 코드에서 알 수 없습니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '열면 포커스가 대화상자 안(닫기 버튼)으로 들어갑니다. 내장 브라우저에서 열기 버튼에 포커스를 두고 Enter(라이트)와 Space(다크)로 열어 확인했습니다. 열린 상태에서 dialog:modal 일치와 포커스 위치를 읽었습니다.',
        level: 'manual',
      },
      {
        text: 'Tab을 네 번 눌러도 포커스가 대화상자 밖으로 나가지 않았습니다(닫기 버튼 하나뿐인 예제). 배경 비활성은 열린 dialog가 :modal에 일치하는 것으로 확인했습니다.',
        level: 'manual',
      },
      {
        text: 'Esc로 닫힙니다. 내장 브라우저에서 Esc를 눌러 dialog가 사라지는 것을 확인했습니다. 닫기 버튼도 Enter로 닫혔습니다(다크). dialog.test.tsx와 dialog-page.test.tsx가 cancel 이벤트로 닫기 요청을 검사합니다.',
        level: 'manual',
      },
      {
        text: '닫은 뒤 포커스가 열기 버튼으로 돌아오지 않았습니다. Esc로 닫았을 때(라이트)와 닫기 버튼으로 닫았을 때(다크) 모두 document.activeElement가 body였습니다. 키보드 사용자는 닫을 때마다 페이지 처음부터 다시 Tab으로 찾아가야 합니다. 컴포넌트 코드 문제로 보고 PR 본문에 적었고 이 이슈에서는 고치지 않았습니다.',
        level: 'manual',
      },
      {
        text: '열린 대화상자(dialog 요소)는 tabIndex=-1이고 포커스를 받으면 accent 색 2px outline이 보입니다. 안쪽 버튼의 포커스 표시는 Button의 것입니다.',
        level: 'none',
      },
    ],
    screenReader: [
      {
        text: 'Title과 Description이 있으면 dialog에 aria-labelledby, aria-describedby가 붙고 가리키는 id가 실제 요소와 이어집니다. 없으면 붙지 않습니다(dialog.test.tsx와 dialog-page.test.tsx가 검사). 열린 상태의 속성은 내장 브라우저에서도 읽었습니다.',
        level: 'auto',
      },
      {
        text: '역할은 dialog 요소의 기본 역할입니다. role 속성을 따로 주지 않습니다. 닫기 버튼의 이름은 안에 든 글자("닫기")입니다.',
        level: 'none',
      },
      {
        text: '이 페이지는 dialog-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(닫힌 상태, 색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인). 열린 상태의 axe 검사는 하지 않았습니다.',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다. 열 때 안내와 닫을 때 읽는 위치는 확인하지 못했습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '제목·내용 글자(text)는 배경(bg) 위에서 라이트 약 15.82:1, 다크 약 12.26:1이고, 설명 글자(textDim)는 라이트 약 5.27:1, 다크 약 5.62:1로 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '대화상자 테두리(border 토큰)는 배경(bg)과 라이트 약 1.23:1, 다크 약 1.24:1입니다(contrast 함수로 직접 계산). 3:1에 못 미칩니다. 대화상자는 그림자와 어두운 배경막으로도 구분되지만, 이 테두리가 정보 전달에 필요한 경계인지는 판단이 필요합니다.',
        level: 'manual',
      },
      {
        text: '배경막(rgb(0 0 0 / 0.5)) 위에서 대화상자가 구분되는 정도는 계산하지 않았습니다.',
        level: 'none',
      },
    ],
  },
};
