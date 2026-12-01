
export let productos_lista = await fetch("json/productos.json")
    .then(respuesta => respuesta.json())


export function ObtenerStorage(productos){

    const carrito = JSON.parse(localStorage.getItem("carrito")) || []

    for (let producto of productos){

        let x = carrito.findIndex((n) => producto.nombre === n.nombre)

        if (x >= 0){
            producto.carrito = carrito[x].carrito
        } else {
            producto.carrito = 0
        }

    }

    return productos
}


export function GuardarStorage(productos){

    let carrito = []

    for (let producto of productos){
        carrito.push({
            "nombre": producto.nombre,
            "carrito": producto.carrito
        })
    }

    localStorage.setItem("carrito", JSON.stringify(carrito))
}
