# Shopping Cart App — Frontend

Frontend da aplicação de carrinho de compras desenvolvida para a disciplina de Estrutura de Dados.

**Equipe:** 
Lucas Gabriel Volpato Martins Bezerra, 
Ana Laura Martins, 
Luisa de Matos

---

## Tecnologias

- [Next.js 16](https://nextjs.org) — App Router
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Ant Design](https://ant.design)
- [pnpm](https://pnpm.io)

## Pré-requisitos

- Node.js 20+
- pnpm
- Backend [`shopping-cart-api`](../shopping-cart-api) rodando em `http://localhost:8000`

## Instalação

```bash
pnpm install
```

## Executar

```bash
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Listagem de produtos |
| `/products/[id]` | Detalhe do produto |
| `/cart` | Carrinho |
| `/checkout` | Finalizar compra |
| `/orders` | Histórico de pedidos |
| `/orders/[id]` | Detalhe do pedido |
| `/profile` | Perfil do usuário |
| `/login` | Login |
| `/register` | Cadastro |

## Estrutura

```
src/
  app/          # Páginas (Next.js App Router)
  components/   # Componentes reutilizáveis
  context/      # AuthContext e CartContext
  services/     # Camada de integração com a API
  types/        # Interfaces e enums TypeScript
  lib/          # Utilitários (auth, formatters, hooks)
```
