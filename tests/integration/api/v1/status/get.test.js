import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

    const { database } = body.dependencies;
    expect(database.version).toBe("19.0");
    expect(database.max_connections).toBe(100);
    // A própria rota mantém uma única conexão aberta enquanto consulta o banco.
    expect(database.opened_connections).toBe(1);
  });

  // Quebra intencional para validar o plugin do Vitest no ESLint.
  test("teste sem expect", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
