const produtos = [
  { nome: "Mouse", preco: 50, estoque: 10 },
  { nome: "Teclado", preco: 120, estoque: 5 },
  { nome: "Monitor", preco: 900, estoque: 3 },
  { nome: "Headset", preco: 200, estoque: 8 },
  { nome: "Webcam", preco: 150, estoque: 0 },
];

function gerarRelatorio(produtos) {
  let relatorio = {
    nomes: produtos.map((produto) => produto.nome),
    disponiveis: produtos.filter((produto) => produto.estoque > 0),
    valorTotalEstoque: produtos.reduce(
      (valor, produto) => valor + produto.preco * produto.estoque,
      0,
    ),
    produtosCaros: produtos.filter((produto) => produto.preco > 100),
  };

  return relatorio;
}

console.log(gerarRelatorio(produtos));
