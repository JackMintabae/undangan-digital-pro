import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: process.env.FIGMA ? Number(process.env.PORT) : 3000,
    host: process.env.FIGMA ? (process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0') : true,
    strictPort: Boolean(process.env.FIGMA),
    allowedHosts: true,
  },
  preview: {
    port: 3000,
    allowedHosts: true,
  },
});
