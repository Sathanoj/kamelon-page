# 🦎 Kamelon Page

Landing page oficial do **Kamelon** — motor de governança de desenvolvimento que guia agentes de IA do escopo ao código.

A página apresenta o produto, explica os 4 estados do motor (Setup → Análise → Planejamento → Execução), ensina a instalação e mostra projetos reais construídos com ele.

## Stack

- **React 18** + **TypeScript**
- **Vite 6** (build e dev server)
- CSS puro com design tokens (sem framework de UI)

## Funcionalidades

- **Tema camaleão** — a matiz da página acompanha o scroll, reage ao hover e gira sozinha após inatividade.
- **Bilíngue PT/EN** — troca instantânea pelo header, com detecção do idioma do navegador e preferência persistida.
- **Seções** — Hero, Como funciona, Instalação (com botão copiar), Projetos e Rodapé.
- **Grid de projetos** — cards com link direto para os repositórios.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
```

Build de produção:

```bash
npm run build    # type-check + bundle em dist/
npm run preview  # serve o dist/ localmente
```

## Estrutura

```
src/
├── components/   # Header, Hero, HowItWorks, Install, Projects, ProjectCard, Footer
├── data/         # lista de projetos exibidos
├── hooks/        # useChameleon (tema dinâmico)
├── i18n/         # provider + traduções pt/en
└── styles/       # tokens, estilos globais e de componentes
docs/             # processo do motor Kamelon (BRD, TRD, PLAN, SESSION, CONTEXT)
```

## Processo

Este projeto foi construído com o [Motor Kamelon](https://github.com/Sathanoj/Kamelon). A pasta [`docs/`](docs/) guarda o processo completo — requisitos (BRD), decisões técnicas (TRD), planejamento (PLAN) e sessões de execução — para que qualquer pessoa veja *como* a IA construiu, não só o resultado.

## Deploy

O build é estático (`dist/`) e usa caminhos relativos (`base: './'`), então pode ser publicado em qualquer host estático — GitHub Pages, Vercel, Netlify ou Cloudflare Pages.

## Autor

Jonathas Menezes — [GitHub](https://github.com/Sathanoj) · [LinkedIn](https://linkedin.com/in/jonathas-menezes)

## Licença

[MIT](LICENSE) © 2026 Jonathas Menezes
