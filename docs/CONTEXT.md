# Contexto do Projeto

> Resumo vivo do projeto. Atualizado a cada mudança relevante de stack, arquitetura ou convenção.

## Stack
- React 18 + Vite + TypeScript (SPA estática)
- CSS nativo com custom properties + `color-mix()` (efeito camaleão, sem biblioteca de animação)
- i18n próprio: Context + dicionários `pt.json`/`en.json`
- Google Fonts (Space Grotesk + Inter — proposta)
- Persistência: `localStorage` (idioma)
- Deploy: GitHub Pages via GitHub Actions

## Arquitetura
- Landing page única de showcase do motor Kamelon
- `src/` organizado em `components/`, `hooks/`, `data/`, `i18n/`, `styles/`
- Tema camaleão: `--hue` global controlado por scroll, hover e timer de inatividade
- Cores dinâmicas são decorativas; texto sempre em tokens neutros (WCAG AA)

## Comandos
- Install: `npm install`
- Run (dev): `npm run dev`
- Build: `npm run build`
- Deploy: push para `main` → GitHub Actions publica em GitHub Pages

## Convenções
- TypeScript estrito; componentes React funcionais com hooks
- Texto da UI sempre via i18n (chaves `pt`/`en`), nunca hardcoded
- Português (BR) na comunicação; código/identificadores em inglês
- Animações respeitam `prefers-reduced-motion`

## Decisões de Arquitetura (ADRs)
- ADR-001: React+Vite+TS escolhido pelo usuário (embora estático simples bastasse) — ecossistema + consistência com o projeto pingpong.
- ADR-002: i18n próprio (Context + JSON) em vez de i18next — zero dependências para o escopo.
- ADR-003: hue dinâmico restrito a elementos decorativos; texto com tokens neutros fixos para garantir AA em qualquer hue.
- ADR-004: dados dos projetos em `src/data/projects.ts` — adicionar projeto = editar um item da lista.
