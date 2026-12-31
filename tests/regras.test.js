
import { describe, it, expect } from 'vitest';
import { avaliar, validarEntrada, estimarValor, dataValida, diasEntre, somarDias, formatarData } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada, lerParametros, textoSeguro } from '../src/lib/validators.js';
import { montarRelatorio } from '../src/lib/relatorio.js';

const base = { ...EXEMPLO };
describe('abono', () => {
  it('exemplo confirma e estima valor proporcional', () => {
    const r = avaliar(base, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.veredito).toBe('confirmar-oficial');
    expect(r.metricas[0].valor).toContain('1.081');
    expect(r.metricas[2].valor).toBe('3');
  });
  it('todos os requisitos atendidos manda sacar', () => {
    const r = avaliar({ ...base, dadosEmpregador: 'sim' }, '2026-12-27');
    expect(r.veredito).toBe('saque-agora');
  });
  it('requisito faltando bloqueia', () => {
    expect(avaliar({ ...base, remuneracao: 'nao' }, '2026-12-27').veredito).toBe('sem-direito');
  });
  it('ja sacado e prazo encerrado', () => {
    expect(avaliar({ ...base, jaSacou: 'sim' }, '2026-12-27').veredito).toBe('ja-sacado');
    expect(avaliar({ ...base, dadosEmpregador: 'sim' }, '2027-01-05').veredito).toBe('prazo-encerrado');
  });
  it('pasep aponta Banco do Brasil e faixa de valor', () => {
    const r = avaliar({ ...base, programa: 'pasep', meses: '12' }, '2026-12-27');
    expect(r.metricas[3].valor).toBe('Banco do Brasil');
    expect(estimarValor(1)).toBe(136); expect(estimarValor(12)).toBe(1621); expect(estimarValor(99)).toBe(1621);
  });
  it('validacao rejeita entrada incompleta e meses fora da faixa', () => {
    expect(validarEntrada({}).length).toBeGreaterThan(0);
    expect(avaliar({ ...base, meses: '13' }).ok).toBe(false);
    expect(avaliar(null).ok).toBe(false);
  });
  it('datas', () => {
    expect(dataValida('2026-12-30')).toBe(true); expect(dataValida('2026-02-30')).toBe(false);
    expect(diasEntre('2026-12-27', '2026-12-30')).toBe(3);
    expect(somarDias('2026-12-30', 2)).toBe('2027-01-01');
    expect(formatarData('2026-12-30')).toBe('30/12/2026');
    expect(formatarData('lixo')).toContain('nao informada');
  });
  it('validators, parametros e relatorio', () => {
    expect(normalizarEntrada(base)).toEqual(base);
    expect(normalizarEntrada({})).toBeNull();
    expect(lerParametros('?exemplo=1').exemplo).toBe(true);
    expect(textoSeguro(' a\u0001b ')).toBe('ab');
    const rel = montarRelatorio(base, avaliar(base, '2026-12-27'));
    expect(rel).toContain('ABONO ANTES DO 30'); expect(rel).toContain('Fonte');
    expect(montarRelatorio(base, { ok: false })).toBe('');
  });
});
