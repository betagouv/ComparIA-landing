import { paraglideVitePlugin } from '@inlang/paraglide-js'
import adapter from '@sveltejs/adapter-node'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelteTesting } from '@testing-library/svelte/vite'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    UnoCSS(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },
      adapter: adapter({ precompress: true }),
      alias: {
        $css: './src/css',
        $components: './src/lib/components',
        $ads: './src/amphi-ds'
      }
    }),
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/lib/i18n',
      // `url` first so each language has its own address and can be indexed on its own.
      strategy: ['url', 'cookie', 'preferredLanguage', 'baseLocale'],
      // Every language lives under the reserved `/lang` prefix, French included:
      // no landing address can collide with the Instance paths of the platform
      // (`/fr`, `/da`, `/stg`, ...), and an Instance could take `/en` later on.
      urlPatterns: [
        {
          pattern: ':protocol://:domain(.*)::port?/:path(.*)?',
          localized: [
            ['fr', ':protocol://:domain(.*)::port?/lang/fr/:path(.*)?'],
            ['en', ':protocol://:domain(.*)::port?/lang/en/:path(.*)?'],
            ['da', ':protocol://:domain(.*)::port?/lang/da/:path(.*)?']
          ]
        }
      ],
      emitTsDeclarations: true
    })
  ],

  server: {
    fs: {
      allow: ['./static']
    }
  },

  test: {
    expect: { requireAssertions: true },
    projects: [
      {
        extends: './vite.config.ts',
        plugins: [svelteTesting()],
        test: {
          name: 'client',
          environment: 'jsdom',
          clearMocks: true,
          include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
          exclude: ['src/lib/server/**'],
          setupFiles: ['./vitest-setup-client.ts']
        }
      },
      {
        extends: './vite.config.ts',
        test: {
          name: 'server',
          environment: 'node',
          include: ['src/**/*.{test,spec}.{js,ts}'],
          exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
        }
      }
    ]
  }
})
