// jest.config.ts
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: [
      "**/__tests__/**/*.ts",
      "**/?(*.)+(spec|test).ts"
    ],
    testPathIgnorePatterns: [
      "/node_modules/"
    ],
    // Add these options for ESM support
    extensionsToTreatAsEsm: ['.ts'],
    globals: {
      'ts-jest': {
        useESM: true,
      }
    },
    transformIgnorePatterns: [
      'node_modules/(?!(web-tree-sitter)/)',
    ],
};