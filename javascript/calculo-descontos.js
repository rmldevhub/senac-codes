const desconto = 15 / 100;
const produto = 350;
const parcelas = 3;

const valorDesconto = produto * desconto;
const precoFinal = produto - valorDesconto;
const valorParcela = precoFinal / parcelas;

console.log(`Valor original: R$ ${produto.toFixed(2)}`);

console.log(`Valor do desconto: R$ ${valorDesconto.toFixed(2)}`);

console.log(`Preço final: R$ ${precoFinal.toFixed(2)}`);

console.log(`Valor das parcelas: R$ ${valorParcela.toFixed(2)}`);