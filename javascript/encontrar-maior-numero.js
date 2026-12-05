function maiorNumero(array) {
  let maior = array[0];
  for (let i = 0; i < array.length; i++) {
    if (array[i] > maior) {
      maior = array[i];
    }
  }
  return maior;
}

console.log(maiorNumero([4, 8, 2, 15, 6]));
// 15

console.log(maiorNumero([30, 10, 50, 20]));
// 50

console.log(maiorNumero([-10, -3, -20]));
// -3
