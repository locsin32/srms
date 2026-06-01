// ============================================
// Vite Configuration File
// Vite is a fast build tool for modern JavaScript projects
// ============================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Export the Vite configuration
export default defineConfig({
  // Use React plugin for JSX support
  plugins: [react()],
  
  // Server configuration for development
  server: {
    port: 3000,        // Run frontend on port 3000
    open: true,        // Automatically open browser
    proxy: {
      // Proxy API requests to backend server
      '/api': {
        target: 'http://localhost:5000',  // Backend server URL
        changeOrigin: true,
        secure: false
      }
    }
  }
});