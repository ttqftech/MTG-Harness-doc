import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  // output: export 时自定义 distDir 即为静态导出目录（构建中间产物仍在 .next）
  distDir: 'docs',
  trailingSlash: true,
  reactStrictMode: true,
  // 静态导出没有 Next.js 图片优化服务，让 next/image 直接输出原图 URL
  images: {
    unoptimized: true,
  },
};

export default withMDX(config);
