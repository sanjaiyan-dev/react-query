import { defineConfig } from 'tsdown'
import solid from 'rolldown-plugin-solid'

export default defineConfig([
  // ---------------------------------------------------------
  // 1. SOLID EXPORT (Raw JSX Preserved)
  // Generates: build/index.jsx, build/dev.jsx, build/index.d.ts
  // ---------------------------------------------------------
  {
    entry: {
      index: 'src/index.tsx',
      dev: 'src/index.tsx',
    },
    outDir: 'build',
    format: ['esm'],
    clean: true, // Wipe the build folder before starting
    dts: true,   // Generate TypeScript declarations (.d.ts)
    inputOptions: {
      transform: {
        jsx: 'preserve', // Tell tsdown/Oxc NOT to compile the JSX
      },
    },
    outputOptions: {
      entryFileNames: '[name].jsx', // Force the output extension to be .jsx
    },
    external: [
      'solid-js',
      'solid-js/web',
      'solid-js/store',
    ],
  },

  // ---------------------------------------------------------
  // 2. PRODUCTION BROWSER EXPORT (JSX Compiled)
  // Generates: build/index.js, build/index.cjs
  // ---------------------------------------------------------
  {
    entry: {
      index: 'src/index.tsx',
    },
    outDir: 'build',
    format: ['esm', 'cjs'],
    clean: false, // IMPORTANT: Don't wipe the .jsx files we just built!
    dts: false,   // Types were already generated in step 1
    minify: true,
    plugins: [
      solid() // This plugin compiles the JSX into standard JavaScript
    ],
    deps: {
      neverBundle: [
        'solid-js',
        'solid-js/web',
        'solid-js/store',
      ],
    }
  },

  // ---------------------------------------------------------
  // 3. DEVELOPMENT BROWSER EXPORT (JSX Compiled)
  // Generates: build/dev.js, build/dev.cjs
  // ---------------------------------------------------------
  {
    entry: {
      dev: 'src/index.tsx',
    },
    outDir: 'build',
    format: ['esm', 'cjs'],
    clean: false,
    dts: false,
    minify: false,      // Keep readable for development
    plugins: [
      solid() // Compile JSX
    ],
    deps: {
      neverBundle: [
        'solid-js',
        'solid-js/web',
        'solid-js/store',
      ],
    }
  }
])