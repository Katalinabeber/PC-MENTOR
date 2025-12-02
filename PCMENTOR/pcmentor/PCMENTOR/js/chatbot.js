function enviarMensaje() {
  const input = document.getElementById("user-input");
  const mensaje = input.value.trim();
  if (!mensaje) return;

  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML += `<p><strong>Vos:</strong> ${mensaje}</p>`;

  const respuesta = obtenerRespuesta(mensaje);
  chatBox.innerHTML += `<p><strong>Bot:</strong> ${respuesta}</p>`;
  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = "";
}

function obtenerRespuesta(mensaje) {
  mensaje = mensaje.toLowerCase();

  if (mensaje.includes("gpu") || mensaje.includes("tarjeta gráfica") || mensaje.includes("tarjeta grafica")) {
    return `La GPU procesa los gráficos y ayuda con tareas visuales o de inteligencia artificial.<br>
    ¿Querés conocer más sobre esto? <a href="GPU.html" class="chat-link">Ir a sección GPU</a>`;
  }

  if (mensaje.includes("ram") || mensaje.includes("memoria")) {
    return `La memoria RAM guarda temporalmente los datos que tu PC usa mientras está encendida.<br>
    ¿Querés conocer más sobre esto? <a href="ram.html" class="chat-link">Ir a sección RAM</a>`;
  }

  if (mensaje.includes("almacenamiento") || mensaje.includes("disco") || mensaje.includes("ssd") || mensaje.includes("hdd")) {
    return `El almacenamiento guarda permanentemente tus datos en HDD o SSD.<br>
    ¿Querés conocer más sobre esto? <a href="almacenamiento.html" class="chat-link">Ir a sección Almacenamiento</a>`;
  }

  if (mensaje.includes("gabinete") || mensaje.includes("carcasa")) {
    return `El gabinete es la carcasa que aloja y protege todos los componentes.<br>
    ¿Querés conocer más sobre esto? <a href="gabinete.html" class="chat-link">Ir a sección Gabinete</a>`;
  }

  if (mensaje.includes("placa") || mensaje.includes("motherboard")) {
    return `La placa base conecta todos los componentes entre sí.<br>
    ¿Querés conocer más sobre esto? <a href="placa.html" class="chat-link">Ir a sección Placa Base</a>`;
  }

  if (mensaje.includes("fuente") || mensaje.includes("alimentacion") || mensaje.includes("alimentación")) {
    return `La fuente de alimentación convierte la corriente eléctrica para los componentes.<br>
    ¿Querés conocer más sobre esto? <a href="fuente.html" class="chat-link">Ir a sección Fuente</a>`;
  }

  if (mensaje.includes("hola") || mensaje.includes("buenos") || mensaje.includes("buenas")) {
    return "¡Hola! Soy el asistente de PC Mentor 😊 ¿Sobre qué componente querés aprender?";
  }

  if (mensaje.includes("chau") || mensaje.includes("adios") || mensaje.includes("nos vemos")) {
    return "¡Adios!";
  }

  if (mensaje.includes("ayuda") || mensaje.includes("help")) {
    return "Puedo ayudarte con información sobre: GPU, RAM, Almacenamiento, Fuente, Gabinete y Placa Base. ¿Sobre cuál querés saber más?";
  }

  return "No estoy seguro de eso 🤔, pero podés revisar las secciones del sitio arriba.";
}

document.addEventListener("DOMContentLoaded", () => {
  const chatToggle = document.getElementById("chat-toggle");
  const chatContainer = document.querySelector(".chatbot-container");

  if (chatToggle && chatContainer) {
    chatToggle.addEventListener("click", () => {
      chatContainer.classList.toggle("hidden");
    });
  }

  const userInput = document.getElementById("user-input");
  if (userInput) {
    userInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        enviarMensaje();
      }
    });
  }
});