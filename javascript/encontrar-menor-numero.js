function menorNumero(array){
    let menor = array[0];
    for(let i = 0; i < array.length; i++){
        if (array[i] < menor){
            menor = array[i]
        }
    }
    return menor
}

console.log(menorNumero([4, 8, 2, 15, 6]));
// 2

console.log(menorNumero([-10, -3, -20]));
// -20

console.log(menorNumero([100, 50, 200, 10]));
// 10