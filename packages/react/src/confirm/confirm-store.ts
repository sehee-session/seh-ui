import type { ConfirmVariant } from './confirm';

export type ConfirmOptions = {
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: ConfirmVariant;
  onConfirm?: () => void | Promise<void>;
};

type ConfirmRequest = ConfirmOptions & {
  id: number;
  resolve: (confirmed: boolean) => void;
};

let requests: ConfirmRequest[] = [];
let sequence = 0;

const listeners = new Set<() => void>();

const update = (next: ConfirmRequest[]) => {
  requests = next;
  listeners.forEach((listener) => listener());
};

export const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export const getSnapshot = () => requests.at(0);

export const getServerSnapshot = () => undefined;

export const settle = (id: number, confirmed: boolean) => {
  const request = requests.find((item) => item.id === id);
  if (!request) return;

  update(requests.filter((item) => item !== request));
  request.resolve(confirmed);
};

export const confirm = {
  open: (options: ConfirmOptions) =>
    new Promise<boolean>((resolve) => {
      update([...requests, { ...options, id: ++sequence, resolve }]);
    }),
};
