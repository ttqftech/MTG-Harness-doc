import { defineConfig } from 'fumadocs-mdx/config';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import remarkBreaks from 'remark-breaks';

export default defineConfig({
  mdxOptions: {
    // 把 Markdown 单换行渲染成 <br>，而不是空格
    // 把 ```mermaid 代码块转成 <Mermaid> 组件调用
    remarkPlugins: (plugins) => [...plugins, remarkBreaks, remarkMdxMermaid],
    remarkImageOptions: {
      // 构建时不请求远程图片读取尺寸，网络失败不应阻塞页面生成
      external: false,
      onError: 'ignore',
    },
  },
});
