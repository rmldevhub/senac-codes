function contarPares(array) {
  let contador = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      contador++
    }
  }
  return contador;
}

console.log(contarPares([1, 2, 3, 4, 5, 6]));
// Resultado: 3

console.log(contarPares([10, 15, 20, 25, 30]));
// Resultado: 3

console.log(contarPares([1, 3, 5, 7]));
// Resultado: 0