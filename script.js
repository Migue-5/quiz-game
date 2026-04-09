//    PREGUNTAS
//    Array de objetos. Cada objeto tiene:
//    - pregunta: el texto de la pregunta
//    - opciones: array con 4 posibles respuestas
//    - correcta: el índice (0-3) de la opción correcta

const preguntas = [
  {
    pregunta: "¿Qué significa HTML?",
    opciones: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperText and links Markup Language",
      "None of the above",
    ],
    correcta: 0,
  },
  {
    pregunta: "¿Cuál de estos NO es un tipo de dato en JavaScript?",
    opciones: ["String", "Boolean", "Float", "Number"],
    correcta: 2,
  },
  {
    pregunta: "¿Qué hace el método Array.push()?",
    opciones: [
      "Elimina el último elemento",
      "Agrega un elemento al final",
      "Agrega un elemento al inicio",
      "Ordena el array",
    ],
    correcta: 1,
  },
  {
    pregunta: "¿Qué es el DOM?",
    opciones: [
      "Un lenguaje de programación",
      "Un tipo de base de datos",
      "La representación del HTML en memoria que JS puede manipular",
      "Un framework de CSS",
    ],
    correcta: 2,
  },
  {
    pregunta:
      "¿Cuál es la forma correcta de declarar una variable en JS moderno?",
    opciones: ["var nombre", "let nombre", "v nombre", "variable nombre"],
    correcta: 1,
  },
  {
    pregunta: "¿Qué devuelve typeof null en JavaScript?",
    opciones: ["null", "undefined", "object", "error"],
    correcta: 2,
  },
  {
    pregunta: "¿Qué hace CSS?",
    opciones: [
      "Define la estructura del HTML",
      "Controla la lógica de la página",
      "Da estilo visual al HTML",
      "Conecta con bases de datos",
    ],
    correcta: 2,
  },
  {
    pregunta: "¿Qué es una API?",
    opciones: [
      "Un tipo de base de datos",
      "Una interfaz para comunicar dos sistemas",
      "Un framework de JavaScript",
      "Un protocolo de seguridad",
    ],
    correcta: 1,
  },
  {
    pregunta: "¿Qué hace JSON.stringify()?",
    opciones: [
      "Convierte texto en un objeto JS",
      "Ordena las propiedades de un objeto",
      "Convierte un objeto JS en texto",
      "Elimina propiedades de un objeto",
    ],
    correcta: 2,
  },
  {
    pregunta: "¿Cuál es la función de localStorage?",
    opciones: [
      "Guardar datos en el servidor",
      "Guardar datos en el navegador del usuario",
      "Conectar con una base de datos",
      "Guardar archivos en el disco duro",
    ],
    correcta: 1,
  },
];

//   ESTADO DEL JUEGO
//    Todas las variables que describen
//    en qué momento está el juego.

let indiceActual = 0; // Índice de la pregunta actual
let puntaje = 0; // Puntaje acumulado
let temporizador; // Variable para el setTimeout del temporizador
let segundos = 15; // Segundos para responder cada pregunta
let respondido = false; // Indica si el usuario ya respondió la pregunta actual

// INICIAR JUEGO
//    Resetea el estado y muestra la primera pregunta.

function iniciarJuego() {
  indiceActual = 0;
  puntaje = 0;
  respondido = false;

  // Cambia de pantalla: oculta inicio, muestra juego
  document.getElementById("pantalla-inicio").style.display = "none";
  document.getElementById("pantalla-juego").style.display = "block";
  document.getElementById("pantalla-final").style.display = "none";

  mostrarPregunta();
}

//  MOSTRAR PREGUNTA
//    Toma la pregunta actual del array y la
//    renderiza en pantalla. También inicia el timer.

function mostrarPregunta() {
  respondido = false; // Reinicia el estado de respuesta

  const preguntaActual = preguntas[indiceActual];

  // Actualiza el progreso
  document.getElementById("progreso").textContent =
    `pregunta ${indiceActual + 1} de ${preguntas.length}`;

  // Muestra el texto de la pregunta
  document.getElementById("pregunta-texto").textContent =
    preguntaActual.pregunta;

  // Genera los botones de opciones
  const contenedor = document.getElementById("opciones");
  contenedor.innerHTML = "";

  preguntaActual.opciones.forEach((opcion, index) => {
    const btn = document.createElement("button");
    btn.textContent = opcion;

    // Al hacer clic, llama a verificarRespuesta con el índice de esta opción
    btn.onclick = () => verificarRespuesta(index);

    contenedor.appendChild(btn);
  });
  iniciarTimer();
}

