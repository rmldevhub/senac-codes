const contas = [
  { titular: "João", saldo: 1500 },
  { titular: "Maria", saldo: 3000 },
  { titular: "Pedro", saldo: 500 },
];

// FUNÇÃO AUXILIAR PARA VALIDAR TITULAR
function validarTitular(nome) {
  return typeof nome === "string" && nome.trim().length > 2;
}

// CONSULTAR SALDO
function consultarSaldo(nome, contas) {
  if (!validarTitular(nome)) {
    console.log("Titular inválido.");
    return;
  }

  nome = nome.trim();

  for (let i = 0; i < contas.length; i++) {
    if (nome.toLowerCase() === contas[i].titular.toLowerCase()) {
      console.log(
        `Titular: ${contas[i].titular}\nSaldo: R$ ${contas[i].saldo}`,
      );
      return;
    }
  }

  console.log("Titular não encontrado!");
}

// DEPOSITAR
function depositar(nome, valor, contas) {
  switch (true) {
    case !validarTitular(nome):
      console.log("Titular inválido.");
      return;

    case typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0:
      console.log("Valor inválido.");
      return;
  }

  nome = nome.trim();

  for (let i = 0; i < contas.length; i++) {
    if (nome.toLowerCase() === contas[i].titular.toLowerCase()) {
      const saldoAntigo = contas[i].saldo;

      contas[i].saldo += valor;

      console.log(
        `Depósito de R$ ${valor} realizado!\n\n` +
          `Titular: ${contas[i].titular}\n` +
          `Saldo antigo: R$ ${saldoAntigo}\n` +
          `Saldo novo: R$ ${contas[i].saldo}`,
      );

      return;
    }
  }

  console.log("Titular não encontrado!");
}

// SACAR
function sacar(nome, valor, contas) {
  switch (true) {
    case !validarTitular(nome):
      console.log("Titular inválido.");
      return;

    case typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0:
      console.log("Valor inválido.");
      return;
  }

  nome = nome.trim();

  for (let i = 0; i < contas.length; i++) {
    if (nome.toLowerCase() === contas[i].titular.toLowerCase()) {
      if (valor > contas[i].saldo) {
        console.log("Saldo insuficiente.");
        return;
      }

      const saldoAntigo = contas[i].saldo;

      contas[i].saldo -= valor;

      console.log(
        `Saque de R$ ${valor} realizado!\n\n` +
          `Titular: ${contas[i].titular}\n` +
          `Saldo antigo: R$ ${saldoAntigo}\n` +
          `Saldo novo: R$ ${contas[i].saldo}`,
      );

      return;
    }
  }

  console.log("Titular não encontrado!");
}

// TRANSFERIR
function transferir(origem, destino, valor, contas) {
  switch (true) {
    case !validarTitular(origem) || !validarTitular(destino):
      console.log("Titular inválido.");
      return;

    case typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0:
      console.log("Valor inválido.");
      return;

    case origem.trim().toLowerCase() === destino.trim().toLowerCase():
      console.log("Não é possível transferir para si mesmo.");
      return;
  }

  origem = origem.trim();
  destino = destino.trim();

  let contaOrigem = null;
  let contaDestino = null;

  // LOCALIZAR AS CONTAS
  for (let i = 0; i < contas.length; i++) {
    if (origem.toLowerCase() === contas[i].titular.toLowerCase()) {
      contaOrigem = contas[i];
    }

    if (destino.toLowerCase() === contas[i].titular.toLowerCase()) {
      contaDestino = contas[i];
    }
  }

  // VERIFICAR SE AS CONTAS EXISTEM
  if (contaOrigem === null || contaDestino === null) {
    console.log("Transferência não realizada. Titular não encontrado!");
    return;
  }

  // VERIFICAR SALDO
  if (valor > contaOrigem.saldo) {
    console.log("Saldo insuficiente para realizar a transferência.");
    return;
  }

  // GUARDAR SALDOS ANTIGOS
  const saldoOrigemAnterior = contaOrigem.saldo;
  const saldoDestinoAnterior = contaDestino.saldo;

  // REALIZAR TRANSFERÊNCIA
  contaOrigem.saldo -= valor;
  contaDestino.saldo += valor;

  // EXIBIR RESULTADO
  console.log(
    `Transferência realizada com sucesso!\n\n` +
      `Origem: ${contaOrigem.titular}\n` +
      `Destino: ${contaDestino.titular}\n` +
      `Valor: R$ ${valor}\n\n` +
      `Saldo antigo de ${contaOrigem.titular}: R$ ${saldoOrigemAnterior}\n` +
      `Saldo antigo de ${contaDestino.titular}: R$ ${saldoDestinoAnterior}\n\n` +
      `Saldo atualizado de ${contaOrigem.titular}: R$ ${contaOrigem.saldo}\n` +
      `Saldo atualizado de ${contaDestino.titular}: R$ ${contaDestino.saldo}`,
  );
}

// LISTAR CONTAS

function listarContas(contas) {
  for (let i = 0; i < contas.length; i++) {
    const saldo = contas[i].saldo.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    console.log(`${contas[i].titular} - Saldo: ${saldo}`);
  }
}

// TESTES

consultarSaldo("João", contas);

depositar("João", 500, contas);

sacar("Maria", 1000, contas);

transferir("João", "Maria", 200, contas);

listarContas(contas);
