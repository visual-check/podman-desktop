import { defineConfig } from '@visual-check/cli';

export default defineConfig({
  storybooks: {
    storybook: { dir: 'storybook', url: 'http://127.0.0.1:6006' },
  },
});
