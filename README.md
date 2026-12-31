# Abono Antes do 30

Conferencia guiada e 100% local do abono salarial 2026: os quatro requisitos oficiais, estimativa do valor pelos meses trabalhados em 2024, banco pagador por PIS ou Pasep e o passo a passo so nos canais oficiais, sem pedir CPF nem senha.

**Demo:** https://manoelvictord.github.io/abono-antes-do-30/
**Repositorio:** https://github.com/ManoelVictorD/abono-antes-do-30

## A dor

Levantamento do Ministerio do Trabalho e Emprego atualizado em 21/12/2026: 239.683 pagamentos do abono salarial 2026 ainda sem saque, cerca de R$ 263,3 milhoes na Caixa e no Banco do Brasil, com saque ate 30/12/2026. Quem nao sabe se tem direito perde o prazo ou cai em site falso pedindo CPF.

## O que a ferramenta faz

Quatro requisitos conferidos um a um, estimativa do valor entre R$ 136 e R$ 1.621 pelos meses trabalhados em 2024, banco pagador conforme PIS ou Pasep, contagem de dias ate o fechamento e roteiro so pelos canais oficiais (Carteira de Trabalho Digital e gov.br), sem pedir CPF, senha ou dado bancario.

## Numeros do caso, com recorte

- **239.683**: pagamentos sem saque em 21/12/2026
- **R$ 263,3 mi**: parados na Caixa e no Banco do Brasil
- **30/12/2026**: fechamento do calendario de saque

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- Ministerio do Trabalho e Emprego, levantamento atualizado em 21/12/2026 via gov.br/SECOM: 239.683 pagamentos do abono salarial 2026 sem saque, cerca de R$ 263,3 milhoes, saque ate 30/12/2026 (conferido em 2026-12-21).
- Regras oficiais do abono salarial 2026: inscricao no PIS/Pasep ha pelo menos 5 anos, trabalho formal por pelo menos 30 dias em 2024, remuneracao media de ate R$ 2.766 por mes em 2024 e dados informados pelo empregador na RAIS ou eSocial (conferido em 2026-12-21).
- Valor do abono 2026 proporcional aos meses trabalhados em 2024, de R$ 136 a R$ 1.621, conforme divulgacao oficial de dezembro de 2026 (conferido em 2026-12-21).
- Consulta e saque pelos canais oficiais: Carteira de Trabalho Digital, gov.br, Caixa para PIS e Banco do Brasil para Pasep, conforme orientacao oficial de dezembro de 2026 (conferido em 2026-12-21).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-01-31. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Ferramenta educativa, sem vinculo com governo, Caixa ou Banco do Brasil. A estimativa nao confirma direito: quem confirma e a consulta oficial na Carteira de Trabalho Digital ou no gov.br. Nunca informe CPF ou senha em site que prometa liberar abono por taxa.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://9s73xmpe72cal0huss6d5v4a4.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
