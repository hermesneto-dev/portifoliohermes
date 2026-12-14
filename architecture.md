# Arquitetura e escopo

## Direção visual

**Estilo:** minimalismo editorial monocromático, continuando a identidade atual do portfólio.

- **Princípios:** contraste legível; conteúdo verdadeiro e direto; componentes consistentes; navegação acessível em telas pequenas e grandes.
- **Cores:** preto e cinzas no tema escuro, branco e cinzas no tema claro; a preferência do visitante não altera a identidade monocromática.
- **Layout:** páginas curtas com hierarquia editorial, títulos grandes, listas e cartões; cabeçalho e rodapé compartilhados.
- **Elementos de assinatura:** linhas finas, pequenos índices em monoespaçada e realces de texto em tons de cinza.
- **Interação:** navegação explícita, foco visível, hover discreto e transições suaves; respeitar `prefers-reduced-motion`.
- **Tipografia:** Manrope para títulos e texto; DM Mono para rótulos, índices e metadados.
- **Essência da marca:** Hermes apresenta projetos e aprendizados de Engenharia de Computação com uma identidade visual sóbria, autoral e objetiva.

## Estrutura planejada

```text
client/src/
├── components/       # Header, Footer, Layout, Button e Card
├── contexts/         # ThemeContext compartilhado entre rotas
├── data/             # Conteúdo estático tipado do portfólio
├── hooks/            # Hook useTheme para consumir o contexto
├── lib/              # Utilitários já existentes
├── pages/            # Início, Sobre, Projetos, Contato e rota não encontrada
├── services/         # Cliente genérico de API baseado em fetch
├── App.tsx           # Definição das rotas e ErrorBoundary
├── index.css         # Tokens dos dois temas, layout e responsividade
└── main.tsx          # Montagem do React e ThemeProvider
```

## Fluxo da aplicação

1. `main.tsx` monta o `ThemeProvider` ao redor da aplicação.
2. `App.tsx` instala React Router e define as páginas sob um layout compartilhado.
3. `Layout` reúne o cabeçalho, o `Outlet` e o rodapé; o cabeçalho contém os links das quatro rotas.
4. `ThemeContext` lê e salva a escolha em `localStorage`, aplicando `data-theme` no elemento raiz.
5. Os dados existentes permanecem estáticos e tipados em `data/portfolio.ts`.
6. `services/api.ts` exporta `apiFetch<T>` para requisições JSON futuras; uma URL real deve ser fornecida por `VITE_API_BASE_URL`. Nenhum backend é criado ou presumido.

## Publicação

O Vite gera uma aplicação estática em `dist/public`. `vercel.json` mantém o fallback para `index.html`, permitindo acesso direto às rotas do React Router. `client/public/manus-routes.json` documenta as rotas visíveis para a prévia WebDev.
