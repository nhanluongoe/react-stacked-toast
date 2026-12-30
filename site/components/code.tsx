import React from 'react';
import Highlight, { defaultProps, Language } from 'prism-react-renderer';
import CopyButton from './copy-button';
import { Icon } from './demo-icons';
import s from '../styles/docs.module.css';

type CodeProps = {
  snippet: string;
  language: Language;
  label?: string;
  action?: React.ReactNode;
};

export function Code({ snippet, language, label, action }: CodeProps) {
  return (
    <div className={s.block}>
      <div className={s.toolbar}>
        <span>
          <Icon name="code" size={16} />
          {label || language.toUpperCase()}
        </span>
        {action}
        <CopyButton value={snippet} />
      </div>
      <Highlight
        {...defaultProps}
        theme={undefined}
        code={snippet}
        language={language}
      >
        {({ tokens, getTokenProps }) => (
          <pre>
            <code>
              {tokens.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && '\n'}
                  {line.map(
                    (token, j) =>
                      !token.empty && (
                        <span key={j} {...getTokenProps({ token })} />
                      )
                  )}
                </React.Fragment>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
}

const languages: Record<string, Language> = {
  js: 'javascript',
  jsx: 'jsx',
  ts: 'typescript',
  tsx: 'tsx',
  sh: 'bash',
  css: 'css',
};

// Fenced MDX code arrives as <pre><code className="language-…">…</code></pre>.
export function CodeBlock({ children }: React.ComponentProps<'pre'>) {
  if (
    !React.isValidElement(children) ||
    typeof children.props.children !== 'string'
  ) {
    return <pre>{children}</pre>;
  }
  const { className, children: snippet } = children.props;
  const label = className?.replace('language-', '') ?? 'text';
  return (
    <Code
      snippet={snippet.trimEnd()}
      language={languages[label] ?? 'markup'}
      label={label.toUpperCase()}
    />
  );
}
