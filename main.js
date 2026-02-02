function pedirDatosUsuario() {
  const usuarioGuardado = JSON.parse(localStorage.getItem("usuario"));

  if (usuarioGuardado) {
    Toastify({
      text: `Bienvenido/a ${usuarioGuardado.nombre} 👋`,
      duration: 2000,
      gravity: "top",
      position: "right"
    }).showToast();
    return;
  }

  Swal.fire({
    title: "Bienvenido/a 🐾",
    html: `
      <input id="nombre" class="swal2-input" placeholder="Nombre">
      <input id="email" type="email" class="swal2-input" placeholder="Email">
    `,
    confirmButtonText: "Ingresar",
    allowOutsideClick: false,
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value;
      const email = document.getElementById("email").value;

      if (!nombre || !email) {
        Swal.showValidationMessage("Completá todos los campos");
        return false;
      }

      return { nombre, email };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.setItem("usuario", JSON.stringify(result.value));

      Swal.fire({
        title: `¡Hola ${result.value.nombre}!`,
        text: "Gracias por visitar nuestra tienda 🐶",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}
document.addEventListener("DOMContentLoaded", pedirDatosUsuario);
// ARRAY DE OBJETOS (PRODUCTOS)
// ==============================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// ==============================
// DOM
// ==============================

const cards = document.querySelectorAll(".card");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const contador = document.getElementById("contador");

// ==============================
// EVENTOS EN LAS CARDS
// ==============================

cards.forEach((card) => {
  const btnComprar = card.querySelector(".comprar");
  const selectTalle = card.querySelector(".size-select");

  btnComprar.addEventListener("click", () => {
    if (!selectTalle.value) {
      Toastify({
        text: "Seleccioná un talle",
        duration: 2000,
        gravity: "top",
        position: "center",
      }).showToast();
      return;
    }

    const producto = {
      id: card.dataset.id,
      nombre: card.dataset.nombre,
      precio: Number(card.dataset.precio),
      talle: selectTalle.value
    };

    agregarAlCarrito(producto);
  });
});

// ==============================
// FUNCIONES
// ==============================

function agregarAlCarrito(producto) {
  carrito.push(producto);
  guardarCarrito();
  renderCarrito();

  Toastify({
    text: `${producto.nombre} talle ${producto.talle} agregado`,
    duration: 1500,
    gravity: "bottom",
    position: "right",
  }).showToast();
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  renderCarrito();
}

function calcularTotal() {
  return carrito.reduce((acc, prod) => acc + prod.precio, 0);
}

function renderCarrito() {
  listaCarrito.innerHTML = "";

  carrito.forEach((producto, index) => {
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} - Talle ${producto.talle} - $${producto.precio}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.addEventListener("click", () => eliminarProducto(index));

    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);
  });

  totalCarrito.textContent = "Total: $" + calcularTotal();
  contador.textContent = carrito.length;
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// ==============================
// BOTONES CARRITO
// ==============================

document.getElementById("vaciarCarrito").addEventListener("click", () => {
  carrito = [];
  localStorage.removeItem("carrito");
  renderCarrito();
});

document.getElementById("finalizar").addEventListener("click", () => {
  if (carrito.length === 0) {
    Swal.fire("El carrito está vacío");
    return;
  }

  Swal.fire({
    title: "¿Finalizar compra?",
    text: "Total: $" + calcularTotal(),
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Comprar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire("¡Gracias por tu compra! 🐾");
      carrito = [];
      localStorage.removeItem("carrito");
      renderCarrito();
    }
  });
});


document.getElementById("vaciarCarrito").addEventListener("click", () => {
  if (carrito.length === 0) return;

  Swal.fire({
    title: "¿Vaciar carrito?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Vaciar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      carrito = [];
      localStorage.removeItem("carrito");
      renderCarrito();

      Swal.fire("Carrito vacío");
    }
  });
});

document.getElementById("finalizar").addEventListener("click", () => {
  if (carrito.length === 0) {
    Swal.fire("El carrito está vacío");
    return;
  }

  Swal.fire({
    title: "¿Finalizar compra?",
    text: "Total: $" + calcularTotal(),
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Comprar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire("¡Gracias por tu compra! 🐾");
      carrito = [];
      localStorage.removeItem("carrito");
      renderCarrito();
    }
  });
});
// VACIAR EL CARRITO==============================
const btnVaciar = document.getElementById("vaciarCarrito");

btnVaciar.addEventListener("click", () => {
  Swal.fire({
    title: "¿Seguro que querés vaciar el carrito?",
    text: "Esta acción no se puede deshacer",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6"
  }).then((result) => {
    if (result.isConfirmed) {
      carrito.length = 0; // vacía el carrito

      Swal.fire({
        icon: "success",
        title: "Carrito vaciado",
        text: "El carrito fue vaciado correctamente",
        confirmButtonText: "Ok"
      });
 }
  });
});
// INICIALIZAR
// ==============================

renderCarrito();