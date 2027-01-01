import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  base: '/firstflow/',

  plugins: [tailwindcss()],

  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        getStarted: resolve(import.meta.dirname, 'get-started.html'),
        howItWorks: resolve(import.meta.dirname, 'how-it-works.html'),
        questions: resolve(import.meta.dirname, 'questions.html'),
        quiz: resolve(import.meta.dirname, 'quiz.html'),
        painSupport: resolve(import.meta.dirname, 'pain-support.html'),
        productGuide: resolve(import.meta.dirname, 'product-guide.html'),
        simulator: resolve(import.meta.dirname, 'simulator.html'),
        knowledgeCheck: resolve(import.meta.dirname, 'knowledge-check.html'),
        readyPlan: resolve(import.meta.dirname, 'ready-plan.html'),
      },
    },
  },
})
