let idade = 28;
let rendaMensal = 3500;
let valorEmprestimo = 12000;
let qtdParcelas = 24;
let restricao = false;
let empregoFormal = true;
let rendaComprovada = true;

const valorParcela = valorEmprestimo / qtdParcelas;
const comprometimentoRenda = (valorParcela / rendaMensal) * 100;
const parcelaMaxima = rendaMensal * 0.3;

const valido =
  idade >= 18 &&
  idade <= 65 &&
  rendaMensal >= 2000 &&
  comprometimentoRenda <= 30 &&
  (empregoFormal === true || rendaComprovada === true);

console.log(`Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`);
console.log(
  `Percentual de comprometimento da renda: ${comprometimentoRenda.toFixed(2)}%`
);
console.log(`Valor máximo de cada parcela: R$ ${parcelaMaxima.toFixed(2)}`);