        let carrito = [];
    let total = 0;

    function agregarAlCarrito(plato, precio) {
      carrito.push({ nombre: plato, precio: precio });
      total += precio;
      actualizarCarrito();
    }

    function actualizarCarrito() {
      let lista = document.getElementById("listaCarrito");
      let totalElemento = document.getElementById("total");
      lista.innerHTML = "";
      carrito.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.nombre} - S/ ${item.precio.toFixed(2)}`;
        lista.appendChild(li);
      });
      totalElemento.textContent = "Total: S/ " + total.toFixed(2);
    }

    document.getElementById("toggleCarrito").addEventListener("click", () => {
      let carritoDiv = document.getElementById("carrito");
      carritoDiv.style.display = carritoDiv.style.display === "none" ? "block" : "none";
    });