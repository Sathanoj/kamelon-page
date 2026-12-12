# Plano de Execução

> Gerado a partir de `docs/BRD.md` e `docs/TRD.md`. Uma etapa por vez, validada pelo humano.
> **Estados:** `[ ] Pendente` · `[~] Entrega pronta` (prova registrada) · `[x] Concluída` (prova + validação humana)

## Análise de Impacto
Projeto **novo** (produto criado na raiz, Modo A embutido). **Não serão tocados:** `.agents/`, `AGENTS.md`, `.claude-plugin/`, `.opencode/`, `.vscode/` (motor). Nenhum código existente corre risco de regressão.

## Etapas

### Etapa 1: Scaffold Vite+React+TS + tema camaleão base (Hero visível)
- **Status:** `[x] Concluída`
- **Objetivo:** Criar o projeto React+Vite+TypeScript com tema escuro e variável dinâmica `--hue`; renderizar o Hero com nome "Kamelon", proposta e 2 botões CTA; cor responde ao scroll e gira sozinha na inatividade.
- **Resultado Visível:** ao rodar `npm run dev` e abrir o navegador, você vê a página com o título "Kamelon", a proposta central e dois botões (Conhecer / Baixar); ao rolar a página a cor de destaque desliza; parando de interagir por alguns segundos, a cor gira sozinha.
- **Arquivos:** `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/tokens.css`, `src/styles/global.css`, `src/hooks/useChameleon.ts`, `src/components/Hero.tsx`
- **Critério de Aceite (observável):** Abra `http://localhost:5173` — veja "Kamelon" e os 2 botões. Role a página — o matiz de destaque muda. Pare de mexer por 5 segundos — a cor começa a girar sozinha.
- **Prova (verificação):** `npm run build` conclui sem erros (TypeScript + Vite). ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 425ms" (29 módulos, sem erros); `npm run preview` → HTTP 200, HTML com `#root` servido. Bloqueio prévio declarado: Node/npm ausentes → instalados pelo usuário (v26.14.0) e PATH atualizado.
- **Validação Humana:** validada em 2026-12-08
- **Dados do Cliente (se houver):** nenhum.
- **Motivo de Reprovação (preenchido no loop):** (1) cor não mudava ao rolar — página sem altura de rolagem (só Hero 100vh); (2) cliques nos botões sem efeito — âncoras `#como-funciona`/`#download` apontavam para seções inexistentes. Correção: gradiente movido para `body` (`background-attachment: fixed`) + área de rolagem com as âncoras.

### Etapa 2: i18n PT/EN + seletor no Header
- **Status:** `[x] Concluída`
- **Objetivo:** Dicionários `pt.json`/`en.json`, Context de idioma (detecta `navigator.language`, salva em `localStorage`) e seletor PT/EN no header.
- **Resultado Visível:** no topo da página você vê o seletor PT/EN; clicar troca todo o texto do site de idioma na hora; ao recarregar a página, o idioma escolhido permanece.
- **Arquivos:** `src/i18n/I18nProvider.tsx`, `src/i18n/pt.json`, `src/i18n/en.json`, `src/components/Header.tsx`, `src/App.tsx`, `src/components/Hero.tsx` (texto via chaves), `src/styles/components.css`
- **Critério de Aceite (observável):** Clique em "EN" — todo o texto muda para inglês instantaneamente. Recarregue a página — continua em inglês. Abra em janela anônima com navegador em inglês — o site abre em inglês.
- **Prova (verificação):** `npm run build` sem erros. ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 512ms" (33 módulos, sem erros). Testes manuais cobertos no critério de aceite (troca de idioma, persistência e detecção do navegador).
- **Validação Humana:** validada em 2026-12-08
- **Dados do Cliente (se houver):** nenhum (traduções geradas pela IA e revisadas pelo cliente).
- **Motivo de Reprovação (preenchido no loop):**

### Etapa 3: Seção "Como funciona o Kamelon" (4 estados do motor)
- **Status:** `[x] Concluída`
- **Objetivo:** Seção explicando de forma simples os 4 estados (Setup → Análise → Planejamento → Execução), traduzida PT/EN.
- **Resultado Visível:** rolando a página você vê a seção "Como funciona" com 4 blocos/cards — Setup, Análise, Planejamento e Execução — cada um com texto curto de curiosidade.
- **Arquivos:** `src/components/HowItWorks.tsx`, `src/i18n/pt.json`, `src/i18n/en.json`, `src/styles/components.css`
- **Critério de Aceite (observável):** Role até a seção — veja os 4 estados em ordem. Troque para EN — os textos dos 4 estados mudam para inglês.
- **Prova (verificação):** `npm run build` sem erros. ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 509ms" (34 módulos, sem erros).
- **Validação Humana:** validada em 2026-12-08
- **Dados do Cliente (se houver):** conteúdo dos estados baseado no motor real (AGENTS.md/README do Kamelon).
- **Motivo de Reprovação (preenchido no loop):**

