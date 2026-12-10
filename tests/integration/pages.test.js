import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de Em Construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    const body = await response.text();

    // Confere o título visível da página (<h1>), e não o HTML inteiro: o
    // <title> do layout também contém "Em Construção".
    const heading = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];

    expect(response.status).toBe(200);
    expect(heading).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
