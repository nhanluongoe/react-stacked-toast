import React, { useEffect, useRef, useState } from 'react';
import { MDXProvider } from '@mdx-js/react';
import { NextSeo } from 'next-seo';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Icon } from './demo-icons';
import { CodeBlock } from './code';
import s from '../styles/docs.module.css';

const pages = [
  { href: '/docs', label: 'Getting started', icon: 'rocket' },
  { href: '/docs/toaster', label: 'Toaster', icon: 'stack' },
  { href: '/docs/toast', label: 'toast()', icon: 'code' },
  { href: '/docs/styling', label: 'Styling', icon: 'palette' },
] as const;

const components = {
  a: ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <Link href={href} {...props} />
  ),
  pre: CodeBlock,
  table: (props: React.ComponentProps<'table'>) => (
    <div className={s.table}>
      <table {...props} />
    </div>
  ),
};

function Contents({ article }: { article: React.RefObject<HTMLElement> }) {
  const [headings, setHeadings] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => {
    const sections = article.current.querySelectorAll('h2[id]');
    setHeadings(
      Array.from(sections, ({ id, textContent }) => ({
        id,
        title: textContent,
      }))
    );
  }, [article]);
  if (!headings.length) return null;
  return (
    <nav className={s.contents} aria-label="On this page">
      <p>On this page</p>
      {headings.map(({ id, title }) => (
        <a key={id} href={`#${id}`}>
          {title}
        </a>
      ))}
    </nav>
  );
}

type DocsProps = {
  meta: { title: string; description: string };
  children: React.ReactNode;
};

export default function DocsLayout({ meta, children }: DocsProps) {
  const { pathname } = useRouter();
  const article = useRef<HTMLElement>(null);
  const current = pages.findIndex((page) => page.href === pathname);
  const previous = pages[current - 1];
  const next = pages[current + 1];
  return (
    <div className={s.layout}>
      <NextSeo
        title={meta.title}
        titleTemplate="%s · react-stacked-toast"
        description={meta.description}
      />
      <aside className={s.rail}>
        <nav className={s.pages} aria-label="Documentation">
          <p>Documentation</p>
          {pages.map(({ href, label, icon }) => (
            <Link
              href={href}
              key={href}
              aria-current={pathname === href ? 'page' : undefined}
            >
              <Icon name={icon} />
              {label}
            </Link>
          ))}
        </nav>
        <Contents article={article} key={pathname} />
      </aside>
      <main ref={article} className={s.article}>
        <MDXProvider components={components}>{children}</MDXProvider>
        <nav aria-label="More documentation" className={s.pager}>
          {previous && (
            <Link href={previous.href} rel="prev">
              <Icon name="previous" />
              {previous.label}
            </Link>
          )}
          {next && (
            <Link href={next.href} rel="next">
              {next.label}
              <Icon name="next" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
