import React, { useEffect, useState } from 'react';
import copy from 'copy-to-clipboard';
import { Icon } from './demo-icons';
import s from '../styles/demo.module.css';

export default function CopyButton({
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
