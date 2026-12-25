import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Os testes acessam o servidor e o banco de verdade, sem mocks (ver AGENTS.md).
const NO_MOCKS_MESSAGE =
  "Os testes não usam mocks: acesse o servidor e o banco de dados de verdade (ver AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
  },
  {
    files: ["tests/**"],
    rules: {
      "vitest/no-mocks-import": "error",
      // Fake timers (vi.useFakeTimers, vi.setSystemTime) ficam liberados: eles
      // só alteram o relógio do processo de teste, e o servidor e o banco
      // continuam sendo os de verdade.
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "mock",
            "doMock",
            "unmock",
            "doUnmock",
            "importMock",
            "mocked",
            "mockObject",
            "fn",
            "spyOn",
            "stubGlobal",
            "stubEnv",
          ].map((method) => [method, NO_MOCKS_MESSAGE]),
        ),
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
