function somarArray(array) {
  let contador = 0;
  for (let i = 0; i < array.length; i++) {
    contador = contador + array[i];
  }
  return contador;
}

console.log(somarArray([1, 2, 3, 4]));
// 10

console.log(somarArray([10, 20, 30]));
// 60

console.log(somarArray([-5, 10, 5]));
// 10