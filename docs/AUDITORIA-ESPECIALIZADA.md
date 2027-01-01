# Auditoria especializada: Abono Antes do 30

Vereditos conferidos em 2026-12-31 sobre o conteúdo publicado, cada um
com a evidência da própria disciplina. O produto confere os quatro
requisitos do abono salarial 2026, estima de R$ 136 a R$ 1.621 pelos
meses de 2024 e aponta Caixa para PIS e Banco do Brasil para Pasep,
sem pedir CPF, senha ou dado bancário.

| Auditor | Veredito | Evidência conferida |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | Identidade de calendário de dezembro em papel pautado com o dia 30 circulado, paleta `#f7f3e8`, `#146c43` e `#e0a100` e tokens em `docs/DESIGN.md`; diferenciação do objeto do domínio registrada contra o molde genérico de formulário |
| AUD-02 Layout visual | PASSA | Screenshot desktop, tablet e celular em `tests/visual/resultado-desktop.png`, `resultado-tablet.png` e `resultado-mobile.png` olhados com rubrica de overflow, sobreposição e corte; regressão visual em 3 viewports roda em `scripts/visual-regression.mjs` dentro do gate visual |
| AUD-03 UX e navegação | PASSA | Percurso exercitado do formulário de 4 requisitos ao veredito, com foco visível, opções de toque amplo e estados vazio, erro, carregando, sucesso e salvo em `tests/ui.test.js`; navegação por teclado conferida em `scripts/teclado-check.mjs` |
| AUD-04 Acessibilidade e performance | PASSA | Axe em `scripts/axe-check.mjs` e budget em `scripts/performance-budget.mjs` executados no gate visual do CI, contraste conferido sobre o papel pautado e `lighthouserc.json` versionado |
| AUD-05 Front-end e código | PASSA | Console silencioso em `scripts/console-check.mjs`, renderização só com textContent e zero innerHTML com dado externo em `src/ui.js`, lint em `scripts/lint-real.mjs` e typecheck `tsc --noEmit` no CI |
| AUD-06 Dados e segurança do núcleo | PASSA | Validação fechada dos 4 requisitos e dos meses de 1 a 12 em `src/lib/validators.js`, importação com tetos, fuzz com seed fixo em `scripts/fuzz.mjs` e frescor válido até 2027-01-31 com gate diário |
| AUD-07 Integração do fluxo | PASSA | Fluxo ponta a ponta formulário, veredito, resumo copiável, exportação e importação em JSON e impressão coberto em `tests/ui.test.js` e `tests/regras.test.js`, com 26 casos nos 5 arquivos de teste |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência, decisão e evidência em `docs/ESPECIALISTAS.md`: Workbox sustenta o service worker de `public/sw.js`, Playwright sustenta o gate visual e a referência de componentes sustenta alvo de toque e foco em `src/styles.css` |
| AUD-09 Cético independente | PASSA | Segunda verificação tentando refutar cada veredito: estimativa monotônica de 1 a 12 meses conferida até o teto de R$ 1.621, troca PIS e Pasep mudando só o banco, e requisito virando não derrubando o veredito, tudo travado em `tests/antecipatorios.test.js` |
