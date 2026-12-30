import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { JSDOM } from 'jsdom';
import React from 'react';

const { window } = new JSDOM('<!doctype html><body></body>');
Object.assign(globalThis, {
  window,
  document: window.document,
  HTMLElement: window.HTMLElement,
  IS_REACT_ACT_ENVIRONMENT: true,
});

const { render, act, cleanup } = await import('@testing-library/react');
const pkg = 'react-stacked-toast';
for (const [format, load] of [
  ['CommonJS', createRequire(import.meta.url)],
  ['ESM', (path) => import(path)],
]) {
  for (const api of [pkg, pkg + '/toast']) {
    for (const ui of [pkg, pkg + '/toaster']) {
      const { toast, default: defaultToast } = await load(api);
      const { Toaster } = await load(ui);
      assert.equal(toast, defaultToast);
      const view = render(React.createElement(Toaster));
      try {
        act(() => {
          toast('Hello');
        });
        assert.equal(
          view.container.textContent,
          'Hello',
          `${format} ${api} + ${ui}`
        );
      } finally {
        cleanup();
        toast.remove();
      }
    }
  }
  console.log(`${format} entry points passed`);
}
window.close();
