import React, { useEffect, useRef, useState } from 'react';
import copy from 'copy-to-clipboard';
import toast, { Toaster } from 'react-stacked-toast';
import { BreadMark, Icon } from './demo-icons';
import s from '../styles/demo.module.css';

const examples = {
  default: 'Your toast is ready!',
  success: 'Changes saved successfully.',
  error: 'Something went wrong.',
  warning: 'Your session expires soon.',
  loading: 'Loading your files…',
  promise: 'Saving changes…',
};
export type ToastKind = keyof typeof examples;
const positions = ['left', 'center', 'right'] as const;
type Position = (typeof positions)[number];

export function CopyButton({
  value,
  command = false,
}: {
  value: string;
  command?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(copy(value));
    }
  }

  return (
    <button
      type="button"
      className={command ? s.install : s.copy}
      aria-label={
        copied ? 'Copied' : command ? 'Copy install command' : 'Copy example'
      }
      onClick={copyText}
    >
      {command && (
        <code>
          <span aria-hidden="true">$</span> {value}
        </code>
      )}
      <Icon name={copied ? 'check' : 'copy'} size={17} />
      <span aria-live="polite" className={command ? s.feedback : undefined}>
        {copied ? 'Copied' : command ? '' : 'Copy'}
      </span>
    </button>
  );
}

function content(kind: ToastKind, dismiss: () => void) {
  return {
    icon:
      kind === 'default' ? (
        <BreadMark />
      ) : (
        <span
          className={s.symbol}
          data-kind={kind === 'promise' ? 'loading' : kind}
        >
          <Icon name={kind === 'promise' ? 'loading' : kind} size={24} />
        </span>
      ),
    title: (
      <span className={s.message}>
        {examples[kind]}
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={dismiss}
        >
          <Icon name="close" size={17} />
        </button>
      </span>
    ),
  };
}

const promiseDuration = 1600;
const kinds = Object.keys(examples) as ToastKind[];

export function usePlayground() {
  const [kind, setKind] = useState<ToastKind>('default');
  const [position, setPosition] = useState<Position>('center');
  const [positionExample, setPositionExample] = useState(false);
  const pending = useRef(new Map<string, number>());
  const sequence = useRef(0);

  function cancelPending(id: string) {
    window.clearTimeout(pending.current.get(id));
    pending.current.delete(id);
  }

  function clear() {
    pending.current.forEach((_, id) => cancelPending(id));
    toast.remove();
  }

  function show(item: ToastKind) {
    setKind(item);
    setPositionExample(false);
    const id = 'preview-' + ++sequence.current;
    // Stop an evicted promise from inserting itself back into the three-card stack.
    cancelPending('preview-' + (sequence.current - 3));
    const dismiss = () => {
      cancelPending(id);
      toast.dismiss(id);
    };
    if (item === 'promise') {
      const save = new Promise<void>((resolve) => {
        pending.current.set(
          id,
          window.setTimeout(() => {
            pending.current.delete(id);
            resolve();
          }, promiseDuration)
        );
      });
      toast.promise(save, {
        loading: { id, ...content('promise', dismiss) },
        success: content('success', dismiss),
        error: content('error', dismiss),
      });
    } else {
      const notify = item === 'default' ? toast : toast[item];
      notify({ id, ...content(item, dismiss) });
    }
  }

  function reset() {
    clear();
    setPosition('center');
    show('success');
    show('warning');
    show('default');
  }

  useEffect(() => {
    reset();
    return clear;
  }, []);

  function move(value: Position) {
    setPosition(value);
    setPositionExample(true);
  }

  function showNext() {
    show(kinds[(kinds.indexOf(kind) + 1) % kinds.length]);
  }

  return { kind, position, positionExample, show, move, showNext, reset };
}

function ExampleCode({
  kind,
  position,
  positionExample,
}: {
  kind: ToastKind;
  position: Position;
  positionExample: boolean;
}) {
  const method = kind === 'default' ? 'toast' : `toast.${kind}`;
  const args =
    kind === 'promise'
      ? `new Promise(resolve => setTimeout(resolve, ${promiseDuration})), {
  loading: { title: '${examples.promise}' },
  success: { title: '${examples.success}' },
  error: { title: '${examples.error}' },
}`
      : `'${examples[kind]}'`;
  const code = positionExample
    ? `<Toaster position="${position}" />`
    : `${method}(${args});`;
  return (
    <div className={s.code}>
      <Icon name="code" size={19} />
      <pre>
        <code>
          {positionExample ? (
            <>
              &lt;<b>Toaster</b> position=<span>"{position}"</span> /&gt;
            </>
          ) : (
            <>
              <b>{method}</b>(<span>{args}</span>);
            </>
          )}
        </code>
      </pre>
      <CopyButton key={code} value={code} />
    </div>
  );
}

type Props = ReturnType<typeof usePlayground> & {
  preview: React.RefObject<HTMLDivElement>;
};

export function Playground({
  kind,
  show,
  position,
  move,
  positionExample,
  reset,
  preview,
}: Props) {
  const stage = useRef<HTMLDivElement>(null);
  return (
    <section className={s.playground} aria-label="Toast playground">
      <div className={s.controls}>
        <fieldset>
          <legend>Toast type</legend>
          <div className={s.choices}>
            {kinds.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === kind}
                data-kind={item}
                onClick={() => show(item)}
              >
                <Icon name={item} />
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Position</legend>
          <div className={s.positions}>
            {positions.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={position === item}
                onClick={() => move(item)}
              >
                <Icon name={item} size={16} />
                {item}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div ref={preview} className={s.preview} data-position={position}>
        <div className={s.previewBar}>
          <span>Live preview</span>
          <button
            type="button"
            onClick={reset}
            title="Reset preview"
            aria-label="Reset preview"
          >
            <Icon name="reset" size={17} />
          </button>
        </div>
        <div
          ref={stage}
          className={s.stage}
          tabIndex={-1}
          aria-live="polite"
          onPointerUp={(event) => {
            if (event.pointerType === 'touch')
              stage.current.focus({ preventScroll: true });
          }}
        >
          <Toaster
            position={position}
            toastOptions={{
              duration: Infinity,
              viewportClassName: s.stack,
              className: s.card,
            }}
          />
        </div>
        <span className={s.hint}>
          <Icon name="pointer" size={15} />
          <span className={s.hover}>Hover to expand</span>
          <button
            type="button"
            className={s.tap}
            onClick={() => stage.current.focus({ preventScroll: true })}
          >
            Tap to expand
          </button>
        </span>
      </div>
      <ExampleCode
        kind={kind}
        position={position}
        positionExample={positionExample}
      />
    </section>
  );
}
