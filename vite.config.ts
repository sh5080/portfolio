import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// 플래너와 같은 Tailscale 주소의 /portfolio/ 아래에서 서빙된다.
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
