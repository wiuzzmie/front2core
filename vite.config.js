import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration.
// The React plugin lets Vite understand JSX and enables "Fast Refresh"
// (the page updates instantly when you save a component, without losing state).
// Docs: https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
