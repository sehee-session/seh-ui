import {
  Button,
  confirm,
  Confirm,
  type ConfirmOptions,
  ConfirmProvider,
  vars,
} from '@seh-ui/react';
import { type ComponentProps, useState } from 'react';

import { defineProps, type PageMeta, unionType } from '../page-meta';

type ConfirmProps = ComponentProps<typeof Confirm>;

const variants = ['primary', 'secondary', 'danger'] as const;

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));

const ConfirmExample = () => {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('아직 확인한 것이 없습니다.');

  const publish = async () => {
    const confirmed = await confirm.open({
      title: '발행할까요?',
      description: '발행하면 모두가 볼 수 있어요.',
      confirmText: '발행하기',
      onConfirm: wait,
    });

    setResult(confirmed ? '발행했습니다.' : '발행을 취소했습니다.');
  };

  return (
    <>
      <ConfirmProvider />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: vars.spacing.sm }}>
        <Confirm
          trigger={<Button variant="danger">삭제</Button>}
          title="삭제할까요?"
          description="되돌릴 수 없어요."
          confirmText="삭제하기"
          confirmVariant="danger"
          onConfirm={async () => {
            await wait();
            setResult('삭제했습니다.');
          }}
        />
        <Button onClick={publish}>confirm.open으로 열기</Button>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          open으로 열기
        </Button>
        <Confirm
          open={open}
          onOpenChange={setOpen}
          title="나갈까요?"
          description="작성한 내용이 사라져요."
          onConfirm={() => {
            setResult('나갔습니다.');
            setOpen(false);
          }}
        />
      </div>
      <p>{result}</p>
    </>
  );
};

export default ConfirmExample;

