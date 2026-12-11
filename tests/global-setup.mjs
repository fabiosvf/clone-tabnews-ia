import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import pg from "pg";

const require = createRequire(import.meta.url);

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

let server;

async function waitForDatabase() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (true) {
    const client = new pg.Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await client.connect();
      await client.query("SELECT 1;");
      return;
    } catch (error) {
      if (Date.now() >= deadline) {
        throw new Error(
          `O banco de dados não respondeu em ${STARTUP_TIMEOUT_MS}ms: ${error.message}`,
        );
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    } finally {
      await client.end().catch(() => {});
    }
  }
}

async function waitForServer() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS}ms.`);
}

export async function setup({ provide }) {
  // O `next start` só carrega os arquivos .env de produção. Os testes usam o
  // banco local, então as credenciais vêm do .env.development e são herdadas
  // pelo processo do servidor.
  process.loadEnvFile(".env.development");
  await waitForDatabase();

  // Executa o binário do Next diretamente (sem npm/npx no meio) para que o
  // kill no teardown atinja o processo do servidor.
  server = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "--port", String(PORT)],
    { stdio: "inherit" },
  );

  await waitForServer();
  provide("baseUrl", BASE_URL);
}

export async function teardown() {
  if (!server || server.exitCode !== null) return;

  const exited = new Promise((resolve) => server.once("exit", resolve));
  server.kill("SIGTERM");
  await exited;
}
