let numbers = [1, 2, 3, 4, 5, 6, 7];

let number = Number(prompt("Elige un número del 1 al 7"));

function days(num) {
    if (num == 1){
        console.log("Lunes");
    }else if (num == 2){
        console.log("Martes");
    }else if (num == 3){
        console.log("Miércoles");
    }else if (num == 4){
        console.log("Jueves");
    }else if (num == 5){
        console.log("Viernes");
    }else if (num == 6){
        console.log("Sábado");
    }else if (num == 7){
        console.log("Domingo");
    }
}

days(number);