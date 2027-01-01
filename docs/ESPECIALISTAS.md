# Especialistas: Abono Antes do 30

Vereditos por disciplina conferidos em 2026-12-31, na cadeia referência,
decisão e evidência, amarrados ao HEAD publicado. N/A só onde a
superfície não existe neste produto, com o motivo na própria linha.

| Disciplina | Veredito | Evidência |
|---|---|---|
| ESP-01 Produto e requisitos | PASSA | Dor de 239.683 pagamentos sem saque e cerca de R$ 263,3 milhões parados até 30/12/2026 em `docs/PRODUTO.md`, com fonte do Ministério do Trabalho e Emprego de 21/12/2026 |
| ESP-02 Arquitetura de software | PASSA | Núcleo puro em `src/lib/regras.js`, dados datados em `src/lib/dados.js`, interface em `src/ui.js` e decisão registrada em `docs/architecture.md` |
| ESP-03 UX, UI e design system | PASSA | Calendário de dezembro em papel pautado, tokens e estados completos em `docs/DESIGN.md`, alvos de toque de pelo menos 44 px |
| ESP-04 Front-end | PASSA | Vite com renderização por textContent, CSP restritiva, console silencioso e typecheck no CI |
| ESP-05 Back-end e API | N/A | Sem servidor, API ou banco: a conferência roda inteira no aparelho, superfície inexistente |
| ESP-06 Dados e BI | PASSA | Quatro requisitos e faixa de R$ 136 a R$ 1.621 com fonte e data por regra, frescor válido até 2027-01-31 com gate que falha ao vencer |
| ESP-07 Mobile e PWA | PASSA | Manifest em `public/manifest.webmanifest`, service worker em `public/sw.js` e responsivo de 320 a 1920 px conferido no gate visual |
| ESP-08 Desktop | N/A | Sem aplicativo desktop empacotado: superfície inexistente |
| ESP-09 IoT e embarcados | N/A | Sem firmware, sensor ou hardware próprio: superfície inexistente |
| ESP-10 Cloud, DevOps e SRE | PASSA | GitHub Pages com CI completo, uptime horário, frescor diário às 09:23 UTC e SLO em `docs/SLO.md` |
| ESP-11 Segurança ofensiva | PASSA | Fuzz da importação com seed fixo, marcação hostil nos testes de UI e canário A49 plantado sem acesso à URL |
| ESP-12 Segurança defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, Trivy, ZAP baseline, SBOM e actions pinadas por SHA nos workflows |
| ESP-13 Privacidade, LGPD e governança de IA Aplicada | PASSA | Nenhum CPF, senha ou dado bancário pedido; salvo só no aparelho e exportação explícita, em `PRIVACY.md` |
| ESP-14 QA e testes em todas as camadas | PASSA | Matriz em `docs/MATRIZ-TESTES.md`, cobertura com thresholds de 99% de linhas e mutação Stryker com break 92 |
| ESP-15 Performance | PASSA | Budget executável em `scripts/performance-budget.mjs` e `lighthouserc.json` no gate visual |
| ESP-16 Acessibilidade | PASSA | Axe no gate visual, foco visível, skip link e bloco de cores forçadas em `elevacao-a11y.css` |
| ESP-17 Código limpo e higiene | PASSA | Lint em `scripts/lint-real.mjs`, format-check, knip e pre-commit versionados |
| ESP-18 Documentação e DX | PASSA | README com dor, fontes e como rodar, produto, design, matriz, runbook e ADR 0001 em `docs/` |
| ESP-19 Release e supply chain | PASSA | Lockfile, Dependabot, SBOM CycloneDX, `actions.lock` verificado e workflow de release |
| ESP-20 Observabilidade e incidente | PASSA | Uptime horário com issue de alerta, `docs/INCIDENT-RESPONSE.md`, runbook de operação e security.txt publicado |
| ESP-21 Dados, ML e IA Aplicada | PASSA | Dicionário em `docs/DICIONARIO-DE-DADOS.md` com origem e validade de cada regra; sem modelo de ML, cartão de modelo é N/A por superfície inexistente |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| GoogleChrome/workbox (arsenal, PWA) | service worker com cache do shell e offline apos a primeira visita | public/sw.js e registro em src/main.js |
| microsoft/playwright (arsenal, testes) | gate visual em navegador real, console zero e axe | scripts/gate-visual.mjs e CI verde 20/20 |
| heroui-inc/heroui-native (A108, 31/12) | componentes com alvo de toque amplo e foco visivel | src/styles.css, opcoes de 52px e foco por outline |
