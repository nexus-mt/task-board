import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages（https://nexus-mt.github.io/task-board/）で公開するため
// base をリポジトリ名に合わせる。ローカル開発時は '/' を使う。
export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/task-board/' : '/',
  plugins: [react()],
})
