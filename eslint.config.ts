import js from '@eslint/js';
import pluginReact from 'eslint-plugin-react';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const frameworkImports = {
  group: [
    'react-router',
    'react-router/*',
    'next',
    'next/*',
    '@tanstack/*',
    '@base-ui/*',
  ],
  message: 'seh-ui는 특정 프레임워크와 Base UI에 묶이지 않는다.',
};

const scaleTokens = {
  name: '@seh-ui/tokens',
  importNames: ['gray', 'orange', 'rose', 'green', 'yellow'],
  message: '컴포넌트는 scale 대신 vars.color의 semantic 이름을 쓴다.',
};

const reactNamespaceImport = {
  selector:
    "ImportDeclaration[source.value='react'] > :matches(ImportSpecifier, ImportDefaultSpecifier)",
  message: "react는 import * as React from 'react'로 가져와 React.으로 쓴다.",
};

export default defineConfig([
  globalIgnores(['**/dist/', '**/coverage/', '.claude/']),
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    settings: { react: { version: '19.2' } },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'func-style': ['error', 'expression'],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-restricted-syntax': ['error', reactNamespaceImport],
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
  {
    files: ['packages/react/src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { paths: [scaleTokens], patterns: [frameworkImports] },
      ],
      'no-restricted-syntax': [
        'error',
        reactNamespaceImport,
        {
          selector:
            "CallExpression[callee.property.name='join'][callee.object.callee.property.name='filter'][callee.object.arguments.0.name='Boolean']",
          message:
            "클래스 이름은 filter(Boolean).join(' ') 대신 utils/join의 join을 쓴다.",
        },
      ],
    },
  },
  {
    files: ['packages/react/src/utils/join.ts'],
    rules: {
      'no-restricted-syntax': ['error', reactNamespaceImport],
    },
  },
  {
    files: ['packages/tokens/src/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            frameworkImports,
            {
              group: ['react', 'react-dom', '@vanilla-extract/*'],
              message: 'tokens는 순수 TS 객체만 둔다.',
            },
          ],
        },
      ],
    },
  },
]);
