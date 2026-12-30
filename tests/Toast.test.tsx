import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import toast, { Toaster, useToast } from '../src';

let now = 1000;

const advanceToastTime = (ms: number) => {
  now += ms;
  vi.advanceTimersByTime(ms);
};

beforeEach(() => {
  cleanup();
  toast.remove();
  now = 1000;
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  vi.spyOn(Date, 'now').mockImplementation(() => now);
});

afterEach(() => {
  toast.remove();
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('renders success toast correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.success({ title: 'Success!' });
  });

  expect(screen.getByText(/success/i)).toBeInTheDocument();
});

it('renders error toast correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.error({ title: 'Error!' });
  });

  expect(screen.getByText(/error/i)).toBeInTheDocument();
});

it('renders warning toast correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.warning({ title: 'Warning!' });
  });

  expect(screen.getByText(/warning/i)).toBeInTheDocument();
});

it('renders loading toast correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.loading({ title: 'Loading' });
  });

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});

it('renders stacked toasts correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.success({ title: 'Success!' });
    toast.error({ title: 'Error!' });
    toast.warning({ title: 'Warning!' });
  });

  expect(screen.getByText(/success/i)).toBeInTheDocument();
  expect(screen.getByText(/error/i)).toBeInTheDocument();
  expect(screen.getByText(/warning/i)).toBeInTheDocument();
});

it('updates every mounted toaster from the shared store', () => {
  render(
    <>
      <Toaster />
      <Toaster />
    </>
  );

  act(() => {
    toast.success({
      title: 'Shared toast',
      duration: Infinity,
    });
  });

  expect(screen.getAllByText(/shared toast/i)).toHaveLength(2);
});

it('renders only 3 toasts stacking correctly', () => {
  render(<Toaster />);

  act(() => {
    toast.success({ title: 'Success!' });
    toast.error({ title: 'Error!' });
    toast.warning({ title: 'Warning!' });
    toast.loading({ title: 'Loading' });
  });

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(screen.getByText(/error/i)).toBeInTheDocument();
  expect(screen.getByText(/warning/i)).toBeInTheDocument();
  expect(screen.queryByText(/success/i)).not.toBeInTheDocument();
});

it('renders custom limit of toasts correctly', () => {
  render(<Toaster toastOptions={{ toastLimit: 4 }} />);

  act(() => {
    toast.success({ title: 'Success!' });
    toast.error({ title: 'Error!' });
    toast.warning({ title: 'Warning!' });
    toast.loading({ title: 'Loading' });
  });

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(screen.getByText(/error/i)).toBeInTheDocument();
  expect(screen.getByText(/warning/i)).toBeInTheDocument();
  expect(screen.getByText(/success/i)).toBeInTheDocument();
});

it('renders toasts with custom icon correctly', () => {
  render(<Toaster />);

  act(() => {
    toast({ title: 'Success!', icon: <div>👍</div> });
  });

  expect(screen.getByText(/👍/i)).toBeInTheDocument();
});

it('pause toasts correctly', () => {
  render(<Toaster />);

  act(() => {
    toast({ title: 'hover' });
  });

  const toastElement = screen.getByText(/hover/i);
  expect(toastElement).toBeInTheDocument();

  act(() => {
    fireEvent.mouseEnter(toastElement);
  });
  act(() => {
    advanceToastTime(60 * 1000);
  });
  expect(toastElement).toBeInTheDocument();

  act(() => {
    fireEvent.mouseLeave(toastElement);
  });
  act(() => {
    advanceToastTime(5 * 1000);
  });
  expect(toastElement).not.toBeInTheDocument();
});

it('removes a toast after dismissing an updated toast with the same id', () => {
  render(<Toaster />);

  act(() => {
    toast.loading({
      id: 'same-toast',
      title: 'Working',
      duration: Infinity,
    });
  });

  expect(screen.getByText(/working/i)).toBeInTheDocument();

  act(() => {
    toast.dismiss('same-toast');
    advanceToastTime(500);
    toast.success({
      id: 'same-toast',
      title: 'Done',
      duration: Infinity,
    });
    advanceToastTime(1000);
  });

  expect(screen.getByText(/done/i)).toBeInTheDocument();

  act(() => {
    toast.dismiss('same-toast');
    advanceToastTime(1000);
  });

  expect(screen.queryByText(/done/i)).not.toBeInTheDocument();
});

