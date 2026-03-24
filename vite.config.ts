import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => ['md-linedivider'].includes(tag),
        }
      }
    })
  ],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src') // 设置路径别名
    }
  },
  server: {
    host: '0.0.0.0', // 监听所有网络接口
    port: 3000,
  }
  // build: {
  //   target: 'esnext' // 支持最新的 ES 特性
  // }
})
