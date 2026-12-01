//FALTA:
//   Hacer estilo de los botones


import {productos_lista, GuardarStorage, ObtenerStorage} from "./productos.js"

let productos = ObtenerStorage(productos_lista)


const paginaCarrito = document.getElementById("carrito-main")

let carrito_lista = []

Mostrar(productos)

function Mostrar(productos){

    carrito_lista = productos.filter(producto => producto.carrito > 0)

    paginaCarrito.innerHTML = ""

    let id = -1

    for (const producto of carrito_lista){
        id += 1

        paginaCarrito.innerHTML += 
        `<article class="producto_carrito">
            <img src="assets/imagenes/Productos/${producto.nombre}.jpg" alt=".">

            <div class = "carrito_flex">
                <div class="producto_carritodatos">
                    <h3>${producto.nombre}</h3>
                    <dl class="precio">
                        <dt><strong>Precio: </strong></dt>
                        <dd> $${producto.precio}</dd>
                    </dl>
                    <div class="cantidad-carrito">
                        <button id="${id}" class="restar">-</button>
                        <span class="cantidad-carrito-texto">${producto.carrito}</span>
                        <button id="${id}" class="sumar">+</button>
                    </div>
                </div>
            </div>
            <button class="btn-eliminarCarrito" id="${id}">
                Eliminar
            </button>
        </article>`
    }

    if (carrito_lista.length === 0){
        const parrafo = document.createElement("p")
        parrafo.textContent = "Carrito vacio"
        paginaCarrito.appendChild(parrafo)
    }

    const botonRestar = document.querySelectorAll(".restar")
    const botonSumar = document.querySelectorAll(".sumar")
    const eliminarBoton = document.querySelectorAll(".btn-eliminarCarrito")
    


    for (const cada_boton of botonRestar){
        cada_boton.addEventListener('click', RestarCarrito)
    }

    for (const cada_boton of botonSumar){
        cada_boton.addEventListener('click', SumarCarrito)
    }

    for (const cada_boton of eliminarBoton){
        cada_boton.addEventListener('click', Eliminar)
    }

    const botonComprar = document.getElementById("btn-comprar")

    let PrecioTotal = document.getElementById("totalCompra")

    if (carrito_lista.length > 0){
        PrecioTotal.textContent = `Total: $${SumarTotal()}`
        botonComprar.addEventListener('click',VaciarCarrito_Animacion)

    }
    else{
        PrecioTotal = document.getElementById("totalCompra")
        botonComprar.addEventListener('click',Advertencia)
    }
}



function Advertencia(){
    flashy.warning("Agregar productos al carrito", {
        position: "bottom-right"
    })
}

function RestarCarrito(x){
    const producto = carrito_lista[x.currentTarget.id]

    if (producto.carrito > 1){
        producto.carrito -= 1
        GuardarStorage(productos)
        Mostrar(productos)
    }
}

function SumarCarrito(x){
    const producto = carrito_lista[x.currentTarget.id]

    if (producto.carrito < producto.stock){
        producto.carrito += 1
        GuardarStorage(productos)
        Mostrar(productos)
    }
}

function Eliminar(x){
    carrito_lista[x.currentTarget.id].carrito = 0

    GuardarStorage(productos)
    Mostrar(productos)
}

function VaciarCarrito_Animacion(){
    if (carrito_lista.length> 0){
        Swal.fire({
            title: "Confirmar compra",
            text: `Pago total: $${SumarTotal()}`,
            showCancelButton: true,
            confirmButtonColor: "#258eab",
            cancelButtonColor: "rgb(75, 75, 75)",
            confirmButtonText: "Aceptar",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed){
                Swal.fire({
                    title: "Compra finalizada",
                    icon: "success",
                })
                VaciarCarrito()
            } ;
        }); 
    }
}

function VaciarCarrito(){
    for (const producto of productos_lista){
        producto.carrito= 0

        //Acá se borraría el stock de una base de datos online
        //No vale la pena borrarlo de forma local
    }
    Mostrar(carrito_lista)
    GuardarStorage(productos)
}

function SumarTotal(){
    let total = 0
    for (const producto of carrito_lista){
        total += producto.precio * producto.carrito
    }
    return total
    
}