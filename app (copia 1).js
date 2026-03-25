// ===============================
// FORMATEAR NUMEROS CON PUNTOS
// ===============================

function formatearNumero(input) {

let valor = input.value.replace(/\./g, "");
valor = valor.replace(/\D/g, "");

input.value = valor.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

}


// ===============================
// AGREGAR FILA DE DEUDA
// ===============================

function agregarDeuda() {

let tabla = document.getElementById("tablaDeudas")

let fila = tabla.insertRow()

fila.insertCell(0).innerHTML = "<input type='text'>"

fila.insertCell(1).innerHTML = "<input type='text' oninput='formatearNumero(this)'>"

fila.insertCell(2).innerHTML = "<input type='number'>"

fila.insertCell(3).innerHTML = "<input type='text' oninput='formatearNumero(this)'>"

fila.insertCell(4).innerHTML = "<button onclick='eliminarFila(this)'>X</button>"

}


// ===============================
// CALCULAR RESULTADOS
// ===============================

function calcular(){

// obtener sueldo
let sueldo = Number(
document.getElementById("sueldo").value.replace(/\./g,"")
)

// obtener gastos
let gastos = Number(
document.getElementById("gastos").value.replace(/\./g,"")
)

// dinero disponible
let disponible = sueldo - gastos


// ===============================
// CALCULAR PAGOS MINIMOS
// ===============================

let tabla = document.getElementById("tablaDeudas")

let totalPagosMinimos = 0

for(let i = 1; i < tabla.rows.length; i++){

let pagoMinimoInput = tabla.rows[i].cells[3].querySelector("input")

if(pagoMinimoInput){

let valor = Number(
pagoMinimoInput.value.replace(/\./g,"")
)

totalPagosMinimos += valor

}

}

function eliminarFila(boton){

let fila = boton.closest("tr")
fila.remove()

}



// ===============================
// RESULTADOS
// ===============================

let dineroExtra = disponible - totalPagosMinimos


document.getElementById("resultado").innerHTML =

"Dinero disponible: $" + disponible.toLocaleString("es-CO") +
"<br>Total pagos mínimos: $" + totalPagosMinimos.toLocaleString("es-CO") +
"<br>Dinero extra para abonar: $" + dineroExtra.toLocaleString("es-CO")

}