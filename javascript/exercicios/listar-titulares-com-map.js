const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function listarTitulares(contas) {
  return contas.map((conta) => {
    return conta.titular;
  });
}

console.log(listarTitulares(contas));