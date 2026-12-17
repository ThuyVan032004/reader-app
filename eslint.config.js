const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

const CODE_FILES = ['**/*.{js,jsx,cjs,mjs,ts,tsx}'];
const SCREEN_AND_ROUTE_FILES = ['src/screens/**/*.{ts,tsx}', 'src/app/**/*.{ts,tsx}'];
const SCREEN_COMPONENT_FILES = ['src/screens/**/*.tsx'];
const STYLED_SOURCE_FILES = ['src/**/*.{ts,tsx}'];
const NODE_SCRIPT_FILES = ['scripts/**/*.{js,cjs,mjs}', '*.config.{js,cjs,mjs}'];
const FORM_COMPONENT_FILES = ['src/components/forms/**'];

const NODE_GLOBALS = {
  __dirname: 'readonly',
  __filename: 'readonly',
  Buffer: 'readonly',
  console: 'readonly',
  exports: 'writable',
  global: 'readonly',
  module: 'writable',
  process: 'readonly',
  require: 'readonly',
};

const sharedComponentMessage = (replacement) =>
  `Use ${replacement} from '@/components' instead (CLAUDE.md > Coding conventions 1; .claude/rules/screens.md).`;

const rawPrimitiveImports = [
  {
    name: 'react-native',
    importNames: ['Text'],
    message: sharedComponentMessage('AppText'),
  },
  {
    name: 'react-native',
    importNames: [
      'Pressable',
      'TouchableOpacity',
      'TouchableHighlight',
      'TouchableWithoutFeedback',
      'TouchableNativeFeedback',
      'Button',
    ],
    message: sharedComponentMessage('AppPressable / AppButton'),
  },
  {
    name: 'react-native',
    importNames: ['TextInput'],
    message: sharedComponentMessage('AppTextInput (inside AppForm) / AppSearch'),
  },
  {
    name: 'react-native',
    importNames: ['Modal'],
    message: sharedComponentMessage('AppModal'),
  },
  {
    name: 'react-native',
    importNames: ['Switch'],
    message: sharedComponentMessage('AppSwitch'),
  },
  {
    name: 'react-native',
    importNames: ['useColorScheme'],
    message:
      "Resolve colors through useTheme() (or useColorScheme) from '@/hooks' (.claude/rules/styling.md; CLAUDE.md > Rules).",
  },
  {
    name: '@react-native-segmented-control/segmented-control',
    message: sharedComponentMessage('AppSegmentedControl'),
  },
];

const navigationImportPatterns = [
  {
    group: ['@react-navigation/*'],
    message:
      "Navigate with Expo Router: import Link, router, useLocalSearchParams from 'expo-router' (.claude/rules/expo.md).",
  },
];

const atomCreatorPatterns = [
  {
    group: ['jotai', 'jotai/*'],
    importNamePattern: '^atom',
    message: "Declare Jotai atoms only in src/store/ and import them from '@/store' (CLAUDE.md > Rules).",
  },
];

const formLibraryPatterns = [
  {
    group: ['react-hook-form', 'react-hook-form/*', '@hookform/resolvers', '@hookform/resolvers/*'],
    message:
      "Build forms with AppForm and AppTextInput from '@/components'; react-hook-form and @hookform/resolvers are imported only in src/components/forms/ (.claude/rules/screens.md).",
  },
];

const ROOT_LAYOUT_FILE = 'src/app/_layout.tsx';
const COVER_PALETTE_FILE = 'src/screens/shelf/shelf.helper.ts';

const withoutRestriction = (name, importName) =>
  rawPrimitiveImports.filter(
    (restriction) => !(restriction.name === name && (!importName || restriction.importNames?.includes(importName)))
  );

const screenAndRouteImportRule = (paths) => [
  'error',
  { paths, patterns: [...navigationImportPatterns, ...atomCreatorPatterns, ...formLibraryPatterns] },
];

const HEX_COLOR = '/^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/';
const FUNCTIONAL_COLOR = '/^\\s*(rgba?|hsla?)\\(/i';
const DESIGN_NUMBER_KEYS =
  '/^(padding|margin|gap|rowGap|columnGap|width|height|minWidth|minHeight|maxWidth|maxHeight|top|right|bottom|left|start|end|inset|fontSize|lineHeight|letterSpacing|borderRadius|border[A-Za-z]*Radius|borderWidth|border[A-Za-z]*Width|shadowRadius|shadowOpacity|elevation|duration|delay)/';
const tokenMessage =
  'Use a token from src/constants/theme.ts (colors via useTheme()); literal design values are not allowed (.claude/rules/styling.md).';

const hexColorSelectors = [
  { selector: `Literal[value=${HEX_COLOR}]`, message: `Hex color literal. ${tokenMessage}` },
  { selector: `TemplateElement[value.raw=${HEX_COLOR}]`, message: `Hex color literal. ${tokenMessage}` },
];

const functionalColorSelectors = [
  { selector: `Literal[value=${FUNCTIONAL_COLOR}]`, message: `rgb/rgba/hsl color literal. ${tokenMessage}` },
  {
    selector: `TemplateElement[value.raw=${FUNCTIONAL_COLOR}]`,
    message: `rgb/rgba/hsl color literal. ${tokenMessage}`,
  },
];

const numericStyleSelectors = [
  {
    selector: `Property[key.name=${DESIGN_NUMBER_KEYS}] > Literal.value[value=type(number)][value!=0]`,
    message: `Numeric design value. ${tokenMessage}`,
  },
  {
    selector: `Property[key.name=${DESIGN_NUMBER_KEYS}] > UnaryExpression.value > Literal[value=type(number)]`,
    message: `Numeric design value. ${tokenMessage}`,
  },
  {
    selector: "Property[key.name='opacity'] > Literal.value[value=type(number)][value!=0][value!=1]",
    message: `Opacity other than 0 or 1. ${tokenMessage}`,
  },
];

const styleLiteralSelectors = [...hexColorSelectors, ...functionalColorSelectors, ...numericStyleSelectors];

const helperMessage =
  "Move module-level functions into the screen's <screen>.helper.ts; a screen .tsx declares only components (.claude/rules/screens.md).";

const moduleLevelFunctionSelectors = [
  { selector: 'Program > FunctionDeclaration[id.name=/^[a-z]/]', message: helperMessage },
  { selector: 'Program > ExportNamedDeclaration > FunctionDeclaration[id.name=/^[a-z]/]', message: helperMessage },
  {
    selector:
      'Program > VariableDeclaration > VariableDeclarator[id.name=/^[a-z]/] > :matches(ArrowFunctionExpression, FunctionExpression)',
    message: helperMessage,
  },
  {
    selector:
      'Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator[id.name=/^[a-z]/] > :matches(ArrowFunctionExpression, FunctionExpression)',
    message: helperMessage,
  },
];

const interfaceMessage = 'Use an interface that extends the members; `type` is only for unions of constant values.';

const typeAliasSelectors = [
  {
    selector:
      'TSTypeAliasDeclaration > TSIntersectionType.typeAnnotation:has(> TSTypeLiteral):not(:has(> TSTypeReference[typeArguments])):not(:has(> TSTypeReference ~ TSTypeReference))',
    message: interfaceMessage,
  },
];

module.exports = defineConfig([
  globalIgnores([
    'node_modules/**',
    'dist/**',
    'ios/**',
    'android/**',
    '.expo/**',
    'expo-env.d.ts',
    'figma/**',
    '.claude/**',
    '.opencode/**',
    '.idea/**',
    'package-lock.json',
    'assets/**/*.json',
    'src/lib/db/migrations/**',
  ]),
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    files: NODE_SCRIPT_FILES,
    languageOptions: { globals: NODE_GLOBALS },
  },
  {
    files: CODE_FILES,
    rules: {
      'max-lines': ['error', { max: 500, skipBlankLines: false, skipComments: false }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      'no-restricted-syntax': ['error', ...typeAliasSelectors],
      'no-warning-comments': ['warn', { terms: ['todo', 'fixme', 'xxx', 'hack'], location: 'start' }],
    },
  },
  {
    files: STYLED_SOURCE_FILES,
    ignores: ['src/constants/**'],
    rules: {
      'no-restricted-syntax': ['error', ...styleLiteralSelectors, ...typeAliasSelectors],
    },
  },
  {
    files: [COVER_PALETTE_FILE],
    rules: {
      'no-restricted-syntax': ['error', ...functionalColorSelectors, ...numericStyleSelectors, ...typeAliasSelectors],
    },
  },
  {
    files: SCREEN_COMPONENT_FILES,
    rules: {
      'no-restricted-syntax': [
        'error',
        ...styleLiteralSelectors,
        ...moduleLevelFunctionSelectors,
        ...typeAliasSelectors,
      ],
    },
  },
  {
    files: CODE_FILES,
    ignores: FORM_COMPONENT_FILES,
    rules: {
      'no-restricted-imports': ['error', { patterns: formLibraryPatterns }],
    },
  },
  {
    files: STYLED_SOURCE_FILES,
    ignores: ['src/store/**', ...FORM_COMPONENT_FILES],
    rules: {
      'no-restricted-imports': ['error', { patterns: [...atomCreatorPatterns, ...formLibraryPatterns] }],
    },
  },
  {
    files: FORM_COMPONENT_FILES,
    rules: {
      'no-restricted-imports': ['error', { patterns: atomCreatorPatterns }],
    },
  },
  {
    files: SCREEN_AND_ROUTE_FILES,
    rules: {
      'no-restricted-imports': screenAndRouteImportRule(rawPrimitiveImports),
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: ['./src/screens', './src/app'],
              from: './src/components',
              except: ['./index.ts'],
              message: "Import shared UI through the '@/components' barrel (CLAUDE.md > Coding conventions 1).",
            },
            {
              target: ['./src/screens', './src/app'],
              from: './src/types',
              except: ['./index.ts'],
              message: "Import shared types through the '@/types' barrel (CLAUDE.md > Coding conventions 1).",
            },
          ],
        },
      ],
    },
  },
  {
    files: [ROOT_LAYOUT_FILE],
    rules: {
      'no-restricted-imports': screenAndRouteImportRule(withoutRestriction('react-native', 'useColorScheme')),
    },
  },
]);
