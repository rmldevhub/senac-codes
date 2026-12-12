const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 120 },
  { nome: "Monitor", preco: 900 },
  { nome: "Headset", preco: 200 },
];

function listarProdutos(produtos){
    for(let i = 0; i < produtos.length; i++){
        console.log(`${produtos[i].nome} - R$ ${produtos[i].preco}`)
    }
}

function buscarProduto(nome, produtos){
    for(let i = 0; i < produtos.length; i++){
        if(nome.toLowerCase() === produtos[i].nome.toLowerCase()){
            return produtos[i]
        }
    }
    return null
}

function calcularTotal(produtos){
    let total = 0;

    for(let i = 0; i < produtos.length; i++){
        total = total + produtos[i].preco;
    }

    return total
}

function produtosAcimaDe(preco, produtos){
    let novo = [];

    for(let i = 0; i < produtos.length; i++){
        if(preco <= produtos[i].preco){
            novo.push(produtos[i])
        }
    }
    return novo
}

// listarProdutos(produtos)
// console.log(buscarProduto("mouse", produtos))
// console.log(calcularTotal(produtos))
// console.log(produtosAcimaDe(120))