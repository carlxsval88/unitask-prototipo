// Selección de elementos principales
const vistas = document.querySelectorAll(".vista");
const botonesNavegacion = document.querySelectorAll("[data-vista]");
const botonTema = document.getElementById("cambiar-tema");
const formularioTarea = document.getElementById("formulario-tarea");
const mensajeExito = document.getElementById("mensaje-exito");
const fechaEntregaInput = document.getElementById("fecha-entrega");

// Establece como fecha mínima la fecha actual
const fechaActual = new Date().toISOString().split("T")[0];
fechaEntregaInput.setAttribute("min", fechaActual);

// Función para cambiar entre vistas
function mostrarVista(idVista) {
  vistas.forEach((vista) => {
    vista.classList.remove("activa");
  });

  const vistaSeleccionada = document.getElementById(idVista);

  if (vistaSeleccionada) {
    vistaSeleccionada.classList.add("activa");
  }

  // Actualiza el estado activo en el menú inferior
  const botonesMenu = document.querySelectorAll(".menu-inferior button");

  botonesMenu.forEach((boton) => {
    boton.classList.remove("activo");

    if (boton.dataset.vista === idVista) {
      boton.classList.add("activo");
    }
  });
}

// Eventos de navegación entre pantallas
botonesNavegacion.forEach((boton) => {
  boton.addEventListener("click", () => {
    const idVista = boton.dataset.vista;
    mostrarVista(idVista);
  });
});

// Cambiar entre modo claro y modo oscuro
botonTema.addEventListener("click", () => {
  document.body.classList.toggle("modo-oscuro");

  if (document.body.classList.contains("modo-oscuro")) {
  botonTema.textContent = "☀️ Modo claro";
  botonTema.setAttribute("aria-label", "Activar modo claro");
} else {
  botonTema.textContent = "🌙 Modo oscuro";
  botonTema.setAttribute("aria-label", "Activar modo oscuro");
}
});

// Función para mostrar errores de formulario
function mostrarError(campo, idError, mensaje) {
  const elementoError = document.getElementById(idError);

  campo.classList.add("error");
  campo.setAttribute("aria-invalid", "true");
  campo.setAttribute("aria-describedby", idError);
  elementoError.textContent = mensaje;
}

// Función para limpiar errores
function limpiarError(campo, idError) {
  const elementoError = document.getElementById(idError);

  campo.classList.remove("error");
  campo.setAttribute("aria-invalid", "false");
  campo.removeAttribute("aria-describedby");
  elementoError.textContent = "";
}

// Función para registrar una nueva tarea en pantalla
function agregarTarea(nombre, materia, fecha, prioridad) {
  const seccionTareas = document.querySelector('[aria-labelledby="titulo-tareas"]');
  const calendario = document.querySelector("#vista-calendario .contenido");

  const nuevaTarjeta = document.createElement("article");
  nuevaTarjeta.classList.add("tarjeta");

  if (prioridad === "Alta") {
    nuevaTarjeta.classList.add("tarea-alta");
  } else {
    nuevaTarjeta.classList.add("tarea-media");
  }

  nuevaTarjeta.innerHTML = `
    <h3>${nombre}</h3>
    <p><strong>Materia:</strong> ${materia}</p>
    <p><strong>Entrega:</strong> ${fecha}</p>
    <p><strong>Prioridad:</strong> ${prioridad}</p>
  `;

  seccionTareas.appendChild(nuevaTarjeta);

  const nuevaEntrega = document.createElement("article");
  nuevaEntrega.classList.add("tarjeta");

  if (prioridad === "Alta") {
    nuevaEntrega.classList.add("entrega-pendiente");
  } else {
    nuevaEntrega.classList.add("entrega-progreso");
  }

  nuevaEntrega.innerHTML = `
    <h2>${nombre}</h2>
    <p><strong>Fecha:</strong> ${fecha}</p>
    <p><strong>Estado:</strong> Pendiente</p>
  `;

  calendario.appendChild(nuevaEntrega);
}

// Validación del formulario
formularioTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombreTarea = document.getElementById("nombre-tarea");
  const materia = document.getElementById("materia");
  const fechaEntrega = document.getElementById("fecha-entrega");
  const prioridad = document.getElementById("prioridad");

  let formularioValido = true;

  // Validar nombre de tarea
  if (nombreTarea.value.trim() === "") {
    mostrarError(nombreTarea, "error-nombre", "Escribe el nombre de la tarea.");
    formularioValido = false;
  } else {
    limpiarError(nombreTarea, "error-nombre");
  }

  // Validar materia
  if (materia.value === "") {
    mostrarError(materia, "error-materia", "Selecciona una materia.");
    formularioValido = false;
  } else {
    limpiarError(materia, "error-materia");
  }

  // Validar fecha
  if (fechaEntrega.value === "") {
    mostrarError(fechaEntrega, "error-fecha", "Selecciona una fecha de entrega.");
    formularioValido = false;
  } else {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaSeleccionada = new Date(fechaEntrega.value + "T00:00:00");

    if (fechaSeleccionada < hoy) {
      mostrarError(
        fechaEntrega,
        "error-fecha",
        "La fecha de entrega no puede ser anterior a la fecha actual."
      );
      formularioValido = false;
    } else {
      limpiarError(fechaEntrega, "error-fecha");
    }
  }

  // Validar prioridad
  if (prioridad.value === "") {
    mostrarError(prioridad, "error-prioridad", "Selecciona una prioridad.");
    formularioValido = false;
  } else {
    limpiarError(prioridad, "error-prioridad");
  }

  // Si todo está correcto, guardar tarea
  if (formularioValido) {
    agregarTarea(
      nombreTarea.value.trim(),
      materia.value,
      fechaEntrega.value,
      prioridad.value
    );

    mensajeExito.textContent = "Tarea guardada correctamente.";

    formularioTarea.reset();

    setTimeout(() => {
      mensajeExito.textContent = "";
      mostrarVista("vista-dashboard");
    }, 1200);
  }
});