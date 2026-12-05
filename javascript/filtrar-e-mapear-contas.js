const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function listarTitularesRicos(contas, minimo) {
  return contas
    .filter((conta) => conta.saldo > minimo)
    .map((conta) => conta.titular);
}

console.log(listarTitularesRicos(contas, 1000));