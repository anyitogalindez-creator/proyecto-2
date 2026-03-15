// version 1.0.0

// --- VARIABLES GLOBALES ---
let listaPalabras = ["backend", "frontend", "programacion", "algoritmo", "servidor", "compilador", "terminal", "javascript", "python", "database", "hardware", "interfaz", "repositorio"];
let palabraSecreta = "";
let intentos = 10;
let letrasIngresadas = "";
let username = "";

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------- Función para pedir datos al usuario ----------------------
function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
        });
    });
}

/**
 * Función: mostrarEstado
 * Crea una cadena con letras adivinadas y guiones (ej: "a _ _ i _")
 */
function mostrarEstado() {
    let visualizacion = "";
    for (let letra of palabraSecreta) {
        if (letrasIngresadas.includes(letra)) {
            visualizacion += letra + " ";
        } else {
            visualizacion += "_ ";
        }
    }
    return visualizacion.trim();
}

/**
 * Función: calcularPuntaje
 */
function calcularPuntaje(intentosRestantes, bono) {
    return intentosRestantes * bono;
}

//-------------------- Inicio de la lógica del juego ----------------------

startGame();

async function startGame() {
    // 1. Inicialización del juego
    let indiceAleatorio = Math.floor(Math.random() * listaPalabras.length);
    palabraSecreta = listaPalabras[indiceAleatorio];
    intentos = 10;
    letrasIngresadas = "";

    console.log("-----------------------------------------");
    
    // 2. Obtener nombre del usuario (Usando la función de la plantilla)
    username = await getUserInput("¿Cuál es tu nombre?"); 
    
    console.log(`¡Bienvenida ${username}, que comience el desafío!`);
    console.log("Adivina la palabra secreta.");
    console.log("-----------------------------------------");

    // 3. Bucle principal del juego (para permitir múltiples intentos)
    while (intentos > 0) {
        console.log("\nProgreso actual: " + mostrarEstado());
        console.log(`Tienes ${intentos} intentos disponibles.`);

        let letra = await getUserInput("Ingresa una letra:");
        letra = letra.toLowerCase();

        // Validaciones básicas
        if (!letra || letra.length !== 1) {
            console.log("Por favor, ingresa solo una letra.");
            continue;
        }

        if (letrasIngresadas.includes(letra)) {
            console.log(`Ya probaste la letra '${letra}'. ¡Intenta con otra!`);
            continue;
        }

        letrasIngresadas += letra;

        // Comprobar acierto
        if (palabraSecreta.includes(letra)) {
            console.log(`¡Muy bien! La letra '${letra}' sí está.`);
        } else {
            intentos--;
            console.log(`La letra '${letra}' no está.`);
        }

        let estadoActual = mostrarEstado();

        // Lógica de Victoria
        if (!estadoActual.includes("_")) {
            console.log("\nPalabra final: " + estadoActual);
            console.log(`¡Felicidades ${username}! Ganaste. Puntaje: ${calcularPuntaje(intentos, 10)}`);
            break; 
        }

        // Lógica de Derrota
        if (intentos === 0) {
            console.log("\nGame Over. La palabra era: " + palabraSecreta);
        }
    }

    return rl.close(); // Línea obligatoria de la plantilla
}