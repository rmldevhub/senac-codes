let preco = 50;
let qtd = 3;

function total(preco, qtd) {
  return preco * qtd;
}

function iguais(total, qtdIguais) {
  return total * qtdIguais;
}

function divisao(total, qtdPessoas) {
  return total / qtdPessoas;
}

function resto(total, x) {
  return total % x;
}

console.log(total(preco, qtd)); // Total da compra

console.log(iguais(total(preco, qtd), 5)); // Compras iguais

console.log(divisao(total(preco, qtd), 5)); // Dividir pela quantidade de pessoas

console.log(resto(total(preco, qtd), 2)); // Resto do preco por x