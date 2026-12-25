import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'MindTheGap-Harness';
// 与 next.config.mjs 的 basePath 保持一致；用于非框架托管的 URL（原生跳转、fetch、文本链接）
export const basePath = process.env.NODE_ENV === 'production' ? '/MTG-Harness-doc' : '';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'fuma-nama',
  repo: 'fumadocs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
