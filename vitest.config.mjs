import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Sobe o servidor de produção antes dos testes e o desliga ao final.
    globalSetup: ["./tests/global-setup.mjs"],
    // Falha qualquer teste que termine sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
