import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` → code-split static site in dist/
// `npm run build:single` → one self-contained index.html in dist-single/ (used for the live preview)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    chunkSizeWarningLimit: 1600,
    rollupOptions: mode === 'single' ? {} : {
      output: { manualChunks: (id: string) => (id.includes('three') || id.includes('@react-three') || id.includes('postprocessing') ? 'three' : undefined) },
    },
  },
}));
