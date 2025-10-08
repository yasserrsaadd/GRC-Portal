import { FlatCompat } from '@eslint/eslintrc';
import globals from 'globals';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
      'dist-sitemap/**',
      'eslint.config.mjs',
      'cypress/**',
      'public/**'
    ],
  },
  {
    files: ['**/*.js'],
    languageOptions: {
      globals: { ...globals.jest },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-undef': 'warn',
      semi: ['warn', 'always'],
    },
  }, // Load Next.js presets
  ...compat.extends('next/core-web-vitals', 'next/typescript'), // Final override: disable for all JS/TS files (including .tsx)
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      'react/no-unescaped-entities': 'warn',
      'no-unused-vars': 'warn',
      'no-undef': 'warn',
      semi: ['warn', 'always'],
    },
  },
  ...compat.extends('plugin:prettier/recommended'),
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off', // allow `any` type
    },
  },
];

export default eslintConfig;
