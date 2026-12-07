import { defineConfig } from '@visual-check/cli';

export default defineConfig({
  storybooks: {
    storybook: { dir: 'storybook', url: 'http://127.0.0.1:6006' },
  },
  affected: {
    // storybook:css generates the gitignored themes.css that preview imports from these.
    selectAll: [
      'packages/main/src/plugin/color-registry.ts',
      'tailwind-color-palette.json',
      'scripts/generate-stylesheet.ts',
    ],
  },
});
