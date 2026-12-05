const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
  { titular: "Ana", saldo: 4500 },
  { titular: "Carlos", saldo: 800 },
];

function realizarSaque(conta, valor) {
  if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) {
    throw new Error("Valor de saque inválido!");
  }

  if (conta.saldo < valor) {
    throw new Error("Saldo insuficiente!");
  }

  const saldo = conta.saldo - valor;
  return { ...conta, saldo };
}

try {
  const resultado = realizarSaque(contas[0], 500);
  console.log(resultado);
} catch (erro) {
  console.log(erro.message);
}
