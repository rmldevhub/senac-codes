function separarParesImpares(array) {
  let resultado = {
    pares: [],
    impares: [],
  };

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      resultado.pares.push(array[i])
    } else {
      resultado.impares.push(array[i])
    }
  }
  return resultado
}

console.log(separarParesImpares([1, 2, 3, 4, 5, 6]));
