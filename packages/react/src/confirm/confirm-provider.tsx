import { useSyncExternalStore } from 'react';
import { Confirm } from './confirm';
import {
  getServerSnapshot,
  getSnapshot,
  settle,
  subscribe,
} from './confirm-store';

export const ConfirmProvider = () => {
  const request = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  if (!request) return null;

  const { id, onConfirm, resolve: _resolve, ...props } = request;

  return (
    <Confirm
      {...props}
      key={id}
      open
      onOpenChange={() => settle(id, false)}
      onConfirm={async () => {
        await onConfirm?.();
        settle(id, true);
      }}
    />
  );
};
