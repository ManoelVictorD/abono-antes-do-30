import { describe, it, expect } from 'vitest';
import { avaliar, estimarValor, diasEntre, somarDias } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

// Testes antecipatorios (A109): relacoes que devem valer para qualquer
// entrada valida, nao so para os exemplos ja cobertos em regras.test.js.
describe('antecipatorios do abono: metamorfico e diferencial', () => {
  it('metamorfico: estimativa nunca cai quando os meses sobem e fica na faixa oficial', () => {
    let anterior = 0;
    for (let meses = 1; meses <= 12; meses += 1) {
      const valor = estimarValor(meses);
      expect(valor).toBeGreaterThanOrEqual(anterior);
      expect(valor).toBeGreaterThanOrEqual(136);
      expect(valor).toBeLessThanOrEqual(1621);
      anterior = valor;
    }
    expect(estimarValor(12)).toBe(1621);
  });

  it('metamorfico: somar e desfazer dias devolve a data de partida, inclusive na virada do ano', () => {
    for (const inicio of ['2026-12-21', '2026-12-30', '2026-12-31', '2027-01-01']) {
      for (const salto of [1, 3, 30, 90]) {
        expect(somarDias(somarDias(inicio, salto), -salto)).toBe(inicio);
        expect(diasEntre(inicio, somarDias(inicio, salto))).toBe(salto);
        expect(diasEntre(somarDias(inicio, salto), inicio)).toBe(-salto);
      }
    }
  });

  it('diferencial: trocar PIS por Pasep muda so o banco pagador, nunca valor nem veredito', () => {
    const pis = avaliar({ ...EXEMPLO, programa: 'pis' }, '2026-12-27');
    const pasep = avaliar({ ...EXEMPLO, programa: 'pasep' }, '2026-12-27');
    expect(pis.metricas[0].valor).toBe(pasep.metricas[0].valor);
    expect(pis.veredito).toBe(pasep.veredito);
    expect(pis.metricas[3].valor).toBe('Caixa');
    expect(pasep.metricas[3].valor).toBe('Banco do Brasil');
  });

  it('diferencial: um requisito virando "nao" nunca melhora o veredito', () => {
    const ordem = ['ja-sacado', 'sem-direito', 'prazo-encerrado', 'confirmar-oficial', 'saque-agora'];
    const completo = { ...EXEMPLO, dadosEmpregador: 'sim', jaSacou: 'nao' };
    const melhor = avaliar(completo, '2026-12-27').veredito;
    for (const campo of ['inscricao', 'dias2024', 'remuneracao', 'dadosEmpregador']) {
      const pior = avaliar({ ...completo, [campo]: 'nao' }, '2026-12-27').veredito;
      expect(ordem.indexOf(pior)).toBeLessThanOrEqual(ordem.indexOf(melhor));
    }
  });
});
