import React, { useEffect, useState } from 'react';
import { GeistSans } from 'geist/font/sans';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Github from '../assets/github.svg';
import { BreadMark, Icon } from './demo-icons';
import { Footer } from './sections/footer';
import s from '../styles/demo.module.css';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { pathname } = useRouter();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(localStorage.getItem('toast-theme') === 'dark');
  }, []);

  function toggleTheme() {
    localStorage.setItem('toast-theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }

  return (
    <div
      className={`${GeistSans.className} ${s.page}`}
      data-theme={dark ? 'dark' : 'light'}
    >
      <div className={s.shell}>
        <header className={s.header}>
          <Link className={s.brand} href="/">
            <BreadMark />
            react-stacked-toast
          </Link>
          <nav aria-label="Main">
            <Link
              href="/docs"
              aria-current={
                pathname.startsWith('/docs') ? 'location' : undefined
              }
            >
              <Icon name="book" />
              Docs
            </Link>
            <a
              href="https://github.com/nhanluongoe/react-stacked-toast"
              aria-label="GitHub repository"
            >
              <Github
                viewBox="0 0 24 24"
                width={19}
                height={19}
                aria-hidden="true"
              />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
              onClick={toggleTheme}
            >
              <Icon name={dark ? 'sun' : 'moon'} size={20} />
            </button>
          </nav>
        </header>
        {children}
        <Footer />
      </div>
    </div>
  );
}
