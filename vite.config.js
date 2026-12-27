import react from '@vitejs/plugin-react';

export default {
  root: 'client',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
  // Kërkesat "/api" shkojnë te serveri Express.
  server: { proxy: { '/api': 'http://localhost:3001' } },
};
