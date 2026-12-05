import { defineConfig } from 'vite';
export default defineConfig({
  // Library mode otherwise preserves Node environment checks in ECharts/zrender.
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    target: 'safari16.4',
    outDir: '../custom_components/telepath/frontend',
    emptyOutDir: true,
    rollupOptions: { output: { manualChunks: { localize: ['src/localize.ts'] } } },
    lib: { entry: 'src/telepath-panel.ts', formats: ['es'], fileName: () => 'telepath-panel.js' },
  },
});
