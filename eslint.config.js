import globals from 'globals';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import jsPlugin from '@eslint/js';
import stylisticPlugin from '@stylistic/eslint-plugin';
import reactPlugin from 'eslint-plugin-react';
import customRules from './eslint-rules/index.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default [
    stylisticPlugin.configs['recommended-flat'],
    {
        files: [
            '**/*.{js,jsx,ts,tsx}'
        ],
        linterOptions: {
            reportUnusedDisableDirectives: 'warn',
        },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            parser: tsParser,
            parserOptions: {
                tsconfigRootDir: __dirname,
                ecmaFeatures: {
                    jsx: true,
                },
                project: ['./tsconfig.app.json']
            },
            globals: {
                ...globals.browser,
            },
        },
        plugins: {
            '@typescript-eslint': tsPlugin,
            'react': reactPlugin,
            'custom-rules': customRules
        },
        rules: {
            ...jsPlugin.configs.recommended.rules,
            ...tsPlugin.configs.recommended.rules,
            ...tsPlugin.configs.stylistic.rules,
            ...reactPlugin.configs.recommended.rules,
            ...reactPlugin.configs['jsx-runtime'].rules,
            '@stylistic/quote-props': ['error', 'as-needed'],
            // TODO: работает не корректно, пока отключено
            '@stylistic/indent-binary-ops': 'off',
            '@stylistic/indent': ['error', 4, {
                SwitchCase: 1
            }],
            '@typescript-eslint/consistent-indexed-object-style': 'off',
            '@stylistic/semi': ['error', 'always'],
            '@stylistic/semi-style': ['error', 'last'],
            '@stylistic/no-extra-semi': 'error',
            '@stylistic/arrow-parens': ['error', 'always'],
            '@stylistic/comma-dangle': ['error', 'never'],
            '@stylistic/array-bracket-newline': ['error', 'consistent'],
            '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
            '@stylistic/padding-line-between-statements': ['error', {
                blankLine: 'always',
                prev: '*',
                next: 'return',
            }],
            '@stylistic/lines-around-comment': ['error', {
                allowClassStart: true,
                allowBlockStart: true,
            }],
            '@stylistic/linebreak-style': ['error', 'windows'],
            '@stylistic/max-len': ['error', {
                code: 120,
                ignoreTemplateLiterals: true,
                ignoreStrings: true,
                ignoreRegExpLiterals: true,
            }],
            '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
            '@stylistic/space-before-function-paren': ['error', {
                anonymous: 'always',
                named: 'never',
                asyncArrow: 'always',
            }],
            '@stylistic/switch-colon-spacing': 'error',
            '@stylistic/no-confusing-arrow': 'error',
            '@stylistic/func-call-spacing': 'error',
            '@stylistic/generator-star-spacing': 'error',
            '@stylistic/type-generic-spacing': 'error',
            '@stylistic/member-delimiter-style': [
                'error',
                {
                    multiline: {
                        delimiter: 'semi',
                        requireLast: true,
                    },
                    singleline: {
                        delimiter: 'semi',
                        requireLast: false,
                    },
                    multilineDetection: 'brackets',
                },
            ],
            '@stylistic/multiline-ternary': 'off',
            'no-var': 'error',
            'no-alert': 'error',
            'no-magic-numbers': ['error', {
                ignore: [-1, 0, 1],
                ignoreArrayIndexes: true,
                ignoreDefaultValues: true,
            }],
            'one-var': ['error', 'never'],
            'no-console': ['warn'],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'no-else-return': 'error',
            'no-duplicate-imports': 'error',
            'prefer-const': 'error',
            'no-labels': 'error',
            'no-new': 'error',
            'no-new-func': 'error',
            'no-new-object': 'error',
            'no-unused-private-class-members': 'error',
            'no-useless-call': 'error',
            'no-useless-computed-key': 'error',
            'no-useless-concat': 'error',
            'dot-notation': 'error',
            'default-case': 'error',
            'default-case-last': 'error',
            'max-depth': ['error', { max: 5 }],
            'no-dupe-class-members': 'off',
            'new-cap': 'error',
            'no-void': 'error',
            'no-useless-return': 'error',
            'no-useless-constructor': 'error',
            'no-proto': 'error',
            'no-return-assign': 'error',
            'no-script-url': 'error',
            'no-self-compare': 'error',
            'no-eval': 'error',
            'no-extend-native': 'error',
            'no-extra-bind': 'error',
            'no-implied-eval': 'error',
            'no-invalid-this': 'error',
            'no-iterator': 'error',
            'no-useless-rename': 'error',
            'prefer-destructuring': 'error',
            'no-unreachable-loop': 'error',
            'no-unneeded-ternary': 'error',
            'no-nested-ternary': 'error',
            'no-unmodified-loop-condition': 'error',
            'no-multi-assign': 'error',
            'require-atomic-updates': 'error',
            'no-template-curly-in-string': 'error',
            'yoda': 'error',
            'no-loop-func': 'error',
            'no-lone-blocks': 'error',
            'no-negated-condition': 'error',
            'consistent-return': 'error',
            'array-callback-return': 'error',
            'arrow-body-style': ['error', 'as-needed'],
            'func-name-matching': 'error',
            'grouped-accessor-pairs': 'error',
            'line-comment-position': 'error',
            'max-nested-callbacks': 'error',
            'no-constructor-return': 'error',
            'no-div-regex': 'error',
            'no-label-var': 'error',
            'no-param-reassign': 'error',
            'eqeqeq': ['error', 'always'],
            'require-await': 'error',
            'symbol-description': 'error',
            'unicode-bom': 'error',
            'no-unused-expressions': 'off',
            'no-prototype-builtins': 'off',
            'no-undef': 'off', // TypeScript handles this
            'curly': 'error',
            'default-param-last': 'off',
            '@typescript-eslint/default-param-last': 'error',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/array-type': ['error', { default: 'generic' }],
            '@stylistic/jsx-max-props-per-line': [2, {
                maximum: 1,
                when: 'always',
            }],
            '@stylistic/jsx-indent': ['error', 4],
            '@stylistic/jsx-indent-props': ['error', 4],
            '@stylistic/jsx-self-closing-comp': 'error',
            'react/jsx-fragments': [2, 'syntax'],
            'react/jsx-pascal-case': 2,
            'react/jsx-boolean-value': ['error', 'never'],
            'react/jsx-handler-names': [
                2,
                {
                    eventHandlerPrefix: 'handle',
                    eventHandlerPropPrefix: 'on',
                },
            ],
            'react/no-array-index-key': 1,
            'react/hook-use-state': 2,
            'react/destructuring-assignment': 2,
            'react/button-has-type': 'warn',
            '@stylistic/jsx-one-expression-per-line': ['error', { 'allow': 'non-jsx' }],
            'custom-rules/no-non-boolean-in-jsx-logical-expressions': "error",
            '@typescript-eslint/no-unused-expressions': ['error', {
                allowShortCircuit: true,
                allowTernary: true,
            }],
            '@typescript-eslint/consistent-generic-constructors': 'off',
            '@typescript-eslint/prefer-for-of': 'off',
            '@typescript-eslint/ban-ts-comment': 'off',
            '@typescript-eslint/consistent-type-definitions': 'off',
            '@typescript-eslint/no-empty-function': 'off'
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
    },
    {
        files: ['*.js', '*.mjs'],
        languageOptions: {
            parserOptions: {
                project: null,
            },
        },
    },
    {
        ignores: [
            'node_modules',
            'dist',
            'dist-ssr',
            'build',
            'coverage',
            '.vite',
            'eslint-rules',
            'public',
            '*.config.js',
            '*.config.ts',
            '*.config.mjs',
            'eslint.config.js',
            'vite.config.ts',
            'postcss.config.js',
            'src/settings/**/*.js',
            '*.json',
            '*.svg',
            '*.png',
            '*.jpg',
            '*.jpeg',
            '*.gif',
            '*.ico',
            '*.woff',
            '*.woff2',
            '*.ttf',
            '*.eot',
            '*.scss',
            '*.css',
            'index.html',
            '*.d.ts',
            '.env',
            '.env.*'
        ]
    }
]
