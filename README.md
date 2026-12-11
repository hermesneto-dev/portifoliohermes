<div align="center">

# HERMES

### Portfólio pessoal · Engenharia de Computação

[![React](https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111111?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-111111?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-111111?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**Um espaço para apresentar meus projetos, estudos e áreas de interesse em tecnologia.**

[Ver portfólio](https://portifoliohermes.vercel.app/) · [Repositório](https://github.com/hermesneto-dev/portifoliohermes) · [LinkedIn](https://www.linkedin.com/in/hermes-neto)

</div>

---

## Sobre o projeto

Este é o portfólio de Hermes de Almeida Martins Neto, estudante de Engenharia de Computação na Universidade Ceuma. O site reúne uma apresentação pessoal, áreas de atuação, tecnologias utilizadas, projetos acadêmicos e formas de contato.

A interface usa uma identidade minimalista em preto e branco, com tipografia de alto contraste, detalhes sutis e layout responsivo para desktop e celular.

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

A navegação principal leva às seções por âncoras da própria página. O menu também se adapta a telas menores.

## Tecnologias utilizadas

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 | Componentes e interface da aplicação |
| TypeScript | Tipagem do código |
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

O projeto é uma aplicação front-end estática e não possui uma API própria nem banco de dados. Os arquivos compilados são servidos pela Vercel. A configuração em [`vercel.json`](./vercel.json) define o comando de build, o diretório `dist/public` e o fallback para `/index.html`. Assim, uma requisição direta a uma rota da aplicação recebe a entrada da SPA em vez de um 404 do servidor.

Os testes de produção verificam a resposta da página inicial, o carregamento dos arquivos estáticos e o acesso direto a um caminho submetido ao fallback. Como não existe API de aplicação, não há endpoint de backend a testar.

## Reflexão

### Qual é o impacto de ter um projeto documentado e publicado no portfólio como desenvolvedor?

Um projeto documentado e publicado permite que outras pessoas conheçam o resultado sem precisar configurar o ambiente primeiro. O código mostra como a aplicação foi feita; a documentação explica o propósito, as tecnologias e como executá-la. Juntos, esses elementos tornam o trabalho mais fácil de avaliar e demonstram cuidado com comunicação e manutenção.

### Por que o README é a primeira coisa que um recrutador lê?

Ao abrir um repositório no GitHub, o README aparece junto do código e oferece o primeiro contexto sobre o projeto. Ele ajuda o recrutador a entender rapidamente o que foi construído, quais ferramentas foram usadas e onde acessar a aplicação. Um README claro reduz o esforço para avaliar o trabalho e orienta a exploração dos arquivos.

---

<div align="center">

Feito por **Hermes de Almeida Martins Neto** · [LinkedIn](https://www.linkedin.com/in/hermes-neto) · [GitHub](https://github.com/hermesneto-dev)

</div>
