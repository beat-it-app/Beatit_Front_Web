import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // 세 번째 인자 ''는 VITE_로 시작하지 않는 값(API_ORIGIN)까지 읽겠다는 뜻. 이 값은 개발 서버에서만 쓰이고 브라우저로 가지 않는다
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    build: { assetsInlineLimit: 0 },
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // 배포 환경의 api/proxy.ts와 같은 역할: /api/performances → {백엔드}/performances
      proxy: env.API_ORIGIN
        ? {
            '/api': {
              target: env.API_ORIGIN,
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/api/, ''),
            },
          }
        : undefined,
    },
  }
})
