const producto1= "Correa";
let precio1= 1000;

const producto2= "Pretales";
let precio2= 2500;

const producto3= "buzitos";
let precio3= 5000;
 
//let total= precio1 + precio2 + precio3;
//console.log("El total de la compra es: " + total);

function saludar (nombre) {
    console.log("¡Bienvenido/a, " +  nombre);
}

let nombre = prompt("Ingresá tu nombre de usuario:");
saludar(nombre);



let total= 0;
let seleccion;

do {
seleccion= prompt("¿Desea comprar algún producto?  \n 1- Correa  \n 2- Pretales \n 3- Buzitos   \n 4- finalizar la compra   \n 5- Cancelar la compra");

switch (seleccion) {
    case "1":
        total = total + precio1;
        break;

     case "2":
        total = total + precio2;
        break;

     case "3":
        total = total + precio3;
        break;

     case "4":
        console.log("Gracias por su compra. El total es: " + total);
        break;

    case "5":
         alert("Compra cancelada.");        
         break;

    default: 
        alert("Opción no válida. Por favor, seleccione una opción del 1 al 4.");
        break;
        
     }


} while (seleccion != "4"  && seleccion != "5");
 

if (total >= 4000) {
    alert("El total de su compra es: " + total + " tenes envio gratis");
} else {
    alert("El envio sale $500");
}
  
let respuesta = prompt("¿desea finalizar la compra?");

if (respuesta === null || respuesta === "no") {
  alert("Cancelado.");
} else {
  confirm("Continuar para pagar.");
}