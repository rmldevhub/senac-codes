const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function filtrarContas(contas, valorMinimo) {
  return contas.filter((conta) => {
    return conta.saldo >= valorMinimo;
  });
}

console.log(filtrarContas(contas, 1000));