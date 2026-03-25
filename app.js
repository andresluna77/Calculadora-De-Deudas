function formatearNumero(input){
let valor = input.value.replace(/\./g,"").replace(/\D/g,"");
input.value = valor.replace(/\B(?=(\d{3})+(?!\d))/g,".");
}

function agregarDeuda(){
let t = document.getElementById("tablaDeudas")
let f = t.insertRow()

f.insertCell(0).innerHTML="<input>"
f.insertCell(1).innerHTML="<input oninput='formatearNumero(this)'>"
f.insertCell(2).innerHTML=`<label><input type="checkbox" onchange="cambiarEstado(this)"><span>Pendiente</span></label>`
f.insertCell(3).innerHTML="<input oninput='formatearNumero(this)'>"
f.insertCell(4).innerHTML="<button onclick='this.closest(\"tr\").remove()'>X</button>"
}

function agregarGasto(){
let t = document.getElementById("tablaGastos")
let f = t.insertRow()

f.insertCell(0).innerHTML="<input>"
f.insertCell(1).innerHTML="<input oninput='formatearNumero(this)'>"
f.insertCell(2).innerHTML="<button onclick='this.closest(\"tr\").remove()'>X</button>"
}

function cambiarEstado(c){
let t = c.nextElementSibling
let f = c.closest("tr")

if(c.checked){
t.innerText="Pagado"
f.classList.add("pagado")
}else{
t.innerText="Pendiente"
f.classList.remove("pagado")
}
}

function guardarDatos(){

let datos={sueldo:sueldo.value,deudas:[],gastos:[]}

document.querySelectorAll("#tablaDeudas tr").forEach((f,i)=>{
if(i===0)return
datos.deudas.push({
nombre:f.cells[0].children[0].value,
monto:f.cells[1].children[0].value,
estado:f.cells[2].children[0].checked,
pago:f.cells[3].children[0].value
})
})

document.querySelectorAll("#tablaGastos tr").forEach((f,i)=>{
if(i===0)return
datos.gastos.push({
nombre:f.cells[0].children[0].value,
valor:f.cells[1].children[0].value
})
})

localStorage.setItem("datosDeudas",JSON.stringify(datos))
}

function irAResultados(){
guardarDatos()
window.location="resultados.html"
}

function limpiarTodo(){
localStorage.clear()
location.reload()
}