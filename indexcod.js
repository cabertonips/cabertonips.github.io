// indexcod.js
// Selecciono los elementos del DOM
// Obtengo referencias a los elementos del formulario y sus campos
const formcodigo = document.getElementById("formcodigo");
const descripcion = document.getElementById("descripcion");
const ubicacion = document.getElementById("ubicacion");
const nrofabrica = document.getElementById("nrofabrica");
const stock = document.getElementById("stock");

// boton para limpiar los campos en todos los JS
const limpiar = document.getElementById("limpiar");

// Abrir Archivo JSON utilizando await
async function leerCodigoJson(miCodigo) {
    try {
        const response = await fetch('codigos.json');

        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

        const datacodigo = await response.json();
        // utilizo typeof para mostrar el tipo de dato
        console.log (typeof datacodigo);

        // Procesar los datos leídos
        const mostrar = datacodigo.find(item => item.codigo === miCodigo);
        if (!mostrar){
            descripcion.textContent = "No Existe el Articulo: ";
        }else{
            inpcodigo.value = mostrar.codigo;
            descripcion.textContent = "Descripción: " + mostrar.descripcion;
            ubicacion.textContent = "Ubicación: " + mostrar.ubicacion;
            nrofabrica.textContent = "Número de Fábrica: " + mostrar.nrofab;
            stock.textContent = "Stock: " + mostrar.stock;
        }
        limpiar.disabled = false;
        limpiar.focus();

    } catch (error) {
        console.error('Error:', error);
    }
}

formcodigo.addEventListener('submit', (e) => {
    e.preventDefault();
    let micodigo = document.getElementById("inpcodigo").value.trim().split("-").join("");
    micodigo = micodigo.substring(0, 2) + "-" + micodigo.substring(2, micodigo.length).padStart(4, "0");
    leerCodigoJson(micodigo);
})

limpiar.addEventListener('click', () => {
    //limpio los inputs y los elementos de la lista
    inpcodigo.value = "";
    inpcodigo.focus();
    inpfabrica.value = "";
    inpdescripcion.value = "";   

    //limpio los elementos de la lista y los campos de información
    descripcion.textContent = "";
    ubicacion.textContent = "";
    nrofabrica.textContent = "";
    stock.textContent = "";
    ul.innerHTML = ""; // Limpiar la lista
    contenedor.innerHTML = ""; // Limpiar el contenedor de la tabla
    limpiar.disabled = true;
});