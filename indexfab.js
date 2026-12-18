// indexfab.js
// Selecciono los elementos del DOM
// Obtengo referencias a los elementos del formulario y sus campos
//parte de los elementos fueron declarados en indexcod.js
//(codigo, descripcion, ubicacion, nrofabrica, stock, limpiar)
const formfabrica = document.getElementById("formfabrica");
const contenedor = document.getElementById("contenedor");

// Abrir Archivo JSON utilizando await
async function leerFabricaJson(mifabrica) {
    try {
        const response = await fetch('codigos.json');

        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

        const data = await response.json();
        // utilizo typeof para mostrar el tipo de dato
        console.log (typeof data);

        // Procesar los datos leídos
        const mostrar = data.filter(item => item.nrofabcor1.includes(mifabrica) || 
                                            item.nrofabcor2.includes(mifabrica) || 
                                            item.nrofabcor3.includes(mifabrica) || 
                                            item.nrofabcor4.includes(mifabrica) || 
                                            item.nrofablar1.includes(mifabrica) || 
                                            item.nrofablar2.includes(mifabrica) || 
                                            item.nrofablar3.includes(mifabrica) || 
                                            item.nrofablar4.includes(mifabrica));
        if (!mostrar.length){
            descripcion.textContent = "No Existe el Articulo: ";
        }else{
            if (mostrar.length === 1) {
                inpcodigo.value = mostrar[0].codigo;
                descripcion.textContent = "Descripción: " + mostrar[0].descripcion;
                ubicacion.textContent = "Ubicación: " + mostrar[0].ubicacion;
                nrofabrica.textContent = "Número de Fábrica: " + mostrar[0].nrofab;
                stock.textContent = "Stock: " + mostrar[0].stock;
            }else if (mostrar.length > 1) {
                crearTabla(mostrar);
            }else{
                inpcodigo.value = "";
            }
        }
        limpiar.disabled = false;
        limpiar.focus();

    } catch (error) {
        descripcion.textContent = 'Error al leer el archivo JSON.';
    }
}

formfabrica.addEventListener('submit', (e) => {
    e.preventDefault();
    let mifabrica = document.getElementById("inpfabrica").value.trim();  
    
    leerFabricaJson(mifabrica);
})

function crearTabla(datosTabla) {
    // Consulto si el objeto tiene datos, si no tiene datos muestro un mensaje y retorno
    if (datosTabla.length === 0) {
            descripcion.textContent = 'El archivo no tiene datos.';
        return;
    } 
    
    // Creo la tabla y el encabezado
    //document.createElement('table') crea un elemento de tabla en el DOM
    const tabla = document.createElement('table');
    //createTHead() crea un elemento de encabezado de tabla (thead) y 
    // insertRow() inserta una fila en el encabezado
    const encabezado = tabla.createTHead().insertRow();  

    // Obtener las claves del primer objeto para crear los encabezados de columna
    let columnas = Object.keys(datosTabla[0]);
    
    columnas.forEach(columna => {
        // Creo un elemento de encabezado (th) para cada columna
        // Establezco el contenido de texto del encabezado y el estilo
        const th = document.createElement('th');
        th.textContent = columna;
        th.style.fontsize = "12px";  
        encabezado.appendChild(th);
    });
    
    const tbody = tabla.createTBody();

    datosTabla.forEach(registro => {
        const fila = tbody.insertRow();
        columnas.forEach(columna => {
            const celda = fila.insertCell();
            celda.style.backgroundColor = "#f2f2f2";
            celda.style.fontFamily = "Arial, sans-serif";
            celda.style.fontSize = "11px";
            celda.textContent = registro[columna];
        });
    });

    contenedor.appendChild(tabla)
}
