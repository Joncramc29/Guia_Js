let number1 = Number(prompt("Ingresa el primer numero:"));
let number2 = Number(prompt("Ingresa el segundo numero:"));


if (number1 > number2) {
    console.log("El " + number1 + " es mayor que el " + number2);
}else if (number1 < number2) {
    console.log("El " + number2 + " es mayor que el " + number1);
}else {
    console.log("Los dos numeros son iguales");
}
