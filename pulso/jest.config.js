/** Configuración de Jest para pruebas unitarias con React Testing Library + MSW. */
export default {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: { url: 'http://localhost/' },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  // Algunas dependencias de MSW se publican solo como ESM (.mjs): se transforman
  // todos los .mjs con Babel para que Jest (CommonJS) pueda cargarlos.
  transform: { '^.+\\.(m?js|jsx)$': 'babel-jest' },
  transformIgnorePatterns: ['/node_modules/(?!(msw|@mswjs|@open-draft|rettime|until-async)/).+\\.js$'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
    '\\.(png|jpg|jpeg|gif|svg|webp)$': '<rootDir>/src/__tests__/__mocks__/archivo.js',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx', // punto de entrada del navegador (arranca el Service Worker)
    '!src/mocks/**', // backend simulado: es infraestructura de pruebas, no código de la app
    '!src/setupTests.js',
    '!src/__tests__/**',
  ],
  coverageReporters: ['text', 'text-summary', 'html', 'lcov'],
  coverageThreshold: {
    global: { statements: 90, functions: 90, lines: 90, branches: 80 },
  },
}
