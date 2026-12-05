let teclado = 150;
let QtdTeclado = 2;
let mouse = 80;
let QtdMouse = 1;
let monitor = 900;
let QtdMonitor = 1;

let subtotalTeclado = teclado * QtdTeclado;
let subtotalMouse = mouse * QtdMouse;
let subtotalMonitor = monitor * QtdMonitor;

let total = subtotalTeclado + subtotalMouse + subtotalMonitor;

console.log(`R$ ${total.toFixed(2)}`)