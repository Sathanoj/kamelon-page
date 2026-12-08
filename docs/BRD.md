# BRD — Documento de Requisitos de Negócio

## Visão Geral
Landing page showcase do **motor Kamelon** — um sistema de governança de desenvolvimento (motor de engenharia) que simplifica algo complexo. A página apresenta o produto, ensina de forma simples como o motor funciona, oferece download/instalação e mostra projetos reais feitos pelo motor. Público misto (desenvolvedores, empresas e curiosos). A página inicial funciona como um **funil**: desperta curiosidade e convida a conhecer os projetos.

## Escopo MVP
- Hero com nome "Kamelon", proposta e dois CTAs (conhecer / baixar).
- Seção "Como funciona" explicando os 4 estados do motor (Setup → Análise → Planejamento → Execução).
- Seção de download/instalação com comandos (Windows e Linux) + botão copiar + link do repositório.
- Grid de projetos com cards (link GitHub no topo; clique no card abre o repo na V1).
- Contato/rodapé com GitHub do autor, e-mail, LinkedIn e créditos.
- Idioma PT + EN com seletor no header (toggle), idioma salvo no navegador.
- Tema "camaleão": cores que se movem conforme scroll, hover e inatividade.

## Fora de Escopo (Não-Objetivos)
- Páginas individuais de projeto (caso de estudo completo) — planejadas para versões futuras.
- Documentação profunda do motor (docs) — futura.
- Idiomas além de PT/EN.
- Backend, login, formulários com envio, pagamentos.
- Animações 3D/WebGL imersivas (referências usadas apenas como inspiração de conceito).

## Requisitos Funcionais
| ID | Requisito | Critério Observável (como você verá) | Prioridade |
|----|-----------|--------------------------------------|------------|
| RF01 | Hero com identidade do produto | Ao abrir a página você vê o nome "Kamelon", a proposta central e dois botões: um que rola até "Como funciona" e outro que rola até a seção de download | Alta |
| RF02 | Seção "Como funciona o Kamelon" | Você vê uma explicação simples dos 4 estados do motor (Setup → Análise → Planejamento → Execução) com texto curto de curiosidade | Alta |
| RF03 | Seção de download/instalação | Você vê os comandos de instalação do Windows e do Linux com botão de copiar ao lado de cada um, além de um link para o repositório (github.com/Sathanoj/Kamelon) | Alta |
| RF04 | Grid de projetos | Você vê uma grade com os cards de projeto; o topo de cada card tem o link do GitHub; clicar no card abre o repositório na V1 | Alta |
| RF05 | Card "Pingpong" | Você vê o card do projeto Pingpong apontando para o repositório oficial (github.com/Sathanoj/Kamelon-Projects) | Alta |
| RF06 | Card "Este site" | Você vê o card da própria landing page; o link de destino é a URL de publicação (GitHub Pages ou Vercel), fornecida na publicação | Alta |
| RF07 | Rodapé com contato | Você vê no rodapé o GitHub do autor (github.com/Sathanoj), e-mail (jonathassmnz@gmail.com), LinkedIn (linkedin.com/in/jonathas-menezes) e créditos/copyright | Média |
| RF08 | Seletor de idioma PT/EN | Você vê no header um seletor PT/EN; ao trocar, todo o conteúdo muda de idioma na hora e a escolha fica salva; o idioma inicial é detectado pelo navegador | Alta |
| RF09 | Tema camaleão — cor ligada ao scroll | Você vê a cor global da página deslizar conforme a posição de rolagem | Alta |
| RF10 | Tema camaleão — hover muda matiz | Você vê o matiz de um card/elemento mudar ao passar o mouse sobre ele | Alta |
| RF11 | Tema camaleão — inatividade | Você vê a cor girar sozinha após um período sem interação do usuário | Média |

## Regras de Negócio
| ID | Regra |
|----|-------|
| RN01 | O conteúdo é único e traduzido (PT/EN) — não existem duas páginas separadas; a troca de idioma é instantânea e persistida no navegador |
| RN02 | Os cards de projeto apontam para os repositórios oficiais do Kamelon (Kamelon e Kamelon-Projects) |
| RN03 | Prints/imagens dos cards de projeto são fornecidos pelo cliente (dado pendente — etapa fica em "aguardando dado do cliente" até o envio) |
| RN04 | O link do card "Este site" é a URL de publicação definida no deploy (GitHub Pages ou Vercel) |
| RN05 | A seção "Como funciona" usa os 4 estados oficiais do motor: Setup, Análise, Planejamento, Execução |

## Fluxos Principais
1. **Descoberta:** o visitante abre a página, vê o hero com a proposta e escolhe entre "Conhecer como funciona" (rola até a explicação) ou "Baixar" (rola até a instalação).
2. **Instalação:** o visitante copia o comando do seu sistema (Windows ou Linux) e o usa no terminal, ou acessa o repositório pelo link.
3. **Exploração:** o visitante rola o grid de projetos e clica em um card — na V1 abre o repositório no GitHub; futuramente abrirá a página própria do projeto.
4. **Idioma:** o visitante alterna PT/EN pelo seletor; a escolha persiste entre visitas.
5. **Passivo:** com o usuário parado, a cor da página gira sozinha (efeito camaleão).
