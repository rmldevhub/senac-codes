let estoque = 25;
let compra = 8;

let disponivel = estoque > 0;
let solicitado = compra > 0;
let suficiente = estoque >= compra;

console.log(disponivel);
console.log(solicitado);
console.log(suficiente);