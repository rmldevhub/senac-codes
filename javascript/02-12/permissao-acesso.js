let perfil = "editor";
let autenticado = true;
let bloqueado = false;

let podeVisualizar = autenticado === true && bloqueado === false;

console.log(podeVisualizar);

let podeEditar =
  (perfil === "administrador" || perfil === "editor") &&
  autenticado === true &&
  bloqueado === false;

console.log(podeEditar);

let podeExcluir =
  perfil === "administrador" && autenticado === true && bloqueado === false;

console.log(podeExcluir);