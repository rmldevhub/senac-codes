const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function atualizarSaldo(conta, saldo) {
  return { ...conta, saldo };
}

const contaJoao = contas[0];

const contaAtualizada = atualizarSaldo(contaJoao, 2500);

console.log(contaAtualizada);
console.log(contaJoao);
