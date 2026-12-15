import { Button, toast, ToastProvider, vars } from '@seh-ui/react';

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
