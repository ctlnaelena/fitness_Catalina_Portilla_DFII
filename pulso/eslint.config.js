import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jest from 'eslint-plugin-jest'

export default [
  { ignores: ['dist', 'coverage', 'public/mockServiceWorker.js'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // Los componentes usados solo en JSX empiezan con mayúscula.
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    // Pruebas unitarias
    files: ['src/__tests__/**', 'src/setupTests.js'],
    ...jest.configs['flat/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.jest } },
    rules: { ...jest.configs['flat/recommended'].rules, 'react-refresh/only-export-components': 'off' },
  },
  {
    // Pruebas E2E
    files: ['cypress/**'],
    languageOptions: { globals: { ...globals.browser, ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } },
  },
  {
    files: ['*.config.js', 'babel.config.cjs'],
    languageOptions: { globals: { ...globals.node } },
  },
]
