let number = Number(prompt("Ingresa un numero:"));

function parOImpar(num) {
    if (num % 2 === 0) {
        console.log(`${num} es un numero par`);
    } else {
        console.log(`${num} es un numero impar`);
    }
}

parOImpar(number);
