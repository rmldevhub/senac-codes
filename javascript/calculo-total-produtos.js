let produtos = [
  { nome: "notebook", preco: 3000 },
  { nome: "mouse", preco: 80 },
  { nome: "teclado", preco: 150 },
  { nome: "monitor", preco: 500 },
];

function total(produtos) {
  return produtos.reduce((soma, produto) => {
    return soma + produto.preco;
  }, 0);
}

console.log(total(produtos));
