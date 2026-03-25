let metodoSeleccionado = localStorage.getItem("metodo") || "normal"

function cambiarMetodo(){
document.getElementsByName("metodo").forEach(r=>{
if(r.checked) localStorage.setItem("metodo",r.value)
})
location.reload()
}

function volver(){
window.location="index.html"
}

window.onload = function(){

document.getElementsByName("metodo").forEach(r=>{
if(r.value===metodoSeleccionado) r.checked=true
})

let datos = JSON.parse(localStorage.getItem("datosDeudas"))
if(!datos) return

let sueldo = Number(datos.sueldo.replace(/\./g,"")||0)

let totalDeudas=0, pagos=0
datos.deudas.forEach(d=>{
if(!d.estado){
totalDeudas+=Number(d.monto.replace(/\./g,"")||0)
pagos+=Number(d.pago.replace(/\./g,"")||0)
}
})

let gastosFijos=0
datos.gastos.forEach(g=>{
gastosFijos+=Number(g.valor.replace(/\./g,"")||0)
})

let gastos = pagos + gastosFijos
let disponible = sueldo - gastos
let porcentaje = sueldo>0 ? (gastos/sueldo)*100 : 0

// KPI
kpiDisponible.innerText="$"+disponible.toLocaleString("es-CO")
kpiDeuda.innerText="$"+totalDeudas.toLocaleString("es-CO")
kpiPorcentaje.innerText=porcentaje.toFixed(0)+"%"

// ALERTAS
let a = document.getElementById("alertas")
a.innerHTML=""

if(porcentaje>70) a.innerHTML+="<div class='alerta alerta-mala'>🚨 Alto gasto</div>"
if(disponible<=0) a.innerHTML+="<div class='alerta alerta-mala'>Sin capacidad de pago</div>"

// SIMULACIÓN
let labels=[], data=[], sim=""

if(metodoSeleccionado==="normal"){

let deuda=totalDeudas, mes=1
while(deuda>0 && disponible>0){
deuda-=disponible
if(deuda<0)deuda=0
labels.push("Mes "+mes)
data.push(deuda)
sim+="Mes "+mes+" → $"+deuda.toLocaleString()+"<br>"
mes++
}

}else{

let d=datos.deudas.filter(x=>!x.estado).map(x=>({
nombre:x.nombre,
monto:Number(x.monto.replace(/\./g,""))
}))

d.sort((a,b)=>a.monto-b.monto)

let mes=1,i=0
sim+="<b>Orden:</b><br>"
d.forEach((x,j)=>sim+=(j+1)+". "+x.nombre+"<br>")

sim+="<br><b>Progreso:</b><br>"

while(i<d.length && disponible>0){
d[i].monto-=disponible

if(d[i].monto<=0){
sim+="Mes "+mes+" → Pagaste "+d[i].nombre+" ✅<br>"
i++
}else{
sim+="Mes "+mes+" → $"+d[i].monto.toLocaleString()+"<br>"
}

labels.push("Mes "+mes)
data.push(Math.max(d[i]?.monto||0,0))
mes++
}

}

resultado.innerHTML=sim

new Chart(graficoDeuda,{
type:"line",
data:{labels,datasets:[{data}]}
})

}