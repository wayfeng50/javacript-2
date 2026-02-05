let temp = Number(prompt("temperatura"))



if(temp >= 22) {
    console.log("frio medio")
}
else if(temp <= 21) {
    console.log("frio alto")
}
else if(temp <= 5){
    console.log("frio altisimo")
}

const nombreInput = document.getElementById("nombre")

function enviarFormulario() {
    console.log(nombreInput.value)
}