export const meta: PageMeta = {
  usage: [
    '세 가지 방법으로 엽니다. 이 페이지의 버튼이 순서대로 그 예입니다. 1) trigger에 버튼을 넘기면 Confirm이 그 버튼을 눌렀을 때 열립니다. 2) open과 onOpenChange로 호출한 쪽이 열림 상태를 들고 있습니다. 3) confirm.open({ ... })을 부르면 Promise가 돌아오고, 확인하면 true, 취소하면 false로 끝납니다.',
    'trigger와 open·onOpenChange는 함께 쓸 수 없습니다(타입이 막습니다). 둘 중 하나만 줍니다.',
    'confirm.open을 쓰려면 앱 어딘가에 <ConfirmProvider />를 한 번 둡니다. Provider는 props가 없고, 요청을 한 번에 하나씩 차례로 보여 줍니다. Provider가 없으면 confirm.open의 Promise는 끝나지 않습니다.',
    'onConfirm이 Promise를 돌려주면 끝날 때까지 확인·취소 버튼이 비활성이 되고 확인 버튼 글자가 "처리 중..."으로 바뀝니다. 끝나면 닫힙니다. trigger 방식은 스스로 닫고, open 방식은 onConfirm 안에서 호출한 쪽이 닫아야 합니다(이 페이지의 "나갈까요?" 예제처럼).',
    'onConfirm이 에러를 던지면 에러를 삼키고 닫지 않은 채 버튼만 다시 활성이 됩니다. 사용자에게 보이는 에러 안내는 없습니다. 실패를 알리려면 onConfirm 안에서 직접 처리합니다.',
    'title과 description은 문자열(string)입니다. 이름과 설명으로 연결되기 때문에 ReactNode를 받지 않습니다.',
  ],
  propTables: [
    {
      title: 'Confirm',
      rows: defineProps<ConfirmProps>()([
        {
          name: 'trigger',
          type: 'ReactElement',
          description:
            '누르면 열리는 요소입니다. open과 함께 쓸 수 없습니다. Confirm이 aria-haspopup="dialog"를 붙이고 onClick을 이어 붙입니다. 요소 자신의 onClick에서 preventDefault()를 하면 열지 않습니다.',
        },
        {
          name: 'open',
          type: 'boolean',
          description:
            '열려 있는지 정합니다. onOpenChange와 함께 줍니다. trigger와 함께 쓸 수 없습니다.',
        },
        {
          name: 'onOpenChange',
          type: '(open: boolean) => void',
          description:
            '취소, Esc로 닫으려 할 때 false로 불립니다. 처리 중에는 부르지 않습니다. 확인이 끝나도 부르지 않으므로 닫는 일은 onConfirm 안에서 합니다.',
        },
        {
          name: 'title',
          type: 'string',
          description: '제목입니다. 필수입니다. 대화상자의 이름이 됩니다.',
        },
        {
          name: 'description',
          type: 'string',
          description: '설명입니다. 필수입니다. 대화상자의 설명이 됩니다.',
        },
        {
          name: 'confirmText',
          type: 'string',
          defaultValue: "'확인'",
          description: '확인 버튼의 글자입니다.',
        },
        {
          name: 'cancelText',
          type: 'string',
          defaultValue: "'취소'",
          description: '취소 버튼의 글자입니다.',
        },
        {
          name: 'confirmVariant',
          type: unionType(variants),
          defaultValue: "'primary'",
          description:
            '확인 버튼의 variant입니다. 취소 버튼은 항상 secondary입니다.',
        },
        {
          name: 'onConfirm',
          type: '() => void | Promise<void>',
          description:
            '확인을 눌렀을 때 불립니다. 필수입니다. Promise를 돌려주면 끝날 때까지 처리 중이 됩니다.',
        },
      ]),
    },
    {
      title: 'confirm.open(options)',
      rows: defineProps<ConfirmOptions>()([
        {
          name: 'title',
          type: 'string',
          description: '제목입니다. 필수입니다.',
        },
        {
          name: 'description',
          type: 'string',
          description: '설명입니다. 필수입니다.',
        },
        {
          name: 'confirmText',
          type: 'string',
          defaultValue: "'확인'",
          description: '확인 버튼의 글자입니다.',
        },
        {
          name: 'cancelText',
          type: 'string',
          defaultValue: "'취소'",
          description: '취소 버튼의 글자입니다.',
        },
        {
          name: 'confirmVariant',
          type: unionType(variants),
          defaultValue: "'primary'",
          description: '확인 버튼의 variant입니다.',
        },
        {
          name: 'onConfirm',
          type: '() => void | Promise<void>',
          description:
            '선택입니다. 확인했을 때 먼저 실행되고(끝날 때까지 처리 중), 그 뒤에 Promise가 true로 끝납니다. 던지면 Promise는 끝나지 않고 대화상자가 열린 채 남습니다.',
        },
      ]),
    },
    {
      title: 'confirm.open()의 반환값',
      rows: [
        {
          name: 'Promise<boolean>',
          type: 'boolean',
          description:
            '확인하면 true, 취소나 Esc로 닫으면 false입니다. 이 페이지의 "발행할까요?" 예제는 이 값으로 결과 글을 바꿉니다.',
        },
      ],
    },
  ],
  keyTable: [
    {
      keys: 'Enter, Space (트리거 또는 열기 버튼)',
      action:
        '대화상자가 모달로 열리고 포커스가 취소 버튼으로 갑니다. 코드가 열자마자 취소 버튼에 focus()를 부릅니다.',
      level: 'manual',
    },
    {
      keys: 'Tab, Shift+Tab',
      action:
        '취소와 확인 두 버튼 사이에서만 돕니다. 배경 페이지로 나가지 않습니다(브라우저의 showModal 동작).',
      level: 'manual',
    },
    {
      keys: 'Escape',
      action:
        '취소와 같습니다. keydown과 cancel 이벤트를 모두 막고 취소를 요청해 onOpenChange(false)가 불립니다(confirm.open이면 Promise가 false로 끝납니다). 처리 중에는 닫지 않습니다.',
      level: 'manual',
    },
    {
      keys: 'Enter, Space (확인 버튼)',
      action:
        '확인합니다. onConfirm이 끝날 때까지 두 버튼이 비활성이 되고 포커스는 대화상자 자체로 옮겨 갑니다.',
      level: 'manual',
    },
  ],
  decisions: [
    '네이티브 <dialog>를 쓰고 열릴 때 showModal()을, 정리할 때 close()를 부릅니다. role은 "alertdialog"이고 aria-labelledby, aria-describedby가 제목과 설명에 항상 연결됩니다(id는 useId). Dialog와 달리 제목과 설명이 필수인 이유입니다.',
    '처음 포커스는 취소 버튼입니다. 파괴적일 수 있는 확인 버튼이 아니라 안전한 쪽에 둡니다. 코드의 cancelRef.focus() 한 줄이고 이유는 코드에 적혀 있지 않아 추론입니다.',
    'Esc는 keydown과 cancel 이벤트 둘 다 직접 처리해 취소로 바꿉니다. 배경(바깥) 클릭으로는 닫히지 않습니다. 닫기 버튼도 따로 없고 취소 버튼이 그 역할을 합니다. 확인을 받아야 하는 대화상자라 바깥을 눌러 실수로 닫히지 않게 한 것으로 보이지만 이유는 코드에 없어 추론입니다.',
    '처리 중에는 두 버튼을 disabled로 하고 확인 글자를 "처리 중..."으로 바꾸며 포커스를 대화상자로 옮깁니다. 브라우저가 대화상자를 닫으면 다시 showModal()로 열고, 취소는 무시합니다. 그래서 처리 중에는 닫을 수 없습니다. 비활성이 되는 버튼에 포커스가 남아 사라지는 일을 피하려고 포커스를 옮기는 것으로 보이지만 추론입니다.',
    'trigger 방식은 클릭 때 버튼 자신에게 focus()를 먼저 부르고 엽니다. 닫을 때 포커스가 열기 버튼으로 돌아오는 것을 이 focus() 덕분이라고 단정할 수는 없지만, 브라우저에서 세 방식 모두 돌아오는 것을 확인했습니다(접근성 칸). 이유는 추론입니다.',
    'confirm.open은 함수 API입니다. 요청을 모듈 안의 대기열에 쌓고 ConfirmProvider가 맨 앞 하나를 같은 Confirm 컴포넌트로 보여 줍니다. 요청마다 key가 달라 새 대화상자로 다시 그려집니다.',
    '테두리는 border 토큰, 모서리는 radius.lg, 그림자는 shadow.lg이고 열려 있는 동안 :root가 overflow: hidden이 되어 뒤 페이지가 스크롤되지 않습니다. 너비는 24rem 또는 화면 폭에서 spacing.xl을 뺀 값 중 작은 쪽입니다.',
  ],
  a11y: {
    keyboard: [
      {
        text: '열 때 포커스가 취소 버튼으로 들어갑니다. 내장 브라우저에서 세 방식(trigger, confirm.open, open)을 Enter로 열고 라이트·다크에서 확인했습니다. 파괴적인 "삭제하기" 버튼이 아니라 취소 쪽입니다.',
        level: 'manual',
      },
      {
        text: '닫을 때 포커스가 연 버튼으로 돌아옵니다. Esc로 닫았을 때 trigger 방식은 "삭제" 버튼으로, confirm.open 방식은 "confirm.open으로 열기" 버튼으로, open 방식은 "open으로 열기" 버튼으로 돌아온 것을 내장 브라우저에서 읽었습니다(trigger 방식은 라이트·다크, 나머지는 다크). 확인 버튼으로 닫는 경우도 "삭제" 버튼으로 돌아왔습니다.',
        level: 'manual',
      },
      {
        text: 'Tab으로 취소 → 확인 버튼 → 취소 순으로 돌고 대화상자 밖으로 나가지 않았습니다. 배경은 열린 dialog가 :modal에 일치하는 것으로 비활성임을 확인했습니다.',
        level: 'manual',
      },
      {
        text: 'Esc로 닫힙니다(내장 브라우저에서 확인). 처리 중(onConfirm이 끝나기 전)에 Esc가 닫지 않는 것은 confirm-page.test.tsx가 검사합니다. 내장 브라우저에서는 처리 중인 1초 안에 Esc를 누르지 못해 확인하지 못했습니다.',
        level: 'auto',
      },
      {
        text: '처리가 시작되면 포커스가 대화상자 자체(DIALOG)로 옮겨 가는 것을 내장 브라우저에서 읽었습니다. 포커스를 받는 대화상자에는 accent 색 2px outline이 있습니다. 비활성이 된 버튼은 포커스를 받지 못합니다.',
        level: 'manual',
      },
    ],
    screenReader: [
      {
        text: 'role="alertdialog"이고 aria-labelledby(제목), aria-describedby(설명)가 항상 연결됩니다. 내장 브라우저에서 열린 대화상자의 role 속성을 읽었고, confirm.test.tsx와 confirm-page.test.tsx가 이름과 설명을 검사합니다.',
        level: 'auto',
      },
      {
        text: 'confirm.open이 Promise로 결과를 돌려주는 방식은 호출한 코드에서 쓰는 값이고 스크린 리더에는 따로 알리지 않습니다. 처리 중 "처리 중..." 글자로 바뀌지만 aria-live로 알리지 않아, 스크린 리더가 이 변화를 읽어 주는지 확인하지 못했습니다.',
        level: 'none',
      },
      {
        text: '이 페이지는 confirm-page.test.tsx가 axe로 라이트·다크 모두 위반이 없음을 검사합니다(닫힌 상태, 색 대비 규칙은 jsdom에서 계산하지 못해 끄고 아래 값으로 따로 확인). 열린 상태의 axe 검사는 하지 않았습니다.',
        level: 'auto',
      },
      {
        text: '실제 스크린 리더(VoiceOver 등)로 읽어 본 적은 없습니다.',
        level: 'none',
      },
    ],
    contrast: [
      {
        text: '제목·설명 글자(text)는 배경(bg) 위에서 라이트 약 15.82:1, 다크 약 12.26:1로 4.5:1 이상입니다(color.test.ts). 확인 버튼 글자(onAccent)는 accent·danger 배경 위에서 4.5:1 이상입니다(color.test.ts).',
        level: 'auto',
      },
      {
        text: '대화상자 테두리(border 토큰)는 배경(bg)과 라이트 약 1.23:1, 다크 약 1.24:1입니다(contrast 함수로 직접 계산). 3:1에 못 미칩니다. 어두운 배경막과 그림자가 함께 있어 구분은 되지만 이 테두리가 정보 전달에 필요한 경계인지는 판단이 필요합니다.',
        level: 'manual',
      },
      {
        text: '취소(secondary) 버튼의 글자·테두리 대비는 계산하지 않았습니다.',
        level: 'none',
      },
    ],
  },
};
