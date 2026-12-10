# 🦎 Kamelon Page

Landing page oficial do **Kamelon** — motor de governança de desenvolvimento que guia agentes de IA do escopo ao código.

A página apresenta o produto, explica os 4 estados do motor (Setup → Análise → Planejamento → Execução), ensina a instalação e mostra projetos reais construídos com ele.

![Print da landing page: hero com o tema camaleão](https://raw.githubusercontent.com/Sathanoj/Kamelon-Projects/main/kamelon-page/screenshot.webp)

*Print do build publicado. Case study na [vitrine do Kamelon Projects](https://github.com/Sathanoj/Kamelon-Projects/tree/main/kamelon-page).*

## Stack

- **React 18** + **TypeScript**
- **Vite 6** (build e dev server)
- CSS puro com design tokens (sem framework de UI)

## Funcionalidades

- **Tema camaleão** — a matiz da página acompanha o scroll, reage ao hover e gira sozinha após inatividade.
- **Bilíngue PT/EN** — troca instantânea pelo header, com detecção do idioma do navegador e preferência persistida.
- **Seções** — Hero, Como funciona, Instalação (com botão copiar), Projetos e Rodapé.
- **Grid de projetos** — cards com screenshot, link direto para os repositórios e para a versão publicada.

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

## Grade de projetos

Os cards não são escritos à mão: saem dos `meta.json` da galeria
[Kamelon-Projects](https://github.com/Sathanoj/Kamelon-Projects), que é a fonte da
verdade de cada projeto (nome, tagline PT/EN, repositório, site e screenshot).

```bash
npm run projects:sync    # lê a galeria em ../kamelon-projects e regrava o snapshot
```

O script copia os screenshots para `public/projects/` e escreve
`src/data/projects.generated.json`. **O snapshot é versionado**, então o build e o
deploy não dependem de rede nem do outro repositório — rode o comando e commite
depois de adicionar ou atualizar um projeto na galeria.

Sem a galeria ao lado, ele clona `github.com/Sathanoj/Kamelon-Projects` em
`.cache/`. Para apontar outro caminho: `GALLERY_DIR=/caminho npm run projects:sync`.

## Estrutura

```
src/
├── components/   # Header, Hero, HowItWorks, Install, Projects, ProjectCard, Footer
├── data/         # projects.generated.json (snapshot da galeria) + tipos
├── hooks/        # useChameleon (tema dinâmico)
├── i18n/         # provider + traduções pt/en
└── styles/       # tokens, estilos globais e de componentes
scripts/          # sync-projects.mjs (galeria → cards)
public/projects/  # screenshots copiados da galeria
docs/             # processo do motor Kamelon (BRD, TRD, PLAN, SESSION, CONTEXT)
```

## Processo

Este projeto foi construído com o [Motor Kamelon](https://github.com/Sathanoj/Kamelon). A pasta [`docs/`](docs/) guarda o processo completo — requisitos (BRD), decisões técnicas (TRD), planejamento (PLAN) e sessões de execução — para que qualquer pessoa veja *como* a IA construiu, não só o resultado.

O motor (`v0.0.4`) fica em `Kamelon/` e não é versionado — o repositório tem só o produto:

```bash
npx kamelon init        # reinstala o motor em Kamelon/
npx kamelon status      # fase da sessão e progresso do PLAN.md
npx kamelon upgrade     # atualiza o motor
```

Os comandos detectam o motor em `Kamelon/` sozinhos.

## Deploy

O build é estático (`dist/`) e usa caminhos relativos (`base: './'`), então pode ser publicado em qualquer host estático — GitHub Pages, Vercel, Netlify ou Cloudflare Pages.

## Autor

Jonathas Menezes — [GitHub](https://github.com/Sathanoj) · [LinkedIn](https://linkedin.com/in/jonathas-menezes)

## Licença

[MIT](LICENSE) © 2026 Jonathas Menezes
