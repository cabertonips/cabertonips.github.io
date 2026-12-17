// indexdes.js
// Selecciono los elementos del DOM
// Obtengo referencias a los elementos del formulario y sus campos
//parte de los elementos fueron declarados en indexcod.js
//(impcodigo, descripcion, ubicacion, nrofabrica, stock, limpiar)
const formdescripcion = document.getElementById("formdescripcion");
const ul = document.getElementById("lista");

// Abrir Archivo JSON utilizando await
async function leerFabricaJson(midescripcion) {
    try {
        const response = await fetch('codigos.json');

        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

        const data = await response.json();
        // utilizo typeof para mostrar el tipo de dato
        console.log (typeof data);

        // Procesar los datos leídos
        const mostrar = data.filter(item => item.descripcion.includes(midescripcion));
        if (!mostrar.length){
            inpdescripcion.value = "No Existe el Articulo: ";
        }else{
            if (mostrar.length === 1) {
                inpcodigo.value = mostrar[0].codigo;
                inpdescripcion.value = mostrar[0].descripcion;
                descripcion.textContent = "Descripción: " + mostrar[0].descripcion;
                ubicacion.textContent = "Ubicación: " + mostrar[0].ubicacion;
                nrofabrica.textContent = "Número de Fábrica: " + mostrar[0].nrofab;
                stock.textContent = "Stock: " + mostrar[0].stock;
            }else{
                inpcodigo.value = "";
            }
            
            mostrar.forEach(item => {
                const li = document.createElement("li");
                li.textContent = `${item.codigo}, ${item.descripcion}, ${item.ubicacion}, ${item.nrofab}, ${item.stock}`;
                ul.appendChild(li);
            });
        }
        limpiar.disabled = false;
        limpiar.focus();

    } catch (error) {
        console.error('Error:', error);
    }
}

formdescripcion.addEventListener('submit', (e) => {
    e.preventDefault();
    let midescripcion = document.getElementById("inpdescripcion").value.trim().toUpperCase();  
    
    leerFabricaJson(midescripcion);
})