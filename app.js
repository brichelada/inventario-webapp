let productos = [];

function guardarProducto() {

    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let categoria = document.getElementById("categoria").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;

    if (
        codigo == "" ||
        nombre == "" ||
        categoria == "" ||
        precio == "" ||
        cantidad == ""
    ) {

        alert("Debe completar todos los campos");

        return;
    }

    let producto = {

        codigo,
        nombre,
        categoria,
        precio,
        cantidad

    };

    productos.push(producto);

    mostrarProductos();

    document.getElementById("mensaje").textContent =
        "Producto registrado correctamente.";

    limpiarFormulario();

}

function mostrarProductos() {

    let tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    productos.forEach(function(producto){

        tabla.innerHTML += `

        <tr>

            <td>${producto.codigo}</td>

            <td>${producto.nombre}</td>

            <td>${producto.categoria}</td>

            <td>${producto.precio}</td>

            <td>${producto.cantidad}</td>

        </tr>

        `;

    });

}

function buscarProducto(){

    let codigoBuscar = document.getElementById("codigo").value;

    let encontrado = productos.find(function(producto){

        return producto.codigo == codigoBuscar;

    });

    if(encontrado){

        alert(
            "Producto encontrado:\n\n" +
            encontrado.nombre +
            "\nCategoría: " +
            encontrado.categoria
        );

    }else{

        alert("Producto no encontrado");

    }

}

function limpiarFormulario(){

    document.getElementById("codigo").value = "";

    document.getElementById("nombre").value = "";

    document.getElementById("categoria").value = "";

    document.getElementById("precio").value = "";

    document.getElementById("cantidad").value = "";

}