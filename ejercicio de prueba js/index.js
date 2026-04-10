let palabras = ["javascript", "dinero", "programacion", "desarrollo", "computadora"];
let letras_ingresadas = [];
let intentos_restantes = 10;
let palabra_secreta;
function nuevaPartida(nombre = "jugador") {
    console.log("Bienvenida al juego del ahorcado " + nombre + ", tienes 10 intentos para adivinar la palabra secreta");
    palabra_secreta = palabras[Math.floor(Math.random() * palabras.length)];
    letras_ingresadas = [];
    intentos_restantes = 10;
    console.log("La palabra secreta tiene " + palabra_secreta.length + " letras.");

}

function mostrarProgreso() {
    const aertadas = letras_ingresadas;
    const palabra = palabra_secreta;
    const progreso = [];

    for (let i = 0; i < palabra.length; i++) {
        const letra = palabra[i];
        if (aertadas.includes(letra)) {
            progreso.push(letra);
        } else {
            progreso.push("_");
        }
    }

    return progreso.join(" ");
}
function adivinar(letra) {

    let es_correcto = false;

    if (letra.length > 1) {
        console.log("Por favor, ingresa solo una letra.");
        return false;
    }

    if (intentos_restantes <= 0) {
        console.log("Haz perdido, la palabra secreta era: " + palabra_secreta);
        return false;
    }


    for (let i = 0; i < palabra_secreta.length; i++) {
        if (palabra_secreta[i] == letra) {
            es_correcto = true;
            let es_repetida = false;
            for (let j = 0; j < letras_ingresadas.length; j++) {
                if (letra == letras_ingresadas[j]) {
                    es_repetida = true;
                }
            }

            if (!es_repetida) {
                letras_ingresadas.push(letra);
            } else {
                console.log("Ya ingresaste la letra " + letra + " , intenta con otra.");
            }
        }
    }

    if (!es_correcto) {
        intentos_restantes--;
        console.log("Letra incorrecta, te quedan " + intentos_restantes + " intentos.");
    } else {
        console.log("Letra correcta");
        console.log("letras acertadas: " + mostrarProgreso());

    }

    if (jugadorGana()) {
        console.log("felicidades adivinaste la palabra secreta: " + palabra_secreta);
        return true
    }

}

function jugar() {
    nuevaPartida("jugador");
    let ganador = false;
    while (intentos_restantes > 0 && !ganador) {
        
        const letra = prompt("Ingresa una letra:");
        ganador = adivinar(letra);
    }

    palabras = eliminarPalabra(palabra_secreta, palabras);

}

function eliminarPalabra(palabra, array) {
    let nuevoArray = [];
    let eliminado = false;

    for (let i = 0; i < array.length; i++) {
        if (!eliminado && array[i] === palabra) {
            eliminado = true;
        } else {
            nuevoArray[nuevoArray.length] = array[i];
        }
        
    }

    return nuevoArray;
}

function jugadorGana() {
    for (let i = 0; i < palabra_secreta.length; i++) {
        const letra_secreta = palabra_secreta[i];
        let adivino = false;
        for (let j = 0; j < letras_ingresadas.length; j++) {
            const letra_ingresada = letras_ingresadas[j];

            if (letra_secreta == letra_ingresada) {
                adivino = true;
            }
        }

        if (!adivino) {
            return false;
        }
    }
    return true;
}




while (palabras.length > 0) {
    jugar();
}