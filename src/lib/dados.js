// dados.js - fatos, fontes e validade de Abono Antes do 30.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-01-31" };
export const REGRAS = {
  levantamento: { fonte: "Ministerio do Trabalho e Emprego, levantamento atualizado em 21/12/2026 via gov.br/SECOM: 239.683 pagamentos do abono salarial 2026 sem saque, cerca de R$ 263,3 milhoes, saque ate 30/12/2026", dataFonte: "2026-12-21" },
  requisitos: { fonte: "Regras oficiais do abono salarial 2026: inscricao no PIS/Pasep ha pelo menos 5 anos, trabalho formal por pelo menos 30 dias em 2024, remuneracao media de ate R$ 2.766 por mes em 2024 e dados informados pelo empregador na RAIS ou eSocial", dataFonte: "2026-12-21" },
  valor: { fonte: "Valor do abono 2026 proporcional aos meses trabalhados em 2024, de R$ 136 a R$ 1.621, conforme divulgacao oficial de dezembro de 2026", dataFonte: "2026-12-21" },
  canais: { fonte: "Consulta e saque pelos canais oficiais: Carteira de Trabalho Digital, gov.br, Caixa para PIS e Banco do Brasil para Pasep, conforme orientacao oficial de dezembro de 2026", dataFonte: "2026-12-21" }
};
export const OPCOES = {
  "inscricao": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "dias2024": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "remuneracao": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "dadosEmpregador": [
    "sim",
    "nao",
    "nao-sei"
  ],
  "programa": [
    "pis",
    "pasep",
    "nao-sei"
  ],
  "jaSacou": [
    "nao",
    "sim",
    "nao-sei"
  ]
};
export const ROTULOS_OPCAO = {
  "inscricao": {
    "sim": "Sim, ha 5 anos ou mais",
    "nao": "Nao, menos de 5 anos",
    "nao-sei": "Nao sei"
  },
  "dias2024": {
    "sim": "Sim, 30 dias ou mais",
    "nao": "Nao, menos de 30 dias",
    "nao-sei": "Nao sei"
  },
  "remuneracao": {
    "sim": "Sim, ate R$ 2.766 por mes",
    "nao": "Nao, acima disso",
    "nao-sei": "Nao sei"
  },
  "dadosEmpregador": {
    "sim": "Sim, informou",
    "nao": "Nao informou",
    "nao-sei": "Nao sei"
  },
  "programa": {
    "pis": "PIS, iniciativa privada",
    "pasep": "Pasep, servico publico",
    "nao-sei": "Nao sei"
  },
  "jaSacou": {
    "nao": "Nao saquei",
    "sim": "Ja saquei",
    "nao-sei": "Nao sei"
  }
};
export const CAMPOS_TEXTO = ["meses"];
export const EXEMPLO = {
  "inscricao": "sim",
  "dias2024": "sim",
  "remuneracao": "sim",
  "dadosEmpregador": "nao-sei",
  "meses": "8",
  "programa": "pis",
  "jaSacou": "nao"
};
export const AVISO = "Ferramenta educativa, sem vinculo com governo, Caixa ou Banco do Brasil. A estimativa nao confirma direito: quem confirma e a consulta oficial na Carteira de Trabalho Digital ou no gov.br. Nunca informe CPF ou senha em site que prometa liberar abono por taxa.";
