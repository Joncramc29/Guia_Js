let nota = [100, 90, 80 ,70];
let puntaje = Number(prompt("Ingrese su puntaje: "));

if (puntaje >= 90){
    console.log("A");
} else if (puntaje >= 80){
    console.log("B");
}else if (puntaje >= 70){
    console.log("C");
}else if (puntaje < 70){
    console.log("Reprobado");
}