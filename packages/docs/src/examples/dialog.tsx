import { Button, Dialog } from '@seh-ui/react';
import { useState } from 'react';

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
