'use client';

import { use, useId, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';

const cache = new Map<string, Promise<unknown>>();

function cachePromise<T>(key: string, setPromise: () => Promise<T>): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached as Promise<T>;
  const promise = setPromise();
  cache.set(key, promise);
  return promise;
}

export function Mermaid({ chart }: { chart: string }) {
  // `false` on the server and during hydration
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!isClient) return null;

  return <MermaidContent chart={chart} />;
}

function MermaidContent({ chart }: { chart: string }) {
  const id = useId();
  const { resolvedTheme } = useTheme();
  const { default: mermaid } = use(
    cachePromise('mermaid', () => import('mermaid')),
  );
  // mermaid 会对 themeVariables 里的颜色做运算，不认识 CSS 变量 var(...)，
  // 必须传真实色值。这些值取自 Fumadocs 的 --color-fd-* 变量。
  const dark = resolvedTheme === 'dark';
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    fontFamily: 'sans-serif',
    theme: 'auto',
    themeVariables: {
      primaryColor: dark ? '#191919' : '#f1f1f1',
      primaryTextColor: dark ? '#ebebeb' : '#0a0a0a',
      primaryBorderColor: dark ? '#fafafa' : '#171717',
      lineColor: dark ? '#b8b8b8' : '#636363',
      secondaryColor: dark ? '#2e2e2e' : '#ededed',
      tertiaryColor: dark ? '#121212' : '#f5f5f5',
      fontSize: '14px',
    },
    flowchart: {
      curve: 'basis',
      nodeSpacing: 48,
      rankSpacing: 72,
      // htmlLabels: true,
    },
  });
  const { svg, bindFunctions } = use(
    cachePromise(`${chart}-${resolvedTheme}`, () =>
      mermaid.render(id, chart.replaceAll('\\n', '\n')),
    ),
  );

  return (
    <div
      ref={(container) => {
        if (!container) return;
        bindFunctions?.(container);
      }}
      className="my-6 overflow-x-auto [&_svg]:mx-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}