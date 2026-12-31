import nextMdx from '@next/mdx';
import withPlugins from 'next-compose-plugins';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

const withMDX = nextMdx({
  extension: /.mdx?$/,
  options: {
    rehypePlugins: [rehypeSlug],
    remarkPlugins: [remarkGfm],
    providerImportSource: '@mdx-js/react',
  },
});

export default withPlugins([
  withMDX({
    pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  }),
  {
    eslint: {
      // Warning: This allows production builds to successfully complete even if
      // your project has ESLint errors.
      ignoreDuringBuilds: true,
    },
  },
]);
