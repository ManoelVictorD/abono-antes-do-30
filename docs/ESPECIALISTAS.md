# Especialistas - Abono Antes do 30

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| GoogleChrome/workbox (arsenal, PWA) | service worker com cache do shell e offline apos a primeira visita | public/sw.js e registro em src/main.js |
| microsoft/playwright (arsenal, testes) | gate visual em navegador real, console zero e axe | scripts/gate-visual.mjs e CI verde 20/20 |
| heroui-inc/heroui-native (A108, 31/12) | componentes com alvo de toque amplo e foco visivel | src/styles.css, opcoes de 52px e foco por outline |