// TEMPORIZADOR
//    Cuenta regresiva de 15 a 0.
//    Si llega a 0, pasa a la siguiente pregunta.

function inicarTimer() {
  clearInterval(temporizador); // Limpia cualquier timer previo
  segundos = 15; // Reinicia los segundos

  const display = document.getElementById("temporizador");
  display.textContent = `Tiempo: ${segundos}s`;
  display.classList.remove("urgente");

  // setInterval ejecuta una función cada X milisegundos (aquí cada 1000ms = 1 segundo)
  // Guarda la referencia en "temporizador" para poder detenerlo después con clearInterval
  temporizador = setInterval(() => {
    segundos--;
    display.textContent = `Tiempo: ${segundos}s`;

    if (segundos <= 5) {
      display.classList.add("urgente");
    }

    if (segundos === 0) {
      clearInterval(temporizador);
      tiempoAgotado();
    }
  }, 1000);
}

// VERIFICAR RESPUESTA
//    Se llama cuando el usuario hace clic en una opción.

function verificarRespuesta(indiceElegido) {
  // Si ya respondió esta pregunta, ignora el clic
  if (respondido) return;

  respondido = true; // Marca que ya se respondió
  // Para el temporizador inmediatamente
  clearInterval(temporizador);

  const correcta = preguntas[indiceActual].correcta;
  const botones = document.querySelectorAll("#opciones button");

  // Deshabilita todos los botones para que no se pueda cambiar la respuesta
  botones.forEach((btn) => (btn.disabled = true));

  // Siempre marca cuál era la correcta en verde
  botones[correcta].classList.add("correcta");

  if (indiceElegido === correcta) {
    puntaje++;
    document.getElementById("puntaje").textContent = `Puntaje: ${puntaje}`;
  } else {
    // Falló: marca su elección en rojo
    botones[indiceElegido].classList.add("incorrecta");
  }
  // Espera 1.5 segundos para que el usuario vea el resultado antes de avanzar
  setTimeout(siguientePregunta, 1500);
}

//  TIEMPO AGOTADO
//    Se llama cuando el timer llega a 0.
//    Solo muestra la correcta y avanza.

function tiempoAgotado() {
  if (respondido) return;
  respondido = true;

  const correcta = preguntas[indiceActual].correcta;
  const botones = document.querySelectorAll("#opciones button");

  botones.forEach((btn) => (btn.disabled = true));
  botones[correcta].classList.add("correcta");

  setTimeout(siguientePregunta, 1500);
}

//   SIGUIENTE PREGUNTA
//    Avanza al siguiente índice o termina el juego.

function siguientePregunta() {
  indiceActual++;

  if (indiceActual < preguntas.length) {
    mostrarPregunta();
  } else {
    terminarJuego();
  }
}

//  TERMINAR JUEGO
//    Muestra el resultado final con un mensaje
//    según qué tan bien le fue al usuario.

function terminarJuego() {
  document.getElementById("pantalla-juego").style.display = "none";
  document.getElementById("pantalla-final").style.display = "block";

  (document.getElementById("resultado-final"),
    (textContent = `Tu puntaje final es ${puntaje} de ${preguntas.length}`));

  // Mensaje diferente según el puntaje
  let mensaje;
  if (puntaje === preguntas.length) {
    mensaje = "¡Perfecto! Dominás todo el temario. 🏆";
  } else if (puntaje >= 7) {
    mensaje = "¡Muy bien! Vas por buen camino. 💪";
  } else if (puntaje >= 4) {
    mensaje = "Bien, pero hay cosas para repasar. 📚";
  } else {
    mensaje = "Sigue practicando, vas a mejorar. 🚀";
  }

  document.getElementById("mensaje-final").textContent = mensaje;
}

//  REINICIAR JUEGO
//    Vuelve a la pantalla de inicio

function reiniciarJuego() {
  document.getElementById("pantalla-inicio").style.display = "block";
  document.getElementById("pantalla-juego").style.display = "none";
  document.getElementById("pantalla-final").style.display = "none";
}