it('preserves duration across multiple pauses', () => {
  render(<Toaster />);

  act(() => {
    toast({
      title: 'Multiple pauses',
      duration: 3000,
    });
  });

  const toastElement = screen.getByText(/multiple pauses/i);

  act(() => {
    advanceToastTime(1000);
  });
  act(() => {
    fireEvent.mouseEnter(toastElement);
  });
  act(() => {
    advanceToastTime(1000);
  });
  act(() => {
    fireEvent.mouseLeave(toastElement);
  });
  act(() => {
    advanceToastTime(1000);
  });
  act(() => {
    fireEvent.mouseEnter(toastElement);
  });
  act(() => {
    advanceToastTime(1000);
  });
  act(() => {
    fireEvent.mouseLeave(toastElement);
  });
  act(() => {
    advanceToastTime(999);
  });

  expect(toastElement).toBeInTheDocument();

  act(() => {
    advanceToastTime(1001);
  });

  expect(toastElement).not.toBeInTheDocument();
});

it('starts a full duration on resume for a toast created during a pause', () => {
  render(<Toaster />);
  act(() => {
    toast('First');
  });
  const list = screen.getByRole('list');
  fireEvent.mouseEnter(list);
  act(() => advanceToastTime(60000));
  act(() => {
    toast('Second');
  });
  act(() => advanceToastTime(1000));
  fireEvent.mouseLeave(list);
  act(() => advanceToastTime(2999));
  expect(screen.getAllByRole('status')).toHaveLength(2);
  act(() => advanceToastTime(1));
  expect(screen.queryByRole('status')).toBeNull();
});

it('resumes the timer after a hovered toaster unmounts', () => {
  const view = render(<Toaster />);
  act(() => {
    toast('Before');
  });
  fireEvent.mouseEnter(screen.getByRole('list'));
  act(() => advanceToastTime(10000));
  view.unmount();
  render(<Toaster />);
  act(() => {
    toast('After');
  });
  act(() => advanceToastTime(4000));
  expect(screen.queryByText('Before')).toBeNull();
  expect(screen.queryByText('After')).toBeNull();
});

it('immediately applies a smaller limit and cancels evicted exit timers', () => {
  const { rerender } = render(<Toaster />);
  act(() => {
    toast({ id: 'reuse', title: 'old' });
    toast.dismiss('reuse');
    toast('second');
    toast('third');
  });
  rerender(<Toaster toastOptions={{ toastLimit: 1 }} />);
  expect(screen.queryByText('second')).toBeNull();
  expect(screen.queryByText('old')).toBeNull();
  expect(screen.getByText('third')).toBeInTheDocument();
  act(() => {
    toast({ id: 'reuse', title: 'new' });
  });
  act(() => advanceToastTime(1000));
  expect(screen.getByText('new')).toBeInTheDocument();
});

it('can update a dismissing toast, remove one immediately and ignore unknown IDs', () => {
  render(<Toaster />);
  act(() => {
    toast({ id: 'first', title: 'Initial', description: 'Keep me' });
    toast({ id: 'other', title: 'Other' });
    toast.dismiss('first');
    toast.update('first', { title: 'Updated' });
    toast.update('unknown', { title: 'Missing' });
    toast.remove('other');
  });
  expect(screen.queryByText('Other')).toBeNull();
  act(() => advanceToastTime(1000));
  expect(screen.getAllByRole('status')).toHaveLength(1);
  expect(screen.getByText('Updated')).toBeInTheDocument();
  expect(screen.getByText('Keep me')).toBeInTheDocument();
});

it('keeps slow promises visible, replaces loading content and respects the global result duration', async () => {
  render(<Toaster toastOptions={{ duration: 500 }} />);
  let resolve!: (value: string) => void;
  const pending = new Promise<string>((done) => {
    resolve = done;
  });
  act(() => {
    const result = toast.promise(pending, {
      loading: { title: 'Saving', description: 'Please wait' },
      success: (value) => `Saved ${value}`,
      error: 'Failed',
    });
    expect(result).toBe(pending);
  });
  act(() => advanceToastTime(60000));
  expect(screen.getByText('Saving')).toBeInTheDocument();
  await act(async () => {
    resolve('file');
    await pending;
  });
  expect(screen.queryByText('Please wait')).toBeNull();
  expect(screen.getByText('Saved file')).toBeInTheDocument();
  act(() => advanceToastTime(1500));
  expect(screen.queryByText('Saved file')).toBeNull();
});

it('handles rejection callbacks and preserves the original rejection', async () => {
  render(<Toaster />);
  const error = new Error('offline');
  await act(async () => {
    const result = toast.promise(Promise.reject(error), {
      loading: 'Saving',
      success: 'Saved',
      error: (reason: Error) => ({ title: reason.message }),
    });
    await expect(result).rejects.toBe(error);
  });
  expect(screen.getByRole('alert')).toHaveTextContent('offline');
  expect(screen.queryByText('Saving')).toBeNull();
});

