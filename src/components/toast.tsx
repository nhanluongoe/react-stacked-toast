import React from 'react';
import { keyframes, styled } from '../core/goober';

export const ToastViewport = styled('ul', React.forwardRef)`
  position: fixed;
  z-index: 3600;
  box-sizing: border-box;
  width: min(320px, calc(100vw - 32px));
  height: var(--stack-height, 0px);
  max-height: calc(100vh - 32px);
  padding: 0;
  margin: 0;
  list-style: none;
  @media (prefers-reduced-motion: reduce) {
    & li,
    & li *,
    & li *::before {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      animation-delay: 0s !important;
      transition: none !important;
    }
  }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const Toast = styled('li')`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.2);
  transition: transform 0.35s ease;
  animation: ${fadeIn} 0.5s forwards cubic-bezier(0.06, 0.71, 0.55, 1);
  background: #fff;
  color: #363636;
  border-radius: 8px;
  line-height: 1.3;
  padding: 16px;
  overflow-wrap: anywhere;
  &[data-stacked='true'] {
    height: var(--front-height);
    overflow: hidden;
    pointer-events: none;
  }
  &[data-stacked='true'] > * {
    opacity: 0;
  }
  &[aria-hidden='true'] {
    animation-name: ${fadeOut};
    pointer-events: none;
  }
`;

export const CloseButton = styled('button')`
  background: transparent;
  border: 0;
  border-radius: 4px;
  color: inherit;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  padding: 6px;
  &:focus-visible {
    outline: 2px solid currentColor;
  }
`;

export const ToastTitle = styled('div')`
  font-size: 1rem;
  font-weight: 600;
  color: inherit;
  text-align: left;
  margin: 0;
`;

export const ToastDescription = styled('div')`
  font-size: 0.875rem;
  color: inherit;
  text-align: left;
  margin: 0;
`;
