import { defineConfig } from 'tsdown'
import solid from 'rolldown-plugin-solid' // Make sure to install this!

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: 'build',
  // tsdown defaults to 'esm', but since your preset had `cjs: true`, we specify both
  format: ['esm', 'cjs'],
  dts: true, // Automatically generates declaration files
  clean: true, // Cleans the outDir before building
  plugins: [
    solid()
  ],
  deps: {
    neverBundle: [
      'solid-js',
      'solid-js/web',
      'solid-js/store',
      'solid-transition-group',
      '@solid-primitives/transition-group'
    ],
  },
  // Note: tsdown/rolldown handles minification natively. 
  // If you strictly need to drop console logs, you can enable minification:
  minify: true
})