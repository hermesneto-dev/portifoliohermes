<div align="center">

# HERMES

### Portfólio pessoal · Engenharia de Computação

[![React](https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111111?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Router](https://img.shields.io/badge/React_Router-7-111111?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Vite](https://img.shields.io/badge/Vite-7-111111?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-111111?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**Um espaço para apresentar meus projetos, estudos e áreas de interesse em tecnologia.**

[Ver portfólio](https://portifoliohermes.vercel.app/) · [Repositório](https://github.com/hermesneto-dev/portifoliohermes) · [LinkedIn](https://www.linkedin.com/in/hermes-neto)

</div>

---

## Sobre o projeto

Este é o portfólio de Hermes de Almeida Martins Neto, estudante de Engenharia de Computação na Universidade Ceuma. O site reúne uma apresentação pessoal, áreas de atuação, tecnologias utilizadas, projetos acadêmicos e formas de contato.

A interface mantém uma identidade minimalista em preto e branco nos temas escuro e claro, com tipografia de alto contraste, detalhes sutis e layout responsivo para desktop e celular.

## Capturas de tela

### Desktop

![Portfólio Hermes aberto em tela desktop](./docs/screenshots/portfolio-desktop.png)

### Mobile

![Portfólio Hermes aberto em tela mobile](./docs/screenshots/portfolio-mobile.png)

## O que o site apresenta

- **Sobre:** formação em Engenharia de Computação na Universidade Ceuma.
- **Atuação:** Front End, Banco de dados e Mobile.
- **Tecnologias:** HTML, CSS, React, Vite, Git e GitHub.
- **Projetos:** Serviço de Avaliação PlusMedia, Sistema Portuário Evereste, Sistema de Automatização de Clínicas, Loja Virtual OutfitMen e Base do Clássico DayZ.
- **Contato:** LinkedIn, WhatsApp e GitHub.

A navegação usa React Router e está dividida nas páginas Início (`/`), Sobre (`/sobre`), Projetos (`/projetos`) e Contato (`/contato`). Todas compartilham o mesmo cabeçalho e rodapé e funcionam em telas menores.

O seletor de tema alterna entre claro e escuro. A preferência fica salva no `localStorage` e permanece após recarregar a página. A logo do cabeçalho também adapta suas cores ao tema ativo.

## Estrutura e arquitetura

O código fica em `client/src`, separado por responsabilidade: `components` (layout e componentes reutilizáveis), `contexts` e `hooks` (tema global), `data` (conteúdo tipado), `pages` (rotas) e `services` (comunicação HTTP). O planejamento do escopo está em [`requirements.md`](./requirements.md) e a visão de arquitetura em [`architecture.md`](./architecture.md).

Os componentes `Button` e `Card` usam utilitários Tailwind CSS. O serviço [`api.ts`](./client/src/services/api.ts) oferece `apiFetch<T>()`, com tratamento de status HTTP e validação de resposta JSON. Ele está preparado para uma API futura, mas não há backend neste projeto e a interface não envia requisições.

## Tecnologias utilizadas

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 | Componentes e interface da aplicação |
| TypeScript | Tipagem do código |
| React Router 7 | Navegação entre páginas e fallback de rota |
| Context API e localStorage | Tema global com preferência persistente |
| Vite 7 | Servidor de desenvolvimento e build de produção |
| HTML e CSS | Estrutura e apresentação visual |
| Tailwind CSS 4 | Utilitários e integração de estilos no build |
| Lucide React | Ícones da interface |
| Simple Icons | Ícones das tecnologias |
| pnpm | Instalação e execução dos comandos |
| Vercel | Hospedagem do site estático e fallback de rotas |

## Executar localmente

É necessário ter Node.js e pnpm instalados. A versão do pnpm usada pelo projeto está declarada no `package.json`.

```bash
git clone https://github.com/hermesneto-dev/portifoliohermes.git
cd portifoliohermes
pnpm install --frozen-lockfile
pnpm dev:static
```

Abra `http://localhost:3000` no navegador. O comando `pnpm check` verifica os tipos, e `pnpm run build:static` cria a versão de produção em `dist/public/`.

```bash
pnpm check
pnpm run build:static
```

## Deploy e navegação direta

**Site publicado:** [https://portifoliohermes.vercel.app/](https://portifoliohermes.vercel.app/)

O projeto é uma aplicação front-end estática e não possui uma API própria nem banco de dados. Os arquivos compilados são servidos pela Vercel. A configuração em [`vercel.json`](./vercel.json) define o comando de build, o diretório `dist/public` e o fallback para `/index.html`. Assim, uma requisição direta a `/sobre`, `/projetos` ou `/contato` recebe a entrada da SPA em vez de um 404 do servidor.

O cliente de API pode ser habilitado quando houver um endpoint real: configure `VITE_API_BASE_URL` em `.env.local`, usando `.env.example` como referência. Sem essa configuração, `apiFetch` informa claramente que a URL não foi definida. A validação local conferiu as quatro rotas, o fallback SPA, o menu móvel e a persistência do tema. Não há endpoint de backend para testar.

## Reflexão

### Qual é o impacto de ter um projeto documentado e publicado no portfólio como desenvolvedor?

Um projeto documentado e publicado permite que outras pessoas conheçam o resultado sem precisar configurar o ambiente primeiro. O código mostra como a aplicação foi feita; a documentação explica o propósito, as tecnologias e como executá-la. Juntos, esses elementos tornam o trabalho mais fácil de avaliar e demonstram cuidado com comunicação e manutenção.

### Por que o README é a primeira coisa que um recrutador lê?

Ao abrir um repositório no GitHub, o README aparece junto do código e oferece o primeiro contexto sobre o projeto. Ele ajuda o recrutador a entender rapidamente o que foi construído, quais ferramentas foram usadas e onde acessar a aplicação. Um README claro reduz o esforço para avaliar o trabalho e orienta a exploração dos arquivos.

---

<div align="center">

Feito por **Hermes de Almeida Martins Neto** · [LinkedIn](https://www.linkedin.com/in/hermes-neto) · [GitHub](https://github.com/hermesneto-dev)

</div>
