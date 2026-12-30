import React, { useEffect, useRef, useState } from 'react';
import { Toast as ToastData, ToastsOptions } from '../core/types';
import { usePause, useToast } from '../core/use-toast';
import {
  CloseButton,
  Toast,
  ToastDescription,
  ToastTitle,
  ToastViewport,
} from './toast';
import ToastIcon from './toast-icon';

type Alignment = 'left' | 'center' | 'right';
export type ToastPosition = Alignment | `${'top' | 'bottom'}-${Alignment}`;

export interface ToasterProps {
  position?: ToastPosition;
  toastOptions?: ToastsOptions;
  closeButton?: boolean;
  swipeToDismiss?: boolean;
}

function positionStyle(position: ToastPosition): React.CSSProperties {
  const vertical = position.startsWith('bottom') ? { bottom: 16 } : { top: 16 };
  if (position.endsWith('center')) {
    return { ...vertical, left: '50%', transform: 'translateX(-50%)' };
  }
  return position.endsWith('left')
    ? { ...vertical, left: 16 }
    : { ...vertical, right: 16 };
}

const useLayoutEffect =
  typeof window === 'undefined' ? useEffect : React.useLayoutEffect;

// Keep the expanded gaps inside the hover target and measure each card independently.
function useStackLayout(toasts: ToastData[], expanded: boolean, front: number) {
  const viewport = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const list = viewport.current;
    if (!list) return;
    const cards = Array.from(list.children) as HTMLElement[];
    cards.forEach((card, i) => {
      card.toggleAttribute('inert', !toasts[i].visible);
    });
    const measure = () => {
      const heights = cards.map((card) => card.offsetHeight);
      list.style.setProperty('--front-height', `${heights[front] ?? 0}px`);
      let offset = 0;
      let height = 0;
      cards.forEach((card, index) => {
        card.style.setProperty('--stack-offset', `${offset}px`);
        height = Math.max(
          height,
          expanded ? offset + heights[index] : index * 10 + heights[front]
        );
        offset += heights[index] + 10;
      });
      list.style.setProperty('--stack-height', `${height}px`);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [toasts, expanded, front]);
  return viewport;
}

export const Toaster: React.FC<ToasterProps> = ({
  position = 'right',
  toastOptions,
  closeButton = false,
  swipeToDismiss = false,
}) => {
  const { toasts, dismiss } = useToast(toastOptions);
  const [hovered, setHovered] = useState(false);
  const [focusedId, setFocusedId] = useState<string>();
  const swipe = useRef<{ id: string; x: number; y: number } | null>(null);
  const focused = toasts.some((t) => t.id === focusedId && t.visible);
  const expanded = (hovered || focused) && toasts.length > 0;
  const bottom = position.startsWith('bottom');
  const front = Math.max(
    0,
    toasts.findIndex((toast) => toast.visible)
  );
  const viewport = useStackLayout(toasts, expanded, front);
  usePause(expanded);

  useEffect(() => {
    if (!focused) setFocusedId(undefined);
    if (!toasts.length) {
      setHovered(false);
      swipe.current = null;
    }
  }, [toasts.length, focused]);

  return (
    <ToastViewport
      ref={viewport}
      aria-label="Notifications"
      aria-live="polite"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocusedId(undefined);
      }}
      style={{
        ...positionStyle(position),
        ...toastOptions?.viewportStyle,
      }}
      className={toastOptions?.viewportClassName}
    >
      {toasts.map(
        (
          { id, title, description, type, icon, visible, style, className },
          index
        ) => (
          <Toast
            key={id}
            className={className}
            data-stacked={!expanded && index > front}
            aria-hidden={!visible}
            onFocus={() => setFocusedId(id)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && !event.defaultPrevented) {
                event.stopPropagation();
                dismiss(id);
              }
            }}
            onTouchStart={(event) => {
              if (!swipeToDismiss || event.touches.length !== 1) {
                swipe.current = null;
                return;
              }
              const touch = event.touches[0];
              swipe.current = { id, x: touch.clientX, y: touch.clientY };
            }}
            onTouchCancel={() => {
              swipe.current = null;
            }}
            onTouchEnd={(event) => {
              const start = swipe.current;
              swipe.current = null;
              if (!swipeToDismiss || start?.id !== id) return;
              const touch = event.changedTouches[0];
              const dx = Math.abs(touch.clientX - start.x);
              if (dx >= 50 && dx > Math.abs(touch.clientY - start.y))
                dismiss(id);
            }}
            style={{
              [bottom ? 'bottom' : 'top']: 0,
              zIndex: toasts.length - index,
              transform: expanded
                ? `translateY(${
                    bottom
                      ? 'calc(-1 * var(--stack-offset))'
                      : 'var(--stack-offset)'
                  })`
                : `translateY(${
                    index * (bottom ? -10 : 10)
                  }px) scaleX(${Math.max(0.5, 1 - index * 0.05)})`,
              ...style,
            }}
          >
            <div
              role={type === 'error' ? 'alert' : 'status'}
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'center',
                minWidth: 0,
              }}
            >
              <ToastIcon type={type} icon={icon} />
              <div style={{ minWidth: 0 }}>
                {title != null && <ToastTitle>{title}</ToastTitle>}
                {description != null && (
                  <ToastDescription>{description}</ToastDescription>
                )}
              </div>
            </div>
            {closeButton && (
              <CloseButton
                type="button"
                disabled={!visible}
                aria-label="Dismiss notification"
                onClick={() => dismiss(id)}
              >
                ×
              </CloseButton>
            )}
          </Toast>
        )
      )}
    </ToastViewport>
  );
};
