function contarVogais(palavra) {
  let A = 0;
  let E = 0;
  let I = 0;
  let O = 0;
  let U = 0;
  for (let i = 0; i < palavra.length; i++) {
    switch (palavra[i].toLowerCase()) {
      case "a":
        A++;
        break;
      case "e":
        E++;
        break;
      case "i":
        I++;
        break;
      case "o":
        O++;
        break;
      case "u":
        U++;
        break;
    }
  }
  let total = A + E + I + O + U;
  return total;
}

// console.log(`A = ${A}, E = ${E}, I = ${I}, O = ${O}, U = ${U}`);
// console.log(`Total de vogais: ${total}`);
console.log(contarVogais("Javascript"));
console.log(contarVogais("Abacaxi"));
console.log(contarVogais("Oi"));
