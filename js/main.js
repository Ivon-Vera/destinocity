const contenedorDestinos = document.getElementById("contenedor-destinos");

const contenedorCarrito = document.getElementById("contenedor-carrito");

const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarCarrito() {

    contenedorCarrito.innerHTML = "";
    if (carrito.length === 0) {

        contenedorCarrito.innerHTML = `
        <p>🛒 Todavía no agregaste ningún destino.</p>
    `;

        return;

    }

    let total = 0;

    carrito.forEach((destino) => {


        total += destino.precio;

        contenedorCarrito.innerHTML += `
            <p> ${destino.nombre} - $${destino.precio.toLocaleString("es-AR")}
        <button class="btn-eliminar" data-id="${destino.id}">
            ❌
        </button>
            </p>
        `;

    });
    contenedorCarrito.innerHTML += `
    <hr>
   <h3>Total: $${total.toLocaleString("es-AR")}</h3>
`;
    const botonesEliminar = document.querySelectorAll(".btn-eliminar");

    botonesEliminar.forEach((boton) => {

        boton.addEventListener("click", () => {

            const id = Number(boton.dataset.id);

            const indice = carrito.findIndex((destino) => {
                return destino.id === id;
            });

            carrito.splice(indice, 1);

            localStorage.setItem("carrito", JSON.stringify(carrito));

            mostrarCarrito();

        });

    });
}

btnVaciarCarrito.addEventListener("click", () => {

    Swal.fire({
        title: "¿Vaciar carrito?",
        text: "Se eliminarán todos los destinos seleccionados.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, vaciar",
        cancelButtonText: "Cancelar"
    }).then((result) => {

        if (result.isConfirmed) {

            carrito.splice(0, carrito.length);

            localStorage.setItem("carrito", JSON.stringify(carrito));

            mostrarCarrito();

            Toastify({
                text: "🗑 Carrito vaciado",
                duration: 3000,
                gravity: "top",
                position: "right"
            }).showToast();

        }

    });

});

const solicitudDestinos = fetch("./data/destinos.json");

solicitudDestinos
    .then((response) => {

        return response.json();

    })
    .then((destinos) => {
      

        destinos.forEach((destino) => {


            contenedorDestinos.innerHTML += `
                <div class="card">

                    <img src="${destino.imagen}" alt="${destino.nombre}">

                    <h2>${destino.nombre}</h2>

                    <p>${destino.descripcion}</p>

                    <h3>$${destino.precio.toLocaleString("es-AR")}</h3>

                    <button class="btn-reservar" data-id="${destino.id}">
                     Reservar
                    </button>

                </div>
            `;

        });

        const botones = document.querySelectorAll(".btn-reservar");
        botones.forEach((boton) => {

            boton.addEventListener("click", () => {


                const id = Number(boton.dataset.id);
                const destinoSeleccionado = destinos.find((destino) => {
                    return destino.id === id;

                });
                carrito.push(destinoSeleccionado);

                localStorage.setItem("carrito", JSON.stringify(carrito));

                Toastify({
                    text: "✔ Destino agregado al carrito",
                    duration: 3000,
                    gravity: "top",
                    position: "right"
                }).showToast();

                mostrarCarrito();
            });
        });
        mostrarCarrito();
    });
    