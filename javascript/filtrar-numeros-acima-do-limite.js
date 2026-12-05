function filtrarMaiores(array, limite) {
  let maiores = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] > limite) {
      maiores.push(array[i]);
    }
  }
  return maiores;
}

console.log(filtrarMaiores([1, 5, 8, 10, 3], 5));
// [8, 10]

console.log(filtrarMaiores([10, 20, 30, 40], 15));
// [20, 30, 40]

console.log(filtrarMaiores([1, 2, 3], 10));
// []
