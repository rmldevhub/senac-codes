const notebookA = 3.5;
const notebookB = 3.0;

// Se notebook A é mais caro que notebook B

if (notebookA > notebookB) {
  console.log("Notebook A é mais caro que Notebook B!");
} else {
  console.log("Notebook B é mais caro que Notebook A!");
}

// Se o notebook a é mais barato que R$ 3500

if (notebookA > 3.5) {
  console.log("Notebook A é mais caro que R$ 3.500!");
} else if (notebookA === 3.5) {
  console.log("Notebook A é R$ 3.500!");
} else {
  console.log("Notebook A é mais barato que R$ 3.500!");
}

// Se o notebook B é mais barato que R$ 3000

if (notebookB > 3.0) {
  console.log("Notebook B é mais caro que R$ 3.000!");
} else if (notebookB === 3) {
  console.log("Notebook B é R$ 3.000!");
} else {
  console.log("Notebook B é mais barato que R$ 3.000!");
}

// Comparar o preço dos notebooks

if (notebookA === notebookB) {
  console.log("Os dois possuem o mesmo preço!");
} else {
  console.log("Os dois não possuem o mesmo preço!");
}
