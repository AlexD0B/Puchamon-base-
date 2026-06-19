let ataqueJugador
let ataqueEnemigo

function iniciarJuego(){
    let botonMascotaJugador = document.getElementById("boton-mascota")
    botonMascotaJugador.addEventListener("click", SeleccionarMascotaJugador)

    let botonFuego = document.getElementById("boton-fuego")
    botonFuego.addEventListener("click", ataqueFuego)
    let botonAgua = document.getElementById("boton-agua")
    botonAgua.addEventListener("click", ataqueAgua)
    let botonTierra = document.getElementById("boton-tierra")
    botonTierra.addEventListener("click", ataqueTierra)
}

function SeleccionarMascotaJugador() {
    let inputWatersuke = document.getElementById("Watersuke")
    let inputFireruto = document.getElementById("Fireruto")
    let inputGroundkura = document.getElementById("Groundkura")
    let spanMascotaJugador = document.getElementById("mascota-jugador")

    if (inputWatersuke.checked){
        spanMascotaJugador.innerHTML  = "Watersuke"
    } else if (inputFireruto.checked) {
        spanMascotaJugador.innerHTML  = "Fireruto"
    } else if (inputGroundkura.checked) {
        spanMascotaJugador.innerHTML  = "Groundkura"
    } else {
        alert("Selecciona una mascota")
        }

        SeleccionarMascotaEnemigo()
    }

function SeleccionarMascotaEnemigo() {
    let mascotaAleatoria = aleatorio(1,3)
    let spanMascotaEnemigo = document.getElementById("mascota-enemigo")

    if (mascotaAleatoria == 1) {
        spanMascotaEnemigo.innerHTML = "Watersuke"
    } else if (mascotaAleatoria == 2){
        spanMascotaEnemigo.innerHTML = "Fireruto"
    } else {
        spanMascotaEnemigo.innerHTML = "GroundKura"
    }
}

function ataqueFuego() {
    ataqueJugador = "Fuego"
    ataqueAleatorioEnemigo()
}
function ataqueAgua() {
    ataqueJugador = "Agua"
    ataqueAleatorioEnemigo()
}
function ataqueTierra() {
    ataqueJugador = "Tierra"
    ataqueAleatorioEnemigo()
}

function ataqueAleatorioEnemigo() {
    let ataqueAleatorio = aleatorio(1,3)

    if (ataqueAleatorio == 1) {
        ataqueEnemigo = "FUEGO"
    } else if (ataqueAleatorio == 2) {
        ataqueEnemigo = "AGUA"
    } else {
        ataqueEnemigo = "TIERRA"
    }   

    crearMensaje()
}

function crearMensaje () {
    let sectionMensajes = document.getElementById("mensajes")

    let parrafo = document.createElement("p")
    parrafo.innerHTML = "Tu mascota ataco con " + ataqueJugador + " la mascota del enemigo ataco con " + ataqueEnemigo

    sectionMensajes.appendChild(parrafo)
}

    function aleatorio(min, max){
        return Math.floor(Math.random() * (max - min + 1))
            }


window.addEventListener("load", iniciarJuego)