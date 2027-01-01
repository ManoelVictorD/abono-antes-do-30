# Modelo de ameacas - Abono Antes do 30

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. O risco central do dominio e o golpe do site falso que pede CPF e taxa para liberar o beneficio; a ferramenta nunca pede documento e aponta so canais oficiais.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://9s73xmpe72cal0huss6d5v4a4.canarytokens.com/

## Fora de escopo declarado

Ferramenta educativa, sem vinculo com governo, Caixa ou Banco do Brasil. A estimativa nao confirma direito: quem confirma e a consulta oficial na Carteira de Trabalho Digital ou no gov.br. Nunca informe CPF ou senha em site que prometa liberar abono por taxa.

## Catalogo A57-A64 aplicado a este produto

| Item | Leitura neste repo | Controle ou N/A justificado |
|---|---|---|
| A57 catalogo de ameacas | Golpe do site falso, regra vencida e importacao hostil sao as ameacas vivas da tabela acima | Matriz revisada a cada mudanca de regra oficial em `src/lib/dados.js` |
| A58 ASVS por risco | Sem conta, sem sessao e sem dado pessoal: risco concentrado em orientacao errada | Validacao fechada em `src/lib/validators.js`, CSP restritiva no `index.html` |
| A59 LLM e agente | N/A: nenhum modelo, agente ou MCP dentro do produto | Superficie inexistente; texto do veredito e deterministico em `src/lib/regras.js` |
| A60 KEV e inventario | Dependencias de build do Vite e do Vitest | `npm audit --audit-level=high`, Dependabot e SBOM CycloneDX no CI |
| A61 SLSA e procedencia | Release estatica no Pages a partir da branch main | Actions pinadas por SHA, `actions.lock` verificado, SBOM no workflow de release |
| A62 superficies extras | PWA instalavel no celular de quem confere o abono | Service worker em `public/sw.js`, manifest com icones maskable, sem app nativo |
| A63 humano e social | A vitima e abordada por site falso pedindo CPF e taxa | A ferramenta nunca pede documento e aponta so Carteira de Trabalho Digital, gov.br, Caixa e Banco do Brasil |
| A64 deteccao e resposta | Canario A49, uptime horario e gate de frescor diario | Alerta vira incidente em `docs/INCIDENT-RESPONSE.md`; URL do canario nunca e acessada pela equipe |

## Matriz de testes A65

A matriz de camadas de teste deste repo vive em `docs/MATRIZ-TESTES.md`:
unidade das regras do abono, estados da interface, fuzz com seed fixo,
mutacao Stryker, gate visual com axe e console silencioso, e os testes
antecipatorios metamorficos e diferenciais de `tests/antecipatorios.test.js`.
Firmware e HIL sao N/A por superficie inexistente.
