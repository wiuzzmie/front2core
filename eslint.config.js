import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

// ESLint reads our code and warns about likely mistakes before we run it.
// Run it with: npm run lint
//
// - js.configs.recommended   → common JavaScript bugs (unused variables, typos…)
// - reactHooks               → mistakes with React Hooks (e.g. missing useEffect dependencies)
// - reactRefresh.configs.vite → keeps files compatible with Vite's instant reload
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
  },
  {
    // Files in scripts/ run in Node.js (terminal), not the browser,
    // so they may use Node globals such as `process`.
    files: ['scripts/**/*.js'],
    languageOptions: { globals: globals.node },
  },
]);
