const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function calcularSaldoTotal(contas) {
  return contas.reduce((anterior, proximo) => anterior + proximo.saldo, 0);
}

console.log(calcularSaldoTotal(contas))