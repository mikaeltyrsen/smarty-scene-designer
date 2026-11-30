import { defineConfig } from 'vite';
export default defineConfig({
  build: {
    lib: { entry: 'frontend/panel.ts', formats: ['es'], fileName: () => 'smarty-scene-designer.js' },
    outDir: 'custom_components/smarty_scene_designer/frontend',
    emptyOutDir: true,
  },
});
