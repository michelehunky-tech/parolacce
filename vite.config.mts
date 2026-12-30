/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Inietta gli script di analytics solo nella build di produzione e solo se
// la relativa variabile è definita in .env (come faceva il template di CRA).
function analytics(env: Record<string, string>): Plugin {
  return {
    name: 'inject-analytics',
    apply: 'build',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = []
      const gaId = env.VITE_GOOGLE_MEASUREMENT_ID
      const plausibleDomain = env.VITE_PLAUSIBLE_DOMAIN

      if (gaId) {
        tags.push(
          {
            tag: 'script',
            attrs: {
              async: true,
              src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
            },
            injectTo: 'head',
          },
          {
            tag: 'script',
            children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaId)});`,
            injectTo: 'head',
          }
        )
      }

      if (plausibleDomain) {
        tags.push({
          tag: 'script',
          attrs: {
            defer: true,
            'data-domain': plausibleDomain,
            src: 'https://plausible.io/js/plausible.js',
          },
          injectTo: 'head',
        })
      }

      return tags
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    // Percorsi relativi: la build funziona anche in una sottocartella
    // (es. GitHub Pages su /gioco/).
    base: './',
    plugins: [react(), analytics(env)],
    server: { port: 3000, host: true },
    preview: { port: 3000, host: true },
    build: { outDir: 'build' },
    test: {
      environment: 'jsdom',
      setupFiles: './src/setupTests.ts',
      css: false,
    },
  }
})
