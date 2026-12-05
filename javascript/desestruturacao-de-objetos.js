const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function listarContas(contas) {
  return contas.map(({ titular, saldo }) => ({ nome: titular, dinheiro: saldo }));
}

console.log(listarContas(contas));