import { useEffect, useState } from 'react';
import { normalizePathname } from '../data/seoConfig';

const NAVIGATE_EVENT = 'vexa:navigate';

export function scrollToHash(hash: string) {
  if (!hash) return;
  const id = hash.replace(/^#/, '');
  if (!id) return;

  const tryScroll = (attemptsLeft: number) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (attemptsLeft > 0) {
      setTimeout(() => tryScroll(attemptsLeft - 1), 60);
    }
  };

  tryScroll(12);
}

export function navigateTo(target: string) {
  if (typeof window === 'undefined') return;

  const [rawPath, hash] = target.split('#');
  const nextPath = rawPath ? normalizePathname(rawPath) : normalizePathname(window.location.pathname);
  const currentPath = normalizePathname(window.location.pathname);
  const fullUrl = hash ? `${nextPath === '/' ? '/' : nextPath}#${hash}` : nextPath;

  if (nextPath !== currentPath || (hash && window.location.hash !== `#${hash}`)) {
    window.history.pushState({}, '', fullUrl);
    window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT));
  }

  if (hash) {
    scrollToHash(hash);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function useCurrentPath(): string {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handleRouteChange = () => {
      setPathname(normalizePathname(window.location.pathname));
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener(NAVIGATE_EVENT, handleRouteChange);

    if (window.location.hash) {
      scrollToHash(window.location.hash);
    }

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener(NAVIGATE_EVENT, handleRouteChange);
    };
  }, []);

  return pathname;
}
