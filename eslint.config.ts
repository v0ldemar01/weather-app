import jsPlugin from '@eslint/js';
import stylisticPlugin from '@stylistic/eslint-plugin';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import { type ESLint, type Linter } from 'eslint';
import { resolve as tsResolver } from 'eslint-import-resolver-typescript';
import importPlugin from 'eslint-plugin-import';
import perfectionistPlugin from 'eslint-plugin-perfectionist';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import sonarjsPlugin from 'eslint-plugin-sonarjs';
import unicornPlugin from 'eslint-plugin-unicorn';
import globals from 'globals';

const JS_MAX_PARAMS_ALLOWED = 3;

const filesConfig: Linter.Config = {
  files: ['**/*.{js,ts,tsx}']
};

const ignoresConfig: Linter.Config = {
  ignores: ['dist', 'node_modules', 'pnpm-lock.yaml']
};

const jsConfig: Linter.Config = {
  languageOptions: {
    globals: globals.browser,
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module'
    }
  },
  rules: {
    ...jsPlugin.configs.recommended.rules,
    'arrow-parens': ['error', 'always'],
    curly: ['error', 'all'],
    eqeqeq: ['error', 'always'],
    'max-params': ['error', JS_MAX_PARAMS_ALLOWED],
    'no-console': ['error'],
    'no-multiple-empty-lines': ['error', { max: 1 }],
    'no-restricted-syntax': [
      'error',
      {
        message: 'Export/Import all (*) is forbidden.',
        selector: 'ExportAllDeclaration,ImportAllDeclaration'
      },
      {
        message: 'Exports should be at the end of the file.',
        selector: 'ExportNamedDeclaration[declaration!=null]'
      },
      {
        message: 'TS enum is forbidden. Use a plain object const instead.',
        selector: 'TSEnumDeclaration'
      },
      {
        message:
          'Prefer `import/export { type X }` over `import/export type { X }`.',
        selector:
          'ImportDeclaration[importKind=type],ExportNamedDeclaration[exportKind=type]'
      }
    ],
    'object-shorthand': ['error'],
    'prefer-destructuring': ['error'],
    quotes: ['error', 'single', { avoidEscape: true }]
  }
};

const importConfig: Linter.Config = {
  plugins: {
    import: importPlugin
  },
  rules: {
    ...importPlugin.configs.recommended.rules,
    'import/exports-last': ['error'],
    'import/extensions': ['off'],
    'import/newline-after-import': ['error'],
    'import/no-default-export': ['error'],
    'import/no-duplicates': ['error']
  },
  settings: {
    'import/parsers': {
      espree: ['.js', '.cjs']
    },
    'import/resolver': {
      typescript: tsResolver
    }
  }
};

const sonarConfig: Linter.Config = {
  plugins: {
    sonarjs: sonarjsPlugin as ESLint.Plugin
  },
  rules: {
    ...sonarjsPlugin.configs.recommended.rules,
    'sonarjs/cognitive-complexity': ['error', 18],
    'sonarjs/no-duplicate-string': ['off'],
    'sonarjs/no-hardcoded-passwords': ['off'],
    'sonarjs/prefer-regexp-exec': ['off'],
    'sonarjs/todo-tag': ['off']
  }
};

const unicornConfig: Linter.Config = {
  plugins: {
    unicorn: unicornPlugin
  },
  rules: {
    ...unicornPlugin.configs.recommended.rules,
    'unicorn/no-null': ['off'],
    'unicorn/prevent-abbreviations': ['off']
  }
};

const perfectionistConfig: Linter.Config = {
  plugins: {
    perfectionist: perfectionistPlugin
  },
  rules: perfectionistPlugin.configs['recommended-natural']
    .rules as Linter.RulesRecord
};

const stylisticConfig: Linter.Config = {
  plugins: {
    '@stylistic/js': stylisticPlugin
  },
  rules: {
    '@stylistic/js/lines-between-class-members': ['error', 'always'],
    '@stylistic/js/padding-line-between-statements': [
      'error',
      {
        blankLine: 'never',
        next: 'export',
        prev: 'export'
      },
      {
        blankLine: 'always',
        next: '*',
        prev: ['block-like', 'throw', 'type']
      },
      {
        blankLine: 'always',
        next: ['return', 'block-like', 'throw', 'type'],
        prev: '*'
      }
    ]
  }
};

const typescriptConfig: Linter.Config = {
  ignores: ['lint-staged.config.js', 'prettier.config.js'],
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      project: './tsconfig.app.json'
    }
  },
  plugins: {
    '@typescript-eslint': tsPlugin as unknown as ESLint.Plugin
  },
  rules: {
    ...(tsPlugin.configs['strict-type-checked']?.rules as Linter.RulesRecord),
    '@typescript-eslint/consistent-type-exports': ['error'],
    '@typescript-eslint/consistent-type-imports': [
      'error',
      { fixStyle: 'inline-type-imports' }
    ],
    '@typescript-eslint/explicit-function-return-type': [
      'error',
      { allowTypedFunctionExpressions: true }
    ],
    '@typescript-eslint/no-magic-numbers': ['off'],
    '@typescript-eslint/no-misused-promises': [
      'error',
      { checksVoidReturn: false }
    ],
    '@typescript-eslint/no-unnecessary-type-parameters': ['off'],
    '@typescript-eslint/restrict-template-expressions': [
      'error',
      { allowNumber: true }
    ],
    '@typescript-eslint/return-await': ['error', 'always']
  }
};

const reactConfig: Linter.Config = {
  plugins: {
    react: reactPlugin as unknown as ESLint.Plugin,
    'react-hooks': reactHooksPlugin as unknown as ESLint.Plugin,
    'react-refresh': reactRefreshPlugin as unknown as ESLint.Plugin
  },
  rules: {
    ...reactPlugin.configs.recommended.rules,
    ...reactHooksPlugin.configs.recommended.rules,
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true }
    ],
    'react/react-in-jsx-scope': ['off']
  },
  settings: {
    react: { version: 'detect' }
  }
};

const overridesConfigs: Linter.Config[] = [
  {
    files: [
      'eslint.config.ts',
      'lint-staged.config.js',
      'postcss.config.js',
      'prettier.config.js',
      'tailwind.config.js',
      'vite.config.ts'
    ],
    languageOptions: {
      parserOptions: {
        project: false
      }
    },
    rules: {
      ...(tsPlugin.configs['disable-type-checked']
        ?.rules as Linter.RulesRecord),
      'import/no-default-export': ['off']
    }
  },
  {
    files: ['*.js'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['off']
    }
  },
  {
    files: ['**/*.tsx'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['off']
    }
  }
];

const config: Linter.Config[] = [
  filesConfig,
  ignoresConfig,
  jsConfig,
  importConfig,
  sonarConfig,
  unicornConfig,
  perfectionistConfig,
  stylisticConfig,
  typescriptConfig,
  reactConfig,
  ...overridesConfigs
];

export default config;
