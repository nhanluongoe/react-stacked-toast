// Inspired by react-hot-toast library
import * as React from 'react';
import { dispatch, useStore } from './store';
import { ToastArg, ToastOptions, ToasterType, ToastsOptions } from './types';
import { genId } from './utils';

const DEFAULT_DURATION = 3000;

type Message = string | ToastOptions;
export interface PromiseMessages<T, E = unknown> {
  loading: Message;
  success: Message | ((value: T) => Message);
  error: Message | ((reason: E) => Message);
}

function optionsFor(message: Message): ToastOptions {
  return typeof message === 'string' ? { title: message } : message;
}

function createHandler(type: ToasterType) {
  return (arg: ToastArg) => {
    const id = (typeof arg === 'object' && arg.id) || genId();
    const base = { type, createdAt: Date.now(), visible: true, id };
    const toast =
      typeof arg === 'function'
        ? { ...arg(base), ...base }
        : { ...base, ...optionsFor(arg), id };
    dispatch({ type: 'UPSERT_TOAST', toast });
    return id;
  };
}

const defaultHandler = createHandler('default');
const toast = (arg: ToastArg) => defaultHandler(arg);
toast.error = createHandler('error');
toast.success = createHandler('success');
toast.loading = createHandler('loading');
toast.warning = createHandler('warning');

toast.promise = <T, E = unknown>(
  promise: Promise<T>,
  content: PromiseMessages<T, E>
) => {
  const loading = optionsFor(content.loading);
  const id = toast.loading({
    ...loading,
    duration: loading.duration ?? Infinity,
  });
  const settle = (type: 'success' | 'error', message: Message) => {
    // Replace the loading content so its duration, icon and description do not leak.
    dispatch({
      type: 'UPSERT_TOAST',
      replace: true,
      toast: {
        ...optionsFor(message),
        id,
        type,
        visible: true,
        createdAt: Date.now(),
      },
    });
  };
  promise.then(
    (value) =>
      settle(
        'success',
        typeof content.success === 'function'
          ? content.success(value)
          : content.success
      ),
    (reason) =>
      settle(
        'error',
        typeof content.error === 'function'
          ? content.error(reason)
          : content.error
      )
  );
  return promise;
};

toast.update = (id: string, options: ToastOptions) => {
  dispatch({
    type: 'UPDATE_TOAST',
    toast: { ...options, id, visible: true, createdAt: Date.now() },
  });
};

toast.remove = (toastId?: string) => {
  dispatch({ type: 'REMOVE_TOAST', toastId });
};

toast.dismiss = (toastId?: string) => {
  dispatch({ type: 'DISMISS_TOAST', toastId });
};

export type ToastHandler = typeof toast;

// Multiple mounted viewports can be focused and hovered at the same time.
let pausedViewports = 0;
export function usePause(paused: boolean) {
  React.useEffect(() => {
    if (!paused) return;
    pausedViewports += 1;
    if (pausedViewports === 1) dispatch({ type: 'PAUSE', time: Date.now() });
    return () => {
      pausedViewports -= 1;
      if (pausedViewports === 0) dispatch({ type: 'RESUME', time: Date.now() });
    };
  }, [paused]);
}

function useToast(toastOptions: ToastsOptions = {}) {
  const { toasts, pausedAt } = useStore(toastOptions);
  React.useEffect(() => {
    if (pausedAt !== undefined) return;
    const timeouts = toasts.map((t) => {
      if (!t.visible || t.duration === Infinity) return;
      const remaining =
        (t.duration ?? DEFAULT_DURATION) - (Date.now() - t.createdAt);
      if (remaining <= 0) {
        toast.dismiss(t.id);
        return;
      }
      return setTimeout(() => toast.dismiss(t.id), remaining);
    });
    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, [toasts, pausedAt]);

  return { toasts, toast, dismiss: toast.dismiss };
}

export { toast, useToast };
