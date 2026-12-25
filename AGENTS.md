# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://tabnews.com.br) desenvolvida para o [curso.dev](https://curso.dev), construída com o auxílio de agentes de IA.

Repositório: https://github.com/fabiosvf/clone-tabnews-ia

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React** / **React DOM**
- **JavaScript** puro (sem TypeScript)
- **PostgreSQL 19.0** rodando no Docker (`infra/compose.yaml`), com as credenciais locais em `.env.development`. Quando a variável `DATABASE_URL` existe (como no Preview da Vercel, com um banco do Neon), ela tem preferência sobre as credenciais separadas e a conexão usa SSL.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm start` — servir o build de produção
- `npm run lint` — verificar o código com ESLint
- `npm run format` — formatar o código com Prettier
- `npm run format:check` — verificar a formatação sem alterar arquivos
- `npm run services:up` — subir o banco de dados local no Docker
- `npm run services:stop` — parar o banco de dados local, mantendo o container
- `npm run services:down` — remover o container do banco de dados local (os dados são apagados)
- `npm test` — subir o banco, fazer o build, subir o servidor na porta 3100, rodar os testes com Vitest e desligar o servidor

## Regras

- **Toda rota precisa de um teste E2E.** O teste acessa o servidor e o banco de dados de verdade, por HTTP, sem mocks. Os testes ficam em `tests/integration/`, espelhando o caminho da rota (por exemplo, `GET /api/v1/status` é testada em `tests/integration/api/v1/status/get.test.js`).
- **Siga o GitHub Flow.** Nunca faça commit direto na `main`, nem para mudanças pequenas. Toda mudança segue estes passos:
  1. Atualize a `main` e crie uma branch nova a partir dela: `git switch main && git pull`, depois `git switch -c <branch>`.
  2. Faça os commits na branch, dê push (`git push -u origin <branch>`) e abra um pull request para a `main`.
  3. Espere todos os checks do CI passarem e faça o merge com commit de merge (`gh pr merge --merge`). Se algum check falhar, corrija na própria branch e não faça o merge.
  4. Depois do merge, volte para a `main` e atualize-a (`git switch main && git pull`). Só então apague a branch local (`git branch -d <branch>`) e a remota (`git push origin --delete <branch>`).
