let numbers = [1, 2, 3];

let name = prompt("Ingresa tu nombre:");
let number = Number(prompt(name + ", Elige un número del 1 al 3"));

function messages(num) {
    if (num == 1){
        console.log("Hola, " + name);
    }else if (num == 2){
        console.log("Fecha de hoy es: " + new Date().toLocaleDateString());
    }else if (num == 3){
        console.log("Adiós, " + name);
    }
}

messages(number);
