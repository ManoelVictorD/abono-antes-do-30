# Runbook do Abono Antes do 30: a véspera do fechamento

Este documento é para quem mantém a conferência do abono salarial 2026
no ar. O relógio do produto é o calendário de saque: fechou em
30/12/2026, e as regras conferidas valem até 31/01/2027. Depois disso,
página no ar sem reconferência vira orientação vencida, e orientação
vencida aqui manda pessoa para banco errado ou para site falso.

## Primeiro sintoma: alguém diz que o veredito está errado

Diagnóstico antes de qualquer republicação. Reproduza com o exemplo
embutido, abrindo a demo com `?exemplo=1`, e confira os quatro
requisitos um a um contra `src/lib/dados.js`: inscrição no PIS/Pasep há
5 anos, 30 dias formais em 2024, média de até R$ 2.766 e dados na RAIS
ou eSocial. Se o erro é de valor, rode `npm test` e olhe
`tests/regras.test.js` e `tests/antecipatorios.test.js`: a estimativa
tem de ficar entre R$ 136 e R$ 1.621 e nunca cair quando os meses
sobem. Se o relato envolve site pedindo CPF ou taxa, isso é incidente
de golpe, não bug: a resposta é reforçar o aviso e apontar só Carteira
de Trabalho Digital, gov.br, Caixa para PIS e Banco do Brasil para
Pasep, seguindo `docs/INCIDENT-RESPONSE.md`.

## Subida de uma correção

A subida é publicação no GitHub Pages a partir da branch main, sem
servidor próprio. Antes de empurrar: `npm ci --ignore-scripts`,
`npm run lint`, `npm run typecheck`, `npm run test:coverage` e
`npm run build`. O workflow `.github/workflows/pages.yml` publica; o
CI precisa estar verde no HEAD novo, incluindo o gate visual com axe e
console silencioso. Mudança em regra oficial entra só com fonte e data
novas em `src/lib/dados.js` e validade refeita, nunca trocando número
solto no texto da tela.

## Saúde do que está no ar

Três sinais, nesta ordem. O uptime horário de
`.github/workflows/uptime.yml` abre issue se a demo sair do ar. O gate
de frescor diário, cron `23 9 * * *` em
`.github/workflows/frescor-dados.yml`, roda `npm run check:frescor` e
reprova quando a validade de 31/01/2027 vencer: vencido, reconfira as
fontes do Ministério do Trabalho e Emprego antes de qualquer outra
publicação. E o canário A49 plantado no README e no `THREAT-MODEL.md`
nunca é acessado pela equipe; alerta dele é incidente de cópia do
repositório. Conferência manual rápida: abrir
https://manoelvictord.github.io/abono-antes-do-30/ e confirmar título,
veredito do exemplo e ausência de pedido de documento.

## Rollback quando a correção piora

Rollback aqui é republicar a versão anterior do Pages: reverta o
commit defeituoso na main e deixe o `pages.yml` subir de novo, sem
migração nenhuma, porque não há banco nem dado de servidor. Conferências
salvas no navegador da pessoa continuam no aparelho dela e não são
tocadas pela reversão. Se o defeito for regra oficial errada já lida
por alguém, a reversão vem acompanhada de correção visível na página e
registro no `CHANGELOG.md`, porque silêncio não desfaz orientação
errada. Procedimento curto em `docs/ROLLBACK.md`.

## Escalação e quem chamar

Bug comum entra por issue com o template de bug, sem dado pessoal.
Falha de segurança, incluindo orientação que tranquilize vítima de
golpe, vai pelo Private Vulnerability Reporting da aba Security ou pelo
contato de `SECURITY.md`, com primeira resposta em até 7 dias corridos;
nunca issue pública com detalhe explorável. O mantenedor é o dono do
repositório e decide sozinho sobre regra, texto e republicação; sem
resposta dele, o estado seguro é manter a última versão conferida e o
aviso de canais oficiais, nunca improvisar número novo.
