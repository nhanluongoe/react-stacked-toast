import { Analytics } from '@vercel/analytics/react';
import Head from 'next/head';
import type { AppProps } from 'next/app';
import SiteLayout from '../components/site-layout';
import '../styles/main.css';
import '../styles/tailwind-utils.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <link rel="shortcut icon" href="/favicon.png" type="image/x-icon" />
      </Head>
      <SiteLayout>
        <Component {...pageProps} />
      </SiteLayout>
      <Analytics />
    </>
  );
}
