import { defineConfig } from 'oxlint';
import solidV2 from 'eslint-plugin-solid/configs/v2';

export default defineConfig({
  options: {
    maxWarnings: 0,
  },
  jsPlugins: ['eslint-plugin-solid'],
  ignorePatterns: ['**/*.gen.*', 'dist'],
  settings: solidV2.settings,
  rules: {
    ...solidV2.rules,
    // '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
  },
});
