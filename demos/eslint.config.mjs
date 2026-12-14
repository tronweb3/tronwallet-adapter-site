import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import vuePlugin from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierPlugin from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

// Same rules the demos had while they lived in tronwallet-adapter.
const sharedTsRules = {
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/no-empty-interface': 'off',
    '@typescript-eslint/consistent-type-imports': 'error',
    '@typescript-eslint/no-require-imports': 'off',
    '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
};

const browserGlobals = {
    ...globals.browser,
    ...globals.node,
    ...globals.es2021,
};

export default defineConfig(
    {
        ignores: [
            '**/node_modules/**',
            '**/.next/**',
            '**/dist/**',
            '**/public/**',
            '**/next-env.d.ts',
            '**/*.tsbuildinfo',
            'eslint.config.mjs',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    prettierPlugin,
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'off',
        },
    },
    {
        files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
        languageOptions: {
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: browserGlobals,
        },
        rules: sharedTsRules,
    },
    {
        files: ['dev-demo/**/*.{ts,tsx}', 'react-ui/**/*.{ts,tsx}'],
        plugins: {
            react: reactPlugin,
            'react-hooks': reactHooksPlugin,
        },
        settings: {
            react: {
                version: '18.3.1',
            },
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            ...reactHooksPlugin.configs.recommended.rules,
            'react/no-unescaped-entities': ['error', { forbid: ['>'] }],
            'react/react-in-jsx-scope': 'off',
            'react-hooks/set-state-in-effect': 'off',
            'react-hooks/unsupported-syntax': 'off',
            'react-hooks/refs': 'off',
            'react-hooks/exhaustive-deps': 'off',
        },
    },
    {
        files: ['vue-ui/**/*.{js,ts,vue}'],
        languageOptions: {
            parser: vueParser,
            parserOptions: {
                parser: tseslint.parser,
                ecmaVersion: 2022,
                sourceType: 'module',
                extraFileExtensions: ['.vue'],
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: browserGlobals,
        },
        plugins: {
            vue: vuePlugin,
        },
        rules: {
            ...vuePlugin.configs['flat/recommended'].rules,
            ...sharedTsRules,
            'vue/multi-word-component-names': 'off',
            'no-undef': 'off',
        },
    }
);
