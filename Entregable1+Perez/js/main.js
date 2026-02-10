
const IVA = 1.21;
let totalCompra = 0;
let seguirComprando = true;
const historialProductos = [];

function calcularPrecioConIva(precio) {
    return precio * IVA;
}

function validarPrecio(precio) {
    return (!isNaN(precio) && precio > 0);
}

function mostrarMensaje(producto, precioFinal) {
    alert("El producto " + producto + " tiene un precio final (con IVA) de: $" + precioFinal.toFixed(2));
}

while (seguirComprando) {

    let nombreProducto = prompt("Ingrese el nombre del producto:");
    let precioProducto = parseFloat(prompt("Ingrese el precio neto de " + nombreProducto + " (sin IVA):"));

    if (validarPrecio(precioProducto)) {
        let precioFinal = calcularPrecioConIva(precioProducto);

        totalCompra += precioFinal;

        historialProductos.push({ nombre: nombreProducto, precio: precioFinal });

        mostrarMensaje(nombreProducto, precioFinal);

        console.log("Producto agregado: " + nombreProducto + " | Precio Final: $" + precioFinal);

    } else {
        alert("Error: Por favor ingrese un precio válido (número mayor a 0).");
    }

    seguirComprando = confirm("¿Desea agregar otro producto?");
}

alert("Gracias por usar el simulador. El total de su compra es: $" + totalCompra.toFixed(2));
console.log("--- RESUMEN DE COMPRA ---");
console.log("Productos comprados:", historialProductos);
console.log("Total acumulado: $" + totalCompra);