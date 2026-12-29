import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Mermaid } from '@/components/mdx/mermaid';
import { basePath } from '@/lib/shared';
import type { MDXComponents } from 'mdx/types';

function resolveSrc(src: unknown): string | undefined {
  function withBasePath(value: string): string {
    if (!basePath) return value;
    if (value === basePath || value.startsWith(`${basePath}/`)) return value;
  
    return `${basePath}${value}`;
  }
  const value = typeof src === 'string' ? src : (src as { src?: unknown } | undefined)?.src;

  if (typeof value !== 'string') return;
  if (!value.startsWith('/')) return value;

  return withBasePath(value);
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    // 远程图片没有构建期尺寸信息，next/image 会报错；
    // 本地图片经 remark-image 处理后 src 可能是导入对象，取其中的 src 字段。
    // 图片语法里的 title 统一作为图注渲染：![alt](src "图注")
    img: ({ src, title, alt, ...props }) => {
      return (
        <span className="block my-4">
          <img {...props} src={resolveSrc(src)} alt={alt} className="rounded-lg not-prose" />
          {title && (
            <span className="block mt-2 text-center text-sm text-fd-muted-foreground">
              {title}
            </span>
          )}
        </span>
      );
    },
    video: ({ src, ...props }) => <video {...props} src={resolveSrc(src)} />,
    source: ({ src, ...props }) => <source {...props} src={resolveSrc(src)} />,
    ...components,
    Mermaid,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
