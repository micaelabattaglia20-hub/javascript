const producto1= "Correa";
let precio1= 1000;

const producto2= "Pretales";
let precio2= 2500;

const producto3= "buzitos";
let precio3= 5000;

const productoslista= [producto1, producto2, producto3];
console.log("Productos disponibles:");
for (let i=0; i < productoslista.length; i++) {
    console.log("- " + productoslista[i]);
}

if (productoslista.includes("Correa")) {
    console.log("La correa está disponible para la venta.");
} else {
    console.log("La correa no está disponible en este momento.");
}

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
 


if (seleccion === "4") {
    if (total >= 4000) {
        confirm("El total de su compra es: " + total + " tenés envío gratis");
    } else {
        alert("El envío sale $500");
    }
}

if (seleccion === 5) {
  alert ("Tu compra ha sido cancelada, Gracias por su visita.");
  }

