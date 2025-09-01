let carrito = [];

function agregarAlCarrito(nombre, precio) {
    carrito.push({nombre, precio});
    actualizarCarrito();
    document.getElementById('carrito').style.display = 'block';
}

function actualizarCarrito() {
    const lista = document.getElementById('listaCarrito');
    lista.innerHTML = '';
    let total = 0;
    carrito.forEach(item => {
        total += item.precio;
        const li = document.createElement('li');
        li.textContent = item.nombre + " - S/ " + item.precio;
        lista.appendChild(li);
    });
    document.getElementById('totalCarrito').innerHTML = "<strong>Total:</strong> S/ " + total;
}

function finalizarCompra() {
    alert("Gracias por tu compra. Total: S/ " + carrito.reduce((a,b) => a + b.precio, 0));
    carrito = [];
    actualizarCarrito();
    document.getElementById('carrito').style.display = 'none';
}

function enviarReclamo(event) {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const reclamo = document.getElementById('reclamo').value;
    alert("Gracias " + nombre + ", tu reclamo ha sido enviado.");
    document.getElementById('nombre').value = '';
    document.getElementById('reclamo').value = '';
}