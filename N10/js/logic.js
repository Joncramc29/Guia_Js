let user = "Jonathan";
let password = "1209";

let userInput = prompt("Ingrese su nombre de usuario:");
let passwordInput = prompt("Ingrese su contraseña:");

function login(uI, pI) {
    if (uI === "Jonathan" && pI === "1209") {
        console.log("Bienvenido");
    } else {
        console.log("Credenciales incorrectas");
    }
}

login(userInput, passwordInput);