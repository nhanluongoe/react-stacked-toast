import React, { useEffect, useRef, useState } from 'react';
import { GeistSans } from 'geist/font/sans';
import Image from 'next/image';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import Github from '../assets/github.svg';
import stack from '../assets/stacked-toast.png';
import { BreadMark, Icon } from '../components/demo-icons';
import {
  CopyButton,
  Playground,
  usePlayground,
} from '../components/playground';
import s from '../styles/demo.module.css';

const intro = 'When one toast is not enough, stack them up.';

export default function Home() {
  const [dark, setDark] = useState(false);
  const playground = usePlayground();
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDark(localStorage.getItem('toast-theme') === 'dark');
  }, []);

  function toggleTheme() {
    localStorage.setItem('toast-theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }

  function tryToast() {
    playground.showNext();
    const bounds = preview.current.getBoundingClientRect();
    if (bounds.bottom > window.innerHeight || bounds.top < 0) {
      preview.current.scrollIntoView({
        block: 'center',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
  }

  return (
    <div
      className={`${GeistSans.className} ${s.page}`}
      data-theme={dark ? 'dark' : 'light'}
    >
      <NextSeo
        title="react-stacked-toast · Stacked notifications for React"
        description={intro}
      />
      <div className={s.shell}>
        <header className={s.header}>
          <Link className={s.brand} href="/">
            <BreadMark />
            react-stacked-toast
          </Link>
          <nav aria-label="Main">
            <Link href="/docs">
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
        <main>
          <section className={s.hero}>
            <div className={s.intro}>
              <h1>
                When one toast
                <br /> is not enough,
                <br /> <em>stack them up.</em>
              </h1>
              <div className={s.actions}>
                <button type="button" className={s.show} onClick={tryToast}>
                  <Icon name="stack" size={19} />
                  Show toast
                </button>
                <CopyButton command value="npm i react-stacked-toast" />
              </div>
            </div>
            <div className={s.art} aria-hidden="true">
              <Image
                src={stack}
                alt=""
                priority
                sizes="(max-width: 680px) 46vw, 400px"
              />
              <svg
                viewBox="0 0 460 390"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M85 85 68 65m35 5-6-21M70 105l-23-6" />
                <path
                  d="M385 245q17-3 20-23 3 20 20 23-17 3-20 23-3-20-20-23Z"
                  fill="#ffce54"
                />
                <path
                  d="M361 283q10-2 12-14 2 12 12 14-10 2-12 14-2-12-12-14Z"
                  strokeWidth="2.6"
                />
                <path
                  d="M51 246q13-2 15-17 2 15 15 17-13 2-15 17-2-15-15-17Z"
                  fill="#ffce54"
                  strokeWidth="2.7"
                />
              </svg>
            </div>
          </section>
          <Playground {...playground} preview={preview} />
        </main>
        <footer className={s.footer}>
          Made by <a href="https://nhanluong.dev">Nhan Luong</a>
        </footer>
      </div>
    </div>
  );
}
