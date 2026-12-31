
// regras.js - nucleo do Abono Antes do 30.
import { REGRAS } from './dados.js';
export function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
export function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
export function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
export function estimarValor(meses) {
  const m = Math.min(12, Math.max(1, Math.round(meses)));
  return Math.max(136, Math.round((1621 * m) / 12));
}
const REQUISITOS = [
  ['inscricao', 'Inscricao no PIS/Pasep ha 5 anos ou mais', 'requisitos'],
  ['dias2024', 'Pelo menos 30 dias de trabalho formal em 2024', 'requisitos'],
  ['remuneracao', 'Remuneracao media de ate R$ 2.766 por mes em 2024', 'requisitos'],
  ['dadosEmpregador', 'Dados informados pelo empregador na RAIS ou eSocial', 'requisitos'],
];
export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Preencha o formulario.'];
  for (const [campo] of REQUISITOS) {
    if (!['sim', 'nao', 'nao-sei'].includes(e[campo])) erros.push('Responda todos os quatro requisitos.');
  }
  const meses = Number(e.meses);
  if (!Number.isFinite(meses) || meses < 1 || meses > 12) erros.push('Informe os meses trabalhados em 2024, de 1 a 12.');
  if (!['pis', 'pasep', 'nao-sei'].includes(e.programa)) erros.push('Informe se o cadastro e PIS ou Pasep.');
  if (!['sim', 'nao', 'nao-sei'].includes(e.jaSacou)) erros.push('Informe se ja sacou o abono de 2026.');
  return [...new Set(erros)];
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const hoje = dataValida(hojeISO) ? hojeISO : '2026-12-27';
  const sinais = [];
  let impeditivos = 0; let atencoes = 0;
  for (const [campo, titulo, regra] of REQUISITOS) {
    const v = entrada[campo];
    if (v === 'nao') impeditivos += 1;
    if (v === 'nao-sei') atencoes += 1;
    sinais.push({
      nivel: v === 'sim' ? 'ok' : v === 'nao' ? 'impeditivo' : 'atencao',
      titulo,
      detalhe: v === 'sim' ? 'Requisito atendido na sua resposta.'
        : v === 'nao' ? 'Requisito nao atendido: sem ele nao ha abono neste calendario.'
        : 'Requisito nao confirmado: a consulta oficial mostra o que consta.',
      fonte: REGRAS[regra].fonte, dataFonte: REGRAS[regra].dataFonte,
    });
  }
  const meses = Math.round(Number(entrada.meses));
  const valor = estimarValor(meses);
  const banco = entrada.programa === 'pis' ? 'Caixa' : entrada.programa === 'pasep' ? 'Banco do Brasil' : 'Caixa (PIS) ou Banco do Brasil (Pasep)';
  const diasRestantes = diasEntre(hoje, '2026-12-30');
  sinais.push({
    nivel: diasRestantes >= 0 ? 'atencao' : 'grave',
    titulo: diasRestantes >= 0 ? `Calendario fecha em ${diasRestantes} dia(s)` : 'Calendario de saque encerrado',
    detalhe: diasRestantes >= 0
      ? 'O saque do abono 2026 vai ate 30/12/2026. Nao deixe para o ultimo dia.'
      : 'O prazo de 30/12/2026 passou. Procure o canal oficial para saber o caminho de reemissao, sem pagar taxa a intermediario.',
    fonte: REGRAS.levantamento.fonte, dataFonte: REGRAS.levantamento.dataFonte,
  });
  sinais.push({
    nivel: 'ok', titulo: `Banco pagador: ${banco}`,
    detalhe: 'Consulte antes na Carteira de Trabalho Digital ou no gov.br e saque so no canal oficial do seu programa.',
    fonte: REGRAS.canais.fonte, dataFonte: REGRAS.canais.dataFonte,
  });
  let veredito; let rotulo;
  if (entrada.jaSacou === 'sim') { veredito = 'ja-sacado'; rotulo = 'Voce ja sacou o abono de 2026'; }
  else if (impeditivos > 0) { veredito = 'sem-direito'; rotulo = 'Pelas respostas, falta requisito do abono'; }
  else if (diasRestantes < 0) { veredito = 'prazo-encerrado'; rotulo = 'Prazo encerrado: busque a reemissao oficial'; }
  else if (atencoes > 0) { veredito = 'confirmar-oficial'; rotulo = 'Quase la: confirme na consulta oficial e saque'; }
  else { veredito = 'saque-agora'; rotulo = 'Requisitos atendidos: saque antes do dia 30'; }
  return {
    ok: true, veredito, rotulo, tituloResumo: 'ABONO ANTES DO 30 - resumo da conferencia',
    resumo: `Estimativa de R$ ${valor.toLocaleString('pt-BR')} por ${meses} mes(es) trabalhados em 2024, com saque ate 30/12/2026 no ${banco}. A confirmacao do direito e so na consulta oficial.`,
    metricas: [
      { rotulo: 'Estimativa do valor', valor: `R$ ${valor.toLocaleString('pt-BR')}` },
      { rotulo: 'Meses em 2024', valor: String(meses) },
      { rotulo: 'Dias ate 30/12/2026', valor: diasRestantes >= 0 ? String(diasRestantes) : 'encerrado' },
      { rotulo: 'Banco pagador', valor: banco },
    ],
    sinais,
    listaConferencia: [
      'Consultar o abono na Carteira de Trabalho Digital ou no gov.br.',
      'Conferir valor e data na consulta oficial antes de ir ao banco.',
      'Levar documento oficial com foto ao canal de saque.',
      'Nao pagar taxa nem informar senha a site ou pessoa que prometa liberar o abono.',
    ],
    textoPronto: `Conferi os requisitos do abono salarial 2026: estimativa de R$ ${valor.toLocaleString('pt-BR')} por ${meses} mes(es) de 2024, saque ate 30/12/2026. Vou confirmar na Carteira de Trabalho Digital e sacar so no canal oficial.`,
    roteiro: [
      'Abra a Carteira de Trabalho Digital ou o gov.br e consulte o abono salarial 2026.',
      'Se constar valor liberado, anote banco, valor e data.',
      `Saque no ${banco} ou pelo aplicativo oficial do banco, antes de 30/12/2026.`,
      'Se nao constar e voce atende os requisitos, procure o atendimento oficial do Ministerio do Trabalho e Emprego com a carteira de trabalho.',
    ],
    alertas: [
      'Site que pede CPF e taxa para liberar abono e golpe: o saque nao cobra taxa.',
      'A estimativa usa a faixa oficial de R$ 136 a R$ 1.621; o valor exato e o da consulta oficial.',
      '239.683 pagamentos seguiam sem saque em 21/12/2026, cerca de R$ 263,3 milhoes.',
    ],
  };
}
