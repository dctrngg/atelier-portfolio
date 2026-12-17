import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base './' đảm bảo chạy ổn trên mọi sub-path của GitHub Pages (username.github.io/repo-name/) hoặc custom domain (0 VNĐ)
export default defineConfig({
  base: './',
  plugins: [react()],
});
