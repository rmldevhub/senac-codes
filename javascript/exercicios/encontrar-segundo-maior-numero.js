function segundoMaior(array) {
    let maior = array[0];
    let segMaior = -Infinity;

    for (let i = 1; i < array.length; i++) {

        if (array[i] > maior) {
            segMaior = maior;
            maior = array[i]
        } else if (array[i] > segMaior) {
            segMaior = array[i]
        }

    }
    return segMaior;
}

console.log(segundoMaior([4, 8, 2, 15, 6]));
// 8

console.log(segundoMaior([30, 10, 50, 20]));
// 30

console.log(segundoMaior([100, 90, 80, 70]));
// 90