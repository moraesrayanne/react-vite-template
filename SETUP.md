# Template Setup

## Estrutura de Pastas

```
src/
├── components/       # Componentes reutilizáveis
│   └── ui/           # Primitivos de UI (botões, inputs, etc.)
├── pages/            # Páginas/rotas da aplicação
├── hooks/            # Custom hooks
├── services/         # Funções de acesso à API (React Query + axios)
├── utils/            # Funções utilitárias puras
├── lib/              # Configuração de libs externas
│   ├── axios.ts      # Instância axios com interceptors
│   └── query-client.ts
├── stores/           # Estado global (ex: Zustand, se adicionado)
├── types/            # Tipos TypeScript compartilhados
└── tests/            # Setup de testes e utilitários de teste
```

## Path Aliases

Todos os aliases estão configurados em `tsconfig.app.json` e `vite.config.ts`:

| Alias           | Caminho            |
| --------------- | ------------------ |
| `@/*`           | `src/*`            |
| `@components/*` | `src/components/*` |
| `@pages/*`      | `src/pages/*`      |
| `@hooks/*`      | `src/hooks/*`      |
| `@services/*`   | `src/services/*`   |
| `@utils/*`      | `src/utils/*`      |
| `@lib/*`        | `src/lib/*`        |
| `@types/*`      | `src/types/*`      |
| `@stores/*`     | `src/stores/*`     |

## Como Adicionar Novas Features

### Nova página

1. Crie `src/pages/MinhaPage.tsx`
2. Adicione a rota em `src/App.tsx`

### Novo serviço de API

1. Crie `src/services/minha-feature.ts` usando `api` de `@lib/axios`
2. Use `useQuery` / `useMutation` do React Query nos hooks ou componentes

### Novo formulário com validação

```ts
import { useFormWithSchema } from '@hooks/use-form-with-schema'
import { z } from 'zod'

const schema = z.object({ email: z.string().email() })

function MyForm() {
  const form = useFormWithSchema(schema, { email: '' })
  // ...
}
```

### Utilitário cn()

```ts
import { cn } from '@utils/cn'
cn('base-class', isActive && 'active', 'p-2 p-4') // → 'base-class active p-4'
```

## Variáveis de Ambiente

Copie `.env.example` para `.env` e preencha os valores.
Todas as variáveis expostas ao frontend devem ter o prefixo `VITE_`.

## Adicionando uma UI Library

Este template não inclui UI library. Para adicionar:

- **shadcn/ui**: `npx shadcn@latest init`
- **HeroUI**: `npm install @heroui/react framer-motion`
- **styled-components**: `npm install styled-components`
