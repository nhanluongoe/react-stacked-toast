import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-stacked-toast';
import CopyButton from './copy-button';
import { Code } from './code';
import { Icon } from './demo-icons';
import s from '../styles/docs.module.css';

const commands = {
  npm: 'npm install',
  pnpm: 'pnpm add',
  yarn: 'yarn add',
  bun: 'bun add',
};

export function Install() {
  const [manager, setManager] = useState<keyof typeof commands>('npm');
  const command = `${commands[manager]} react-stacked-toast`;
  return (
    <div className={s.block}>
      <div className={s.toolbar}>
        <div role="group" aria-label="Package manager" className={s.managers}>
          {(Object.keys(commands) as (keyof typeof commands)[]).map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={name === manager}
              onClick={() => setManager(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <CopyButton value={command} key={manager} />
      </div>
      <pre>
        <code>
          <span className={s.prompt} aria-hidden="true">
            ${' '}
          </span>
          {command}
        </code>
      </pre>
    </div>
  );
}

const message = 'Changes saved!';
const snippet = `import { Toaster, toast } from 'react-stacked-toast';

export default function App() {
  return (
    <>
      <Toaster position="center" />
      <button onClick={() => toast.success('${message}')}>
        Save changes
      </button>
    </>
  );
}`;

export function FirstToast() {
  useEffect(() => () => toast.remove(), []);
  return (
    <>
      <Code
        label="App.jsx"
        language="jsx"
        snippet={snippet}
        action={
          <button
            type="button"
            className={s.run}
            onClick={() => toast.success(message)}
          >
            <Icon name="play" size={14} />
            Run example
          </button>
        }
      />
      <div aria-live="polite">
        <Toaster
          position="center"
          toastOptions={{
            viewportStyle: {
              width: 'min(320px, calc(100vw - 32px))',
              padding: 0,
            },
            className: s.notification,
          }}
        />
      </div>
    </>
  );
}
