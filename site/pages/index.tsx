import React, { useRef } from 'react';
import Image from 'next/image';
import { NextSeo } from 'next-seo';
import stack from '../assets/stacked-toast.png';
import { Icon } from '../components/demo-icons';
import CopyButton from '../components/copy-button';
import { Playground, usePlayground } from '../components/playground';
import s from '../styles/demo.module.css';

const intro = 'When one toast is not enough, stack them up.';

export default function Home() {
  const playground = usePlayground();
  const preview = useRef<HTMLDivElement>(null);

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
    <main>
      <NextSeo
        title="react-stacked-toast · Stacked notifications for React"
        description={intro}
      />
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
  );
}
