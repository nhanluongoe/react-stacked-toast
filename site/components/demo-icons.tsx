import React from 'react';

const paths = {
  rocket:
    'M8 15 5 12l7-7c3-3 7-3 10-3 0 3 0 7-3 10l-7 7-4-4Zm1-7H5l-3 4h3m11 3v4l-4 3v-3M5 16q-3 1-3 6 5 0 6-3M18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  palette:
    'M12 2a10 10 0 1 0 0 20c3 0 3-2 2-3.5S13 15 16 15h2c6 0 5-13-6-13ZM7 12h.1M10 7.5h.1M15.5 8h.1',
  next: 'M4 12h16m-7-7 7 7-7 7',
  previous: 'M20 12H4m7-7-7 7 7 7',
  play: 'M6 4v16l14-8Z',
  book: 'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Z M12 6v14',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  stack: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  copy: 'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M6 18 18 6',
  reset: 'M4 10a8.5 8.5 0 1 1 1.3 7M4 4v6h6',
  default: 'M5 19V11C-1 7 5 3 12 3s13 4 7 8v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z',
  success:
    'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM8 12l2.6 2.7L16.5 9',
  error: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9l6 6M15 9l-6 6',
  warning:
    'M10.3 4a2 2 0 0 1 3.4 0l8.2 14a2 2 0 0 1-1.7 3H3.8a2 2 0 0 1-1.7-3ZM12 9v4m0 3.5v.1',
  loading: 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2',
  promise:
    'M10 3c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8Zm9-2v5m-2.5-2.5h5M19 16v6m-3-3h6',
  left: 'M4 5h16M4 10h10M4 15h16M4 20h10',
  center: 'M4 5h16M7 10h10M4 15h16M7 20h10',
  right: 'M4 5h16M10 10h10M4 15h16M10 20h10',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  pointer: 'M4 3l16 8-7 2-2 7Z',
};

export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function BreadMark() {
  return (
    <svg
      aria-hidden="true"
      width="37"
      height="37"
      viewBox="0 0 40 40"
      fill="#ffae4b"
      stroke="#39200b"
      strokeWidth="2.2"
      strokeLinejoin="round"
    >
      <path d="M9 32V17C1 10 12 3 23 4s18 10 11 15v13q0 4-4 4H13q-4 0-4-4Z" />
      <path
        d="M6 31V18C-2 11 7 5 17 5s20 6 12 13v13q0 3-3 3H9q-3 0-3-3Z"
        fill="#ffdc96"
      />
      <path
        d="M10 28V16q-7-5 7-7 14 2 8 7v12q0 2-2 2H12q-2 0-2-2Z"
        fill="#fff1c9"
        stroke="none"
      />
      <path
        d="M13 18v2m9-2v2m-7 4q2.5 2.5 5 0"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GithubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={19}
      height={19}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
