import type * as React from 'react';
import {
  addToast,
  DEFAULT_DURATION,
  getSnapshot,
  removeAllToasts,
  removeToast,
  type ToastItem,
  type ToastType,
  updateToast,
} from './toast-store';

export type ToastOptions = {
  id?: string;
  description?: React.ReactNode;
  duration?: number;
};

let sequence = 0;

const createId = () => `toast-${++sequence}`;

const createToast = (
  type: ToastType,
  message: React.ReactNode,
  options: ToastOptions = {},
) => {
  const id = options.id ?? createId();

  const item: ToastItem = {
    id,
    type,
    message,
    description: options.description,
    duration:
      options.duration ?? (type === 'loading' ? Infinity : DEFAULT_DURATION),
    visible: true,
  };

  if (getSnapshot().some((toast) => toast.id === id)) {
    updateToast(id, item);
  } else {
    addToast(item);
  }

  return id;
};

const creator =
  (type: ToastType) => (message: React.ReactNode, options?: ToastOptions) =>
    createToast(type, message, options);

export const toast = Object.assign(creator('default'), {
  info: creator('info'),
  success: creator('success'),
  error: creator('error'),
  warning: creator('warning'),
  loading: creator('loading'),
  dismiss: (id?: string) => {
    if (id === undefined) {
      removeAllToasts();
    } else {
      removeToast(id);
    }
  },
});