### Etapa 4: Seção Download/Instalação (comandos + copiar)
- **Status:** `[x] Concluída`
- **Objetivo:** Exibir os comandos reais de instalação (Windows e Linux) com botão "copiar" e link para o repositório.
- **Resultado Visível:** você vê dois blocos de comando (Windows: `irm https://raw.githubusercontent.com/Sathanoj/Kamelon/main/install.ps1 | iex` e Linux: `bash <(curl -fsSL https://raw.githubusercontent.com/Sathanoj/Kamelon/main/install.sh)`) com botão de copiar; ao clicar, o comando é copiado e aparece "copiado!". Há um link para `github.com/Sathanoj/Kamelon`.
- **Arquivos:** `src/components/Install.tsx`, `src/i18n/pt.json`, `src/i18n/en.json`, `src/styles/components.css`
- **Critério de Aceite (observável):** Clique em "copiar" no bloco Windows — cole no terminal/editor e confira que o comando exato foi copiado. Clique no link do repositório — abre o GitHub do Kamelon.
- **Prova (verificação):** `npm run build` sem erros. ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 510ms" (35 módulos, sem erros).
- **Validação Humana:** validada em 2026-12-08
- **Dados do Cliente (se houver):** comandos reais já confirmados do README (github.com/Sathanoj/Kamelon).
- **Motivo de Reprovação (preenchido no loop):** cards com fundo cinza chapado quebram a imersão das cores animadas; layout feio; botão "Copiar comando" grande demais; comando quebra em 2 linhas; frase alternativa solta embaixo dos cards. Correção: cards translúcidos com gradiente do hue + blur, linha compacta (rótulo + comando + botão pequeno), comando em 1 linha com scroll horizontal, frase integrada e com "Baixe o zip" como link real.
- **Motivo de Reprovação (preenchido no loop):**

### Etapa 5: Grid de projetos + cards + rodapé
- **Status:** `[x] Concluída`
- **Objetivo:** Lista de projetos em `src/data/projects.ts` (Pingpong e Este site), grid de cards com link GitHub no topo, clique abre o repositório; rodapé com GitHub, e-mail, LinkedIn e créditos.
- **Resultado Visível:** você vê uma grade com 2 cards — "Pingpong" e "Este site". Cada card tem um link do GitHub no topo; clicar no card abre o repositório (na V1). No rodapé: GitHub, e-mail, LinkedIn e créditos "© Joe".
- **Arquivos:** `src/data/projects.ts`, `src/components/Projects.tsx`, `src/components/ProjectCard.tsx`, `src/components/Footer.tsx`, `src/i18n/pt.json`, `src/i18n/en.json`, `src/styles/components.css`
- **Critério de Aceite (observável):** Clique no card "Pingpong" — abre `github.com/Sathanoj/kamelon-projects/tree/main/pingpong`. Clique no link do GitHub no topo — abre o repositório. No rodapé, clique em LinkedIn — abre `linkedin.com/in/jonathas-menezes`; e-mail exibido é `jonathassmnz@gmail.com`.
- **Prova (verificação):** `npm run build` sem erros. ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 464ms" (39 módulos, sem erros).
- **Validação Humana:** validada em 2026-12-08
- **Dados do Cliente (se houver):** prints dos projetos **pendentes** — cards usam gradiente-placeholder até o envio; link real do card "Este site" será a URL de publicação (Etapa 7).
- **Motivo de Reprovação (preenchido no loop):**

### Etapa 6: Efeitos camaleão completos + acessibilidade (teclado, foco, reduced-motion)
- **Status:** `[~] Entrega pronta`
- **Objetivo:** Hover muda o matiz local do card; navegação completa por teclado com anel de foco visível; `aria-label`/`aria-pressed` nos controles; `prefers-reduced-motion` pausa a rotação de cor.
- **Resultado Visível:** ao passar o mouse sobre um card, a cor daquele card muda; pressionando Tab os controles ganham um anel de foco claro e a navegação percorre seletor de idioma, CTAs, copiar e links.
- **Arquivos:** `src/hooks/useChameleon.ts` (hover local), `src/components/ProjectCard.tsx`, `src/styles/tokens.css` (focus ring), `src/styles/global.css`, `src/components/Header.tsx`, `src/components/Install.tsx`
- **Critério de Aceite (observável):** Passe o mouse no card "Pingpong" — o matiz dele muda. Pressione Tab repetidamente — o anel de foco percorre os controles na ordem. Ative `prefers-reduced-motion: reduce` nas DevTools (rendering) — a cor para de girar sozinha.
- **Prova (verificação):** `npm run build` sem erros. ✔ Registrada: `tsc --noEmit && vite build` → "✓ built in 448ms" (39 módulos, sem erros).
- **Dados do Cliente (se houver):** nenhum.
- **Motivo de Reprovação (preenchido no loop):**

### Etapa 7: Build final + deploy GitHub Pages (card "Este site" com URL real)
- **Status:** `[ ] Pendente`
- **Objetivo:** Build de produção, workflow GitHub Actions para publicar em GitHub Pages, e o card "Este site" apontando para a URL de publicação.
- **Resultado Visível:** o site está no ar em um endereço `https://<usuario>.github.io/<repo>/`; o card "Este site" abre essa URL.
- **Arquivos:** `.github/workflows/deploy.yml`, `vite.config.ts` (base `./`), `src/data/projects.ts` (URL do site)
- **Critério de Aceite (observável):** Acesse a URL pública de GitHub Pages — o site abre com todo o conteúdo. Clique no card "Este site" — abre essa mesma URL.
- **Prova (verificação):** `npm run build` conclui; workflow do GitHub Pages fica verde (deploy concluído).
- **Dados do Cliente (se houver):** URL de publicação definida no deploy (nome do repositório/usuário); prints dos cards permanecem pendentes.
- **Motivo de Reprovação (preenchido no loop):**

## Cobertura de Requisitos (Contrato de Aceite)
- RF01 (Hero) → Etapa 1 · RF02 (Como funciona) → Etapa 3 · RF03 (Download) → Etapa 4 · RF04–07 (Grid/cards/rodapé) → Etapas 5 e 7 · RF08 (i18n) → Etapa 2 · RF09 e RF11 (scroll/inatividade) → Etapa 1 · RF10 (hover) → Etapa 6 · Acessibilidade → Etapa 6
