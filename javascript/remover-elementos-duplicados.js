function removerDuplicados(array){
    let novo = [];
    for (let i = 0; i < array.length; i++){
        if(novo.includes(array[i])){
        } else {
            novo.push(array[i])
        }
    }
    return novo
}

console.log(removerDuplicados([1, 2, 2, 3, 1, 4]));
// [1, 2, 3, 4]

console.log(removerDuplicados([5, 5, 5, 5]));
// [5]

console.log(removerDuplicados([1, 2, 3]));
// [1, 2, 3]