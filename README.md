# React Template

Starter template com React 18 + Vite + TypeScript, pronto para uso em novos projetos.

## Stack

- **React 18** + **Vite**
- **TypeScript** (strict)
- **React Router DOM v6**
- **TanStack React Query v5** + DevTools
- **Axios** (instância configurada com interceptors)
- **React Hook Form** + **Zod** + `@hookform/resolvers`
- **ESLint** (flat config v9) + **Prettier**
- **Husky** + **lint-staged** + **Commitlint** (conventional commits)
- **Vitest** + **Testing Library** + jsdom
- **GitHub Actions** CI (lint, typecheck, testes)
- **clsx** + **tailwind-merge** (`cn()`)

## Scripts

| Script                  | Descrição                                  |
| ----------------------- | ------------------------------------------ |
| `npm run dev`           | Inicia o servidor de desenvolvimento       |
| `npm run build`         | Build de produção (typecheck + vite build) |
| `npm run preview`       | Visualiza o build de produção localmente   |
| `npm run lint`          | Roda o ESLint                              |
| `npm run lint:fix`      | Corrige automaticamente erros de lint      |
| `npm run format`        | Formata todos os arquivos com Prettier     |
| `npm run format:check`  | Verifica formatação sem modificar arquivos |
| `npm run typecheck`     | Verifica tipos TypeScript sem compilar     |
| `npm run test`          | Roda os testes uma vez (CI mode)           |
| `npm run test:watch`    | Roda os testes em modo watch               |
| `npm run test:coverage` | Gera relatório de cobertura de testes      |

## Primeiros Passos

```bash
# 1. Clone o template
git clone <repo-url> meu-projeto
cd meu-projeto

# 2. Configure as variáveis de ambiente
cp .env.example .env

# 3. Instale as dependências
npm install

# 4. Inicie o desenvolvimento
npm run dev
```

Veja [SETUP.md](./SETUP.md) para detalhes sobre a estrutura de pastas, path aliases e como adicionar novas features.

## Commits

Este projeto usa [Conventional Commits](https://www.conventionalcommits.org/).

```
feat(scope): add new feature
fix(scope): fix bugs
chore: update dependencies
```
