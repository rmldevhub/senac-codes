const emailCadastrado = "admin@sistema.com";
const senhaCadastrada = "123456";

const emailUsuarioErrado = "teste@teste.com";
const senhaUsuarioErrada = "654321";

const emailUsuarioCorreto = "admin@sistema.com";
const senhaUsuarioCorreto = "123456";

console.log(emailUsuarioErrado === emailCadastrado && senhaUsuarioErrada === senhaCadastrada)
console.log(emailUsuarioCorreto === emailCadastrado && senhaUsuarioCorreto === senhaCadastrada)