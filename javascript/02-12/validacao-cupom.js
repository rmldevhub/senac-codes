let nomeCupom = "FULLSTACK20";
let desconto = 20 / 100;
let compra = 400;
let ativo = true;
let utilizadoAntes = false;

let valorDesconto = compra * desconto
let valorTotal = compra - valorDesconto

let valido = nomeCupom === "FULLSTACK20" && compra >= 150 && ativo === true && utilizadoAntes === false;

console.log(`Valor do desconto: R$ ${valorDesconto}`)
console.log(`Valor total da compra: R$ ${valorTotal}`)

console.log(valido)