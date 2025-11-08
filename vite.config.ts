import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Environment variables are now handled by the build system.
  // The 'define' block for API keys is no longer necessary.
});
