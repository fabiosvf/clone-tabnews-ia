import database from "../../../../infra/database.js";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  const maxConnectionsResult = await database.query("SHOW max_connections;");
  // current_database() funciona tanto com a DATABASE_URL quanto com as
  // credenciais separadas, sem depender de POSTGRES_DB.
  const openedConnectionsResult = await database.query(
    "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        // A imagem Debian acrescenta um sufixo, como "19.0 (Debian 19.0-2...)".
        version: versionResult.rows[0].server_version.split(" ")[0],
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
