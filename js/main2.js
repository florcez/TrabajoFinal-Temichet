import {productos_lista,GuardarStorage, ObtenerStorage} from "./productos.js"
let productos = ObtenerStorage(productos_lista)

const paginaProductos = document.querySelector(".main_productos")

Mostrar(productos)

function Mostrar(productos){
    paginaProductos.innerHTML = ""
    let id = -1

    for (const producto of productos){
        id += 1

        paginaProductos.innerHTML += 
        `<article class="producto">

            <img src="assets/imagenes/Productos/${producto.nombre}.jpg" alt=".">
            <h3>${producto.nombre}</h3>      

            <div class = "producto_flex">
                <div class = "producto_datos">
                    <dl class="precio">
                        <dt><strong>Precio: </strong></dt>
                        <dd>$${producto.precio}</dd>
                    </dl>
                </div>
            </div>
            <div class = "btn-carrito">
                <button class = "btn-info">+info</button>

                <button class = "btn-agregarCarrito"  id= "${id}">
                    <img src = "assets/imagenes/Agregar_Carrito.png" title = "Agregar al carrito" >
                </button>
            </div>
        </article>


        <article class="detalles">
            <div class="detalles-flex">
                <img src="assets/imagenes/Productos/${producto.nombre}.jpg" alt=".">
                <div>
                    <h3>${producto.nombre}</h3>      
                    <dl class="precio">
                    <dt><strong>Precio: </strong></dt>
                    <dd>$${producto.precio}</dd>
                    </dl>
                    <p>${producto.descripcion}</p>
                </div>
            </div>
        </article>
        `
 
    }

    const masInfo = document.querySelectorAll(".btn-info")
    const detalles = document.querySelectorAll(".detalles")

    for (let i = 0; i < masInfo.length; i++){
        masInfo[i].addEventListener('click', () => {
            detalles[i].style.display = "flex"
        })
    }

    for (const detalle of detalles){
    detalle.addEventListener('click', (x) => {
        if (x.target === detalle){
            detalle.style.display = "none"
        }
    })
}



    const agregarCarrito = document.querySelectorAll(".btn-agregarCarrito")

    for (const cada_boton of agregarCarrito){
        cada_boton.addEventListener('click', Agregar_Carrito)
    }

    function Agregar_Carrito(x){
        if (productos[x.currentTarget.id].carrito==0){
            productos[x.currentTarget.id].carrito += 1

            flashy.success("Agregado al carrito", {
                position: "bottom-right"
            });

            GuardarStorage(productos)
        }
        else{
            flashy.info("Ya ha sido agregado al carrito", {
                position: "bottom-right"
            });
        }
    }
}


const busqueda = document.getElementById("busqueda");

busqueda.addEventListener("input", buscarProducto);

function buscarProducto() {
    let busqueda_productos = []
    for (const producto of productos) {
        if (producto.nombre.toLowerCase().includes(busqueda.value.toLowerCase())) {
            busqueda_productos.push(producto)
        }
    }
    Mostrar(busqueda_productos)

}

