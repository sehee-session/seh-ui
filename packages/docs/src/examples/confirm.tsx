import { Button, Confirm, vars } from '@seh-ui/react';
import { useState } from 'react';

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 1000));

const ConfirmExample = () => {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('아직 확인한 것이 없습니다.');

  return (
    <>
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
