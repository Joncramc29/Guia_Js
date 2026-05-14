let edad = Number(prompt("Ingresa tu edad:"));
let permiso = prompt("¿Tienes permiso?:");


if (edad >= 18) {
    if (permiso === "si") {
        console.log("Puedes acceder al sistema");
    } else {
        console.log("No puedes acceder al sistema");
    }
} else {
    console.log("No puedes acceder al sistema");
}