import { defineConfig, globalIgnores } from 'eslint/config';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import nextPlugin from '@next/eslint-plugin-next';
import { fixupPluginRules } from '@eslint/compat';
// Babel 8 provides ESLint 10's scope APIs and parses TypeScript syntax without
// depending on the installed TypeScript compiler. Next's bundled Babel 7 parser
// lacks scopeManager.addGlobals; typescript-eslint still rejects TypeScript 7.
import babelParser from '@babel/eslint-parser';
import globals from 'globals';

// eslint-config-next (any of its exports: '.', './core-web-vitals', './typescript')
// unconditionally requires the `typescript-eslint` package as soon as it is
// imported, and that package refuses to load at all under TypeScript 7 ("does not
// support TS 7.0" -- confirmed this is not limited to type-aware rules:
// @typescript-eslint/parser throws the same way even just parsing syntax). So this
// reconstructs eslint-config-next's base ruleset (React/hooks/a11y/Next-specific
// rules -- the actual content of its 'next' config block) directly from the
// underlying plugins it wraps, without going through its own entrypoint. This is a
// fork of that upstream config, not a smaller subset of it: it deliberately drops
// eslint-config-next/typescript's @typescript-eslint-based rules (the only part
// that behaves differently from the original is that layer), since nothing in that
// ecosystem can run under TS 7 today. Re-adopt eslint-config-next directly once
// typescript-eslint ships TS 7 support:
// https://github.com/typescript-eslint/typescript-eslint/issues/10940
export default defineConfig([
  {
    name: 'next',
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    plugins: {
      // These plugins still call context methods removed in ESLint 10.
      // ESLint's official adapter preserves their rules while restoring those
      // APIs. The matching package.json peer overrides use this same adapter.
      react: fixupPluginRules(react),
      'react-hooks': reactHooks,
      import: fixupPluginRules(importPlugin),
      'jsx-a11y': fixupPluginRules(jsxA11y),
      '@next/next': nextPlugin,
    },
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        sourceType: 'module',
        allowImportExportEverywhere: true,
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ['typescript', 'jsx'] },
        },
      },
      globals: { ...globals.browser, ...globals.node },
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      'import/no-anonymous-default-export': 'warn',
      'react/no-unknown-property': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'jsx-a11y/alt-text': ['warn', { elements: ['img'], img: ['Image'] }],
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'react/jsx-no-target-blank': 'off',
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);
