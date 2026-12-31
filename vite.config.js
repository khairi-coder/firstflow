import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/firstflow/',

  plugins: [tailwindcss()],

  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        getStarted: resolve(root, 'get-started.html'),
        howItWorks: resolve(root, 'how-it-works.html'),
        questions: resolve(root, 'questions.html'),
        quiz: resolve(root, 'quiz.html'),
        painSupport: resolve(root, 'pain-support.html'),
      },
    },
  },
})
