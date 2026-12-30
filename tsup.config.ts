/* eslint-disable no-param-reassign */
import { Options, defineConfig } from 'tsup';

const commonConfig: Options = {
  minify: true,
  dts: true,
  format: ['esm', 'cjs'],
  // All entry points in each format must share the same toast store.
  splitting: true,
  sourcemap: false,
  clean: true,
};
export default defineConfig([
  {
    ...commonConfig,
    esbuildOptions: (options) => {
      // Append "use client" to the top of the react entry point
      options.banner = {
        js: '"use client";',
      };
    },
    entry: ['src/index.ts', 'src/toast.ts', 'src/toaster.ts'],
    outDir: 'dist',
  },
]);
