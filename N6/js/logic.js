let acumulador = 0;
let cantidad = Number(prompt("Ingrese la cantidad de números a sumar:"));

for (let i = 0; i < cantidad; i++){
    let numero = Number(prompt("Ingrese un número:"));
    acumulador += numero;
    console.log(`Acumulador: ${acumulador}`);
}

console.log(`La suma total es: ${acumulador}`);