it('exposes a headless renderer with merged options', () => {
  function Custom() {
    const { toasts, dismiss } = useToast({ className: 'notice' });
    return (
      <>
        {toasts
          .filter((t) => t.visible)
          .map((t) => (
            <button
              key={t.id}
              className={t.className}
              onClick={() => dismiss(t.id)}
            >
              {t.title}
            </button>
          ))}
      </>
    );
  }
  render(<Custom />);
  act(() => {
    toast('Hello');
  });
  const button = screen.getByRole('button');
  expect(button).toHaveClass('notice');
  fireEvent.click(button);
  expect(screen.queryByRole('button')).toBeNull();
});

it('pauses on keyboard focus and supports Escape and the close button', () => {
  render(<Toaster closeButton />);
  act(() => {
    toast('One');
    toast('Two');
  });
  const [first, second] = screen.getAllByRole('button', {
    name: 'Dismiss notification',
  });
  act(() => first.focus());
  act(() => advanceToastTime(5000));
  expect(screen.getAllByRole('status')).toHaveLength(2);
  fireEvent.keyDown(first, { key: 'Escape' });
  expect(screen.getByRole('status')).toHaveTextContent('One');
  fireEvent.click(second);
  expect(screen.queryByRole('status')).toBeNull();
});

it('only dismisses horizontal swipes when enabled', () => {
  const { rerender } = render(<Toaster />);
  act(() => {
    toast('Swipe me');
  });
  const card = screen.getByRole('listitem');
  const swipe = (clientX: number, clientY: number) => {
    fireEvent.touchStart(card, { touches: [{ clientX: 0, clientY: 0 }] });
    fireEvent.touchEnd(card, { changedTouches: [{ clientX, clientY }] });
  };
  swipe(100, 0);
  expect(card).toHaveAttribute('aria-hidden', 'false');
  rerender(<Toaster swipeToDismiss />);
  swipe(60, 100);
  expect(card).toHaveAttribute('aria-hidden', 'false');
  swipe(-100, 10);
  expect(card).toHaveAttribute('aria-hidden', 'true');
});

it('measures mixed heights and repositions the bottom stack on resize', () => {
  let measure!: () => void;
  const disconnect = vi.fn();
  class Observer {
    constructor(callback: () => void) {
      measure = callback;
    }
    observe() {}
    disconnect = disconnect;
  }
  vi.stubGlobal('ResizeObserver', Observer);
  try {
    const view = render(<Toaster position="bottom-center" />);
    act(() => {
      toast('A');
      toast('B');
      toast('C');
    });
    const list = screen.getByRole('list');
    expect(list).toHaveStyle({ bottom: '16px', left: '50%' });
    const [a, b, c] = screen.getAllByRole('listitem');
    const height = vi.spyOn(a, 'offsetHeight', 'get').mockReturnValue(80);
    vi.spyOn(b, 'offsetHeight', 'get').mockReturnValue(40);
    measure();
    expect(list.style.getPropertyValue('--front-height')).toBe('80px');
    expect(b).toHaveAttribute('data-stacked', 'true');
    fireEvent.mouseEnter(list);
    expect(c.style.getPropertyValue('--stack-offset')).toBe('140px');
    expect(b).toHaveAttribute('data-stacked', 'false');
    expect(c.style.transform).toContain('-1');
    height.mockReturnValue(100);
    measure();
    expect(c.style.getPropertyValue('--stack-offset')).toBe('160px');
    view.unmount();
    expect(disconnect).toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});

it('resumes remaining notifications when the focused toast is removed', () => {
  render(<Toaster closeButton />);
  act(() => {
    toast('Remaining');
    toast({ id: 'focused', title: 'Focused' });
  });
  act(() => screen.getAllByRole('button')[0].focus());
  act(() => advanceToastTime(5000));
  act(() => toast.remove('focused'));
  act(() => advanceToastTime(4000));
  expect(screen.queryByText('Remaining')).toBeNull();
});

it.each([
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
  'left',
  'center',
  'right',
] as const)('anchors the viewport at %s', (position) => {
  render(<Toaster position={position} />);
  const list = screen.getByRole('list');
  const vertical = position.startsWith('bottom') ? 'bottom' : 'top';
  expect(list.style[vertical]).toBe('16px');
  if (position.endsWith('center')) {
    expect(list.style.left).toBe('50%');
    expect(list.style.transform).toBe('translateX(-50%)');
  } else {
    expect(list.style[position.endsWith('right') ? 'right' : 'left']).toBe(
      '16px'
    );
  }
});
