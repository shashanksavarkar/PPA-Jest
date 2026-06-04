import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Define linting configuration using the new ESLint Flat Config format
export default defineConfig([
  // Ignore specific build/output directories globally from linting checks
  globalIgnores(['dist', 'coverage']),
  {
    // Apply this configuration block to all Javascript and JSX files
    files: ['**/*.{js,jsx}'],
    // Extend preset rules from ESLint, React hooks, and Vite-specific React Refresh plugins
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    // Configure parser and environment options
    languageOptions: {
      // Define browser globals (e.g., window, document) so they are recognized by the linter
      globals: globals.browser,
      // Configure JSX parse features
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
