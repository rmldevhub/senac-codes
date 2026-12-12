let aluno = {
  nome: "João",
  notas: [8, 7, 9, 6],
};

function calcularMedia(aluno){
  let notas = aluno.notas;
  let media = 0;
    let situacao = "";
  for (let i = 0; i < notas.length; i++) {
    media = media + notas[i];
  }

  media = Number((media / notas.length).toFixed(2));

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  aluno = {
    nome: aluno.nome,
    media: media,
    situacao: situacao
  };

  return aluno;
}

console.log(calcularMedia(aluno));
