const comprimento = 8; // Metros
const largura = 5; // Metros
const espessura = 10; // Centímetros
const valorMetroCubico = 120;

function areaTotal(comprimento, largura) {
  return comprimento * largura;
}

function volume(comprimento, largura, espessura) {
  return (comprimento * largura * espessura) / 100;
}

function custo(volume, valorMetroCubico) {
  return volume * valorMetroCubico;
}

const area = areaTotal(comprimento, largura);
const volumeTotal = volume(comprimento, largura, espessura);
const custoTotal = custo(volumeTotal, valorMetroCubico);

console.log(area + " m²");
console.log(volumeTotal + " m³");
console.log("R$ " + custoTotal.toFixed(2));