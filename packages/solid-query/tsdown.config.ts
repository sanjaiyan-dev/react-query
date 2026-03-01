import { defineConfig } from 'tsdown'
import solid from 'rolldown-plugin-solid'

export default defineConfig([
  // 1. PRODUCTION BUILD
  // Generates: index.js, index.cjs, index.d.ts, index.d.cts
  {
    entry: ['src/index.ts'],
    deps: {
      neverBundle: [
        'solid-js',
        'solid-js/web',
        'solid-js/store',
        'solid-transition-group',
        '@solid-primitives/transition-group'
      ],
    },
    outDir: 'build',
    format: ['esm', 'cjs'],
    clean: true,         // Wipes the build folder before starting
    dts: true,           // Generates both .d.ts and .d.cts files  // Replicates your previous `drop_console: true`
    plugins: [
      solid()
    ],
  },

  // 2. DEVELOPMENT BUILD
  // Generates: dev.js, dev.cjs
  {
    entry: {
      dev: 'src/index.ts' // The key 'dev' forces the output files to be named dev.js / dev.cjs
    },
    deps: {
      neverBundle: [
        'solid-js',
        'solid-js/web',
        'solid-js/store',
        'solid-transition-group',
        '@solid-primitives/transition-group'
      ],
    },
    outDir: 'build',
    format: ['esm', 'cjs'],
    clean: false,        // IMPORTANT: Do not wipe the production files we just built
    dts: false,  // Keep console logs for the development build
    plugins: [
      solid()
    ],

  }
])