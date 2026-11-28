import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 让构建产物可以放在任意静态路径下打开
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,
    port: 5173,
    // 允许通过 AutoDL 公网代理域名访问
    allowedHosts: ['.cqa1.seetacloud.com', 'localhost'],
  },
  preview: {
    host: true,
    port: 6006,
    strictPort: true,
    allowedHosts: ['.cqa1.seetacloud.com', 'localhost'],
  },
})
