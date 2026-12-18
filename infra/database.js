import { Client } from "pg";

function getClientConfig() {
  // Em ambientes como o Preview da Vercel, o banco vem de uma URL única e fica
  // na nuvem, onde o SSL é obrigatório. Se a URL trouxer um sslmode, ele tem
  // precedência sobre o ssl abaixo (por exemplo, sslmode=disable o desliga).
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  // Localmente, o banco roda no Docker, sem SSL, com credenciais separadas.
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e a fecha logo em seguida, para que nenhuma
// conexão fique pendurada entre uma requisição e outra.
async function query(queryObject) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
