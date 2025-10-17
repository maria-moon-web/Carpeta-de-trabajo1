// Selecciona los elementos del DOM
const listaCarrito = document.getElementById('lista-carrito');
const totalElemento = document.getElementById('total');
const contenedorProductos = document.querySelector('.contenedor-productos');
const botonVaciar = document.getElementById('vaciar-carrito');

// Un array para almacenar los productos en el carrito
let carrito = [];

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    listaCarrito.innerHTML = ''; // Limpia la lista del carrito

    let total = 0;

    // Recorre los productos en el carrito
    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nombre} - $${item.precio.toFixed(2)} x ${item.cantidad}`;
        listaCarrito.appendChild(li);
        total += item.precio * item.cantidad;
    });

    totalElemento.textContent = total.toFixed(2); // Actualiza el total
}

// Función para agregar un producto al carrito
function agregarAlCarrito(nombre, precio) {
    const itemExistente = carrito.find(item => item.nombre === nombre);

    if (itemExistente) {
        itemExistente.cantidad++; // Si ya existe, aumenta la cantidad
    } else {
        carrito.push({ nombre, precio: parseFloat(precio), cantidad: 1 }); // Si no, lo agrega
    }

    actualizarCarrito();
}

// Escucha clics en los botones de "Agregar al Carrito"
contenedorProductos.addEventListener('click', (evento) => {
    if (evento.target.classList.contains('btn-agregar')) {
        const nombre = evento.target.getAttribute('data-nombre');
        const precio = evento.target.getAttribute('data-precio');
        agregarAlCarrito(nombre, precio);
    }
});

// Escucha el clic en el botón "Vaciar Carrito"
botonVaciar.addEventListener('click', () => {
    carrito = []; // Restablece el array del carrito
    actualizarCarrito();
});
