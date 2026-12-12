function perimetro(comprimento, largura) {
  return (comprimento + largura) * 2;
}

function areaTotal(comprimento, largura) {
  return comprimento * largura;
}

function custoTotal(perimetro, preco) {
  return perimetro * preco;
}

console.log(perimetro(20, 12)); // Perímetro

console.log(areaTotal(20, 12)); // Area Total

console.log(custoTotal(perimetro(20, 12), 35)); // Custo Total
