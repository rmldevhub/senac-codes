const estoque = [
  { nome: "Mouse", preco: 50, quantidade: 10 },
  { nome: "Teclado", preco: 120, quantidade: 5 },
  { nome: "Monitor", preco: 900, quantidade: 3 },
];

function adicionarProduto(produto, estoque) {
  switch (true) {
    case produto.nome === "":
      console.log("Digite o nome do produto");
      return;

    case typeof produto.nome !== "string" || produto.nome.length <= 2:
      console.log("Produto inválido");
      return;

    case typeof produto.preco !== "number" || produto.preco <= 0:
      console.log("Preço inválido");
      return;

    case typeof produto.quantidade !== "number" || produto.quantidade <= 0:
      console.log("Quantidade inválida");
      return;
  }

  for (let i = 0; i < estoque.length; i++) {
    if (estoque[i].nome.toLowerCase() === produto.nome.toLowerCase()) {
      console.log("Produto já está cadastrado!");
      return;
    }
  }
  estoque.push(produto);
  console.log("Produto adicionado");
  console.log(estoque)
}

adicionarProduto({ nome: "Tablet", preco: 700, quantidade: 6 }, estoque);

function removerProduto(produto, estoque) {
  for (let i = 0; i < estoque.length; i++) {
    if (produto.toLowerCase() === estoque[i].nome.toLowerCase()) {
      estoque.splice(i, 1);
      console.log(estoque);
      return;
    }
  }
  console.log("Produto não encontrado");
}

// removerProduto("Mouse", estoque);

function venderProduto(produto, qtd, estoque) {
  for (let i = 0; i < estoque.length; i++) {
    if (produto.toLowerCase() === estoque[i].nome.toLowerCase()) {
      if (qtd <= 0) {
        console.log("Quantidade inválida");
        return;
      } else {
        if (qtd > estoque[i].quantidade) {
          console.log("Quantidade insuficiente no estoque.");
          return;
        } else {
          estoque[i].quantidade -= qtd;
          console.log(estoque);
          if (estoque[i].quantidade === 0) {
            console.log(`⚠️  ${estoque[i].nome} está sem estoque!`);
          }
          return;
        }
      }
    }
  }

  console.log("Produto não encontrado!");
}

// venderProduto("Mouse", 10, estoque);

function consultarEstoque(estoque) {
  for (let i = 0; i < estoque.length; i++) {
    console.log(
      `${estoque[i].nome} - R$ ${estoque[i].preco} - ${estoque[i].quantidade} disponíveis`,
    );
  }
}

// consultarEstoque(estoque);
