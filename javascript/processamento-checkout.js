let precoUnitario = 120;
let quantidadeSolicitada = 3;
let quantidadeEstoque = 10;
let percentualDesconto = 10 / 100;
let valorFrete = 25;
let saldoDisponivel = 400;

let clienteAutenticado = true;
let contaBloqueada = false;
let clientePremium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

// Etapa 1 - Calculos

const subtotal = precoUnitario * quantidadeSolicitada;
const valorDesconto = subtotal * percentualDesconto;
const subtotalDesconto = subtotal - valorDesconto;
const valorTotalSemFrete = subtotalDesconto;
const valorTotalComFrete = subtotalDesconto + valorFrete;

// Etapa 2 - Frete gratis

const freteGratis = subtotalDesconto >= 300 || clientePremium === true;

const freteFinal = freteGratis ? 0 : valorFrete;

const totalCompra = subtotalDesconto + freteFinal;

// Etapa 3 - Validacao

const validacao =
  clienteAutenticado === true &&
  contaBloqueada === false &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  enderecoValido === true &&
  pagamentoAutorizado === true &&
  saldoDisponivel >= totalCompra;

console.log("Pedido aprovado:", validacao);

// Etapa 4 - Testes

// Compra valida
const teste1 = validacao;

// Estoque insuficiente
const teste2 =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeSolicitada > 0 &&
  2 >= quantidadeSolicitada &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoDisponivel >= totalCompra;

// Cliente nao autenticado
const teste3 =
  false &&
  !contaBloqueada &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoDisponivel >= totalCompra;

// Conta bloqueada
const teste4 =
  clienteAutenticado &&
  false &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoDisponivel >= totalCompra;

// Saldo insuficiente
const teste5 =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  enderecoValido &&
  pagamentoAutorizado &&
  300 >= totalCompra;

// Pagamento nao autorizado
const teste6 =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  enderecoValido &&
  false &&
  saldoDisponivel >= totalCompra;

// Endereco invalido
const teste7 =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeSolicitada > 0 &&
  quantidadeEstoque >= quantidadeSolicitada &&
  false &&
  pagamentoAutorizado &&
  saldoDisponivel >= totalCompra;

// Resultados dos testes

console.log("Compra valida:", teste1);
console.log("Estoque insuficiente:", teste2);
console.log("Cliente nao autenticado:", teste3);
console.log("Conta bloqueada:", teste4);
console.log("Saldo insuficiente:", teste5);
console.log("Pagamento nao autorizado:", teste6);
console.log("Endereco invalido:", teste7);