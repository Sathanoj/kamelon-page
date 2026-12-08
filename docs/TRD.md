# TRD — Documento de Requisitos Técnicos

## Stack Escolhida
- **React 18 + Vite + TypeScript** (SPA estática, build `vite build` → `dist/`).
- **Sem backend / sem banco de dados** — única persistência: `localStorage` (idioma escolhido).
- **Google Fonts** — fonte display + texto (definida em execução; proposta: Space Grotesk + Inter).
- **CSS nativo + JS puro para efeitos** (custom properties, `color-mix()`, scroll-driven animations, timer de inatividade). Sem biblioteca de animação.
- **i18n próprio** — Context + dicionários `pt.json`/`en.json`, sem dependência externa.
- **Deploy:** GitHub Pages (build estático).

## Árvore de Diretórios
```text
/
├── index.html
├── package.json
├── vite.config.ts
├── .github/workflows/deploy.yml   # build + deploy GitHub Pages
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── i18n/
    │   ├── I18nProvider.tsx       # context, idioma inicial (navigator.language) + localStorage
    │   ├── pt.json
    │   └── en.json
    ├── hooks/
    │   └── useChameleon.ts        # hue por scroll + hover + timer de inatividade
    ├── data/
    │   └── projects.ts            # lista de projetos (1 item por card)
    ├── components/
    │   ├── Header.tsx             # nav + seletor PT/EN
    │   ├── Hero.tsx               # título, proposta, 2 CTAs
    │   ├── HowItWorks.tsx         # 4 estados do motor
    │   ├── Install.tsx            # comandos Windows/Linux + botão copiar
    │   ├── Projects.tsx           # grid de cards
    │   ├── ProjectCard.tsx        # link GitHub no topo + gradiente/print
    │   └── Footer.tsx             # contato + créditos
    └── styles/
        ├── tokens.css             # tokens de cor (WCAG)
        ├── global.css
        └── components.css
```

## Modelagem de Dados / Entidades
`projects.ts` — lista de cards (sem banco):
```ts
type Project = {
  id: string;
  name: string;
  descriptionKey: string; // chave i18n da descrição
  repo: string;           // link do topo do card
  url: string;            // destino do clique (na V1 = repo)
  image?: string;         // print (pendente — placeholder enquanto vazio)
};
```
Persistência: `localStorage` → chave `kamelon:lang` (`'pt' | 'en'`). Sem cookies.

## Fluxos Técnicos
1. **Boot:** `App` monta `I18nProvider` (lê `navigator.language` → `localStorage` → default `pt`). `useChameleon` inicializa `--hue`.
2. **Idioma:** seletor troca o valor no Context → todos os componentes re-renderizam com as strings do dicionário → valor salvo no `localStorage`.
3. **Camaleão (useChameleon):**
   - `scroll` → atualiza `--hue` (proporcional à posição de rolagem).
   - `hover` em card → desloca `--hue` local daquele card (via custom property do elemento).
   - timer de inatividade → rotaciona `--hue` automaticamente; reseta a cada interação.
   - `prefers-reduced-motion: reduce` → pausa a rotação automática.
4. **Copiar comando:** botão `navigator.clipboard.writeText`; fallback `execCommand('copy')`; feedback visual "copiado!".
5. **Deploy (GitHub Pages):** Actions: `npm ci` → `vite build` → `actions/deploy-pages`; base `./` no Vite (subpath de usuário). O card "Este site" recebe a URL de publicação.

## Tratamento de Erros
- **Clipboard:** se `navigator.clipboard` indisponível (http, permissão), usa fallback; se ambos falharem, exibe aviso e o comando fica selecionável manualmente.
- **Fontes externas:** fallback `font-family` do sistema enquanto Google Fonts carrega.
- **Imagens dos cards:** até os prints chegarem, o card renderiza um gradiente derivado de `--hue` (nunca quebra o layout); ao receber o arquivo, substitui pela imagem.
- **Perf:** sem bibliotecas pesadas; animações por `transform`/`opacity` e custom properties (compositor-friendly).

## Tokens de Cor com Contraste (WCAG AA)
Paleta escura base + cor de destaque dinâmica. **A cor dinâmica (`--accent`) é decorativa** (glows, gradientes, bordas, ícones) — **nunca** é o único meio de contraste para texto; todo texto usa os tokens neutros fixos, garantindo AA em qualquer hue.

| Token | Valor | Uso | Contraste |
|-------|-------|-----|-----------|
| `--bg` | `#0b0b0f` | fundo da página | base |
| `--surface` | `#131318` | fundo de cards/seções | base |
| `--surface-2` | `#1b1b22` | hover/elevação | base |
| `--text` | `#f5f5f7` | texto principal | 17:1 sobre `--bg` · 15:1 sobre `--surface` (AAA) |
| `--text-muted` | `#9ca3af` | texto secundário | 8:1 sobre `--bg` · 7:1 sobre `--surface` (AAA) |
| `--accent` | `hsl(var(--hue) 85% 60%)` | decorativo: glows, gradientes, bordas, ícones | não usado como único contraste de texto |
| `--accent-underline` | `hsl(var(--hue) 85% 60%)` | sublinhado de links | link usa `--text` + sublinhado accent |
| `--focus-ring` | `#f5f5f7` | anel de foco | 17:1 sobre `--bg` |

Botões primários: texto `--text` sobre `--surface` com borda/glow `--accent` (white-on-dark, AA). Estado focado: anel `--focus-ring` de 2px visível.

## Matriz de Navegação de Teclado
| Tecla | Ação |
|-------|------|
| `Tab` / `Shift+Tab` | Avança/retorna entre controles focáveis (seletor de idioma, CTAs, botões de copiar, links de cards) |
| `Enter` | Ativa o elemento focado (abre link, aciona botão) |
| `Space` | Ativa/alterna o seletor de idioma quando focado |
| `Esc` | Remove o foco do controle ativo (sem modais na V1) |

Ordem de tabulação segue a ordem visual (header → hero → como funciona → download → projetos → rodapé). Todos os controles têm `aria-label`/`aria-pressed` e texto traduzido.
