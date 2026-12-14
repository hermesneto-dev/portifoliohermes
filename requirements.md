# Requisitos do portfólio

## Objetivo
Evoluir o portfólio estático de Hermes sem perder a identidade minimalista em preto e branco, tornando a navegação, o tema e a estrutura do código mais claros e fáceis de ampliar.

## Requisitos funcionais
- O site deve apresentar no mínimo três páginas acessíveis pelo menu: Início (`/`), Sobre (`/sobre`), Projetos (`/projetos`) e Contato (`/contato`).
- As páginas devem compartilhar um layout com cabeçalho, rodapé e área de conteúdo roteada.
- O visitante deve poder alternar entre tema escuro e claro. A escolha deve persistir no `localStorage` e ser aplicada em todas as rotas.
- O portfólio deve continuar exibindo os dados reais já fornecidos: formação na Universidade Ceuma, áreas de atuação, tecnologias, cinco projetos, LinkedIn, WhatsApp e GitHub.
- Componentes reutilizáveis `Button` e `Card` devem usar utilitários do Tailwind CSS.
- Deve existir um serviço genérico de `fetch` pronto para uma API futura, com validação de respostas HTTP e JSON.

## Limites do escopo
- O projeto segue estático e não ganha backend, banco de dados ou endpoint fictício.
- A camada de API não é chamada pela interface enquanto não houver um endereço real configurado em `VITE_API_BASE_URL`.
- O deploy permanece na Vercel; as rotas devem funcionar em navegação interna e por acesso direto, usando o fallback SPA já configurado.

## Critérios de aceite
- `pnpm check` e `pnpm build:static` terminam sem erros.
- As quatro rotas retornam a aplicação e aparecem no manifesto `client/public/manus-routes.json`.
- A preferência de tema sobrevive a uma atualização de página.
- O README descreve a nova navegação, estrutura, tema e configuração opcional da API sem afirmar que existe um backend.
