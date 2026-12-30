import React from 'react';
import { Toast, ToastsOptions } from './types';

export const TOAST_EXPIRE_DISMISS_DELAY = 1000;

type Action =
  | { type: 'UPSERT_TOAST'; toast: Toast; replace?: boolean }
  | { type: 'UPDATE_TOAST'; toast: Partial<Toast> & Pick<Toast, 'id'> }
  | { type: 'REMOVE_TOAST' | 'DISMISS_TOAST'; toastId?: string }
  | { type: 'PAUSE' | 'RESUME'; time: number }
  | { type: 'UPDATE_TOAST_LIMIT'; toastLimit: number };

export interface State {
  toasts: Toast[];
  pausedAt: number | undefined;
  toastLimit: number;
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'UPSERT_TOAST':
    case 'UPDATE_TOAST': {
      const { toast } = action;
      const index = state.toasts.findIndex((t) => t.id === toast.id);
      if (index < 0) {
        if (action.type === 'UPDATE_TOAST') return state;
        return {
          ...state,
          toasts: [action.toast, ...state.toasts].slice(0, state.toastLimit),
        };
      }

      const toasts = state.toasts.slice();
      toasts[index] =
        action.type === 'UPSERT_TOAST' && action.replace
          ? action.toast
          : { ...toasts[index], ...toast };
      return { ...state, toasts };
    }

    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          action.toastId === undefined || action.toastId === t.id
            ? { ...t, visible: false }
            : t
        ),
      };

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(
          (t) => action.toastId !== undefined && t.id !== action.toastId
        ),
      };

    case 'PAUSE':
      return state.pausedAt === undefined
        ? { ...state, pausedAt: action.time }
        : state;

    case 'RESUME': {
      const { pausedAt } = state;
      if (pausedAt === undefined) return state;
      return {
        ...state,
        pausedAt: undefined,
        toasts: state.toasts.map((toast) => ({
          ...toast,
          // Toasts created during a pause start counting down on resume.
          createdAt: action.time - Math.max(0, pausedAt - toast.createdAt),
        })),
      };
    }

    case 'UPDATE_TOAST_LIMIT': {
      const toastLimit = Number.isNaN(action.toastLimit)
        ? 3
        : Math.max(0, Math.floor(action.toastLimit));
      if (state.toastLimit === toastLimit) return state;
      return {
        ...state,
        toastLimit,
        toasts: state.toasts.slice(0, toastLimit),
      };
    }
  }
};

const listeners = new Set<() => void>();
let memoryState: State = { toasts: [], pausedAt: undefined, toastLimit: 3 };
const getSnapshot = () => memoryState;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

// React 17 fallback. Check for updates between render and subscription.
const useStoreSnapshot: typeof React.useSyncExternalStore =
  React.useSyncExternalStore ??
  ((subscribeToStore, getStoreSnapshot) => {
    const [state, setState] = React.useState(getStoreSnapshot);
    React.useEffect(() => {
      const update = () => setState(getStoreSnapshot());
      const unsubscribe = subscribeToStore(update);
      update();
      return unsubscribe;
    }, [getStoreSnapshot, subscribeToStore]);
    return state;
  });

const removals = new Map<string, ReturnType<typeof setTimeout>>();

// Only dismissed toasts still in the stack should have an exit timer.
function syncRemovals(toasts: Toast[]) {
  const dismissed = new Set(toasts.filter((t) => !t.visible).map((t) => t.id));
  removals.forEach((timeout, id) => {
    if (!dismissed.has(id)) {
      clearTimeout(timeout);
      removals.delete(id);
    }
  });
  dismissed.forEach((toastId) => {
    if (removals.has(toastId)) return;
    removals.set(
      toastId,
      setTimeout(() => {
        dispatch({ type: 'REMOVE_TOAST', toastId });
      }, TOAST_EXPIRE_DISMISS_DELAY)
    );
  });
}

export function dispatch(action: Action) {
  const next = reducer(memoryState, action);
  if (next === memoryState) return;
  memoryState = next;
  syncRemovals(next.toasts);
  listeners.forEach((listener) => listener());
}

export const useStore = (options: ToastsOptions = {}): State => {
  const state = useStoreSnapshot(subscribe, getSnapshot, getSnapshot);
  const { toastLimit = 3, icon, style, className, duration } = options;
  React.useEffect(() => {
    dispatch({ type: 'UPDATE_TOAST_LIMIT', toastLimit });
  }, [toastLimit]);

  const toasts = React.useMemo(
    () =>
      state.toasts.map((t) => ({
        ...t,
        icon: t.icon === undefined ? icon : t.icon,
        className: t.className ?? className,
        duration: t.duration ?? duration,
        style: { ...style, ...t.style },
      })),
    [state.toasts, icon, className, duration, style]
  );

  return { ...state, toasts };
};
