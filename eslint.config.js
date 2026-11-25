const expoConfig = require('eslint-config-expo/flat');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

const FEATURE_NAMES = [
  'auth',
  'home',
  'membership',
  'attendance',
  'measurements',
  'profile',
  'access-request',
];

const featureImportPatterns = FEATURE_NAMES.map((name) => `@/features/${name}/*`);

module.exports = [
  { ignores: ['dist/*', '.expo/*', 'node_modules/*', 'docs/*', 'coverage/*'] },
  ...expoConfig,
  prettierRecommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    // core y shared no conocen las funcionalidades.
    files: ['src/core/**/*.{ts,tsx}', 'src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features', '@/features/*', '**/features/**'],
              message: 'core y shared no pueden importar de features.',
            },
          ],
        },
      ],
    },
  },
  {
    // Una funcionalidad solo usa de otra lo que exporta su index.ts.
    files: ['src/features/**/*.{ts,tsx}', 'app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: featureImportPatterns,
              message: 'Importa solo desde el index.ts de la funcionalidad (@/features/<nombre>).',
            },
          ],
        },
      ],
    },
  },
];
