// Ejercicio 1
{
  const procesarCalificaciones = () => {
    const raw = document.getElementById("calificacionesInput").value;
    const divResultado = document.getElementById("resultadoNotas");

    const notas = raw
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((num) => !Number.isNaN(num));

    if (notas.length === 0) {
      divResultado.textContent = "Ingresa al menos una calificacion valida separada por comas.";
      return;
    }

    const suma = notas.reduce((acc, nota) => acc + nota, 0);
    const promedio = suma / notas.length;
    const notaMasAlta = Math.max(...notas);

    divResultado.textContent = `Notas: [${notas.join(", ")}] | Promedio: ${promedio.toFixed(2)} | Nota mas alta: ${notaMasAlta}`;
  };

  document.getElementById("btnCalcularNotas").addEventListener("click", procesarCalificaciones);
}

// Ejercicio 2
{
  const generarClaveAcceso = () => {
    const user = document.getElementById("user").value.trim();
    const tempKey = document.getElementById("tempKey").value;
    const pResultado = document.getElementById("resultadoClave");

    const userMayus = user.toUpperCase();
    const keyInvertida = tempKey.split("").reverse().join("");
    const claveAcceso = `${userMayus}_${keyInvertida}`;

    pResultado.textContent = `Clave de acceso: ${claveAcceso}`;
  };

  document.getElementById("btnGenerarClave").addEventListener("click", generarClaveAcceso);
}

// Ejercicio 3
{
  const validarCampos = () => {
    const campoA = document.getElementById("campoA").value.trim();
    const campoB = document.getElementById("campoB").value;
    const divResultado = document.getElementById("resultadoValidacion");

    const validoA = campoA.length > 0;
    const validoB = campoB.length >= 8;

    if (validoA && validoB) {
      divResultado.textContent = "Validacion correcta: Campo A no esta vacio y Campo B tiene al menos 8 caracteres.";
    } else {
      const errores = [];
      if (!validoA) errores.push("Campo A esta vacio");
      if (!validoB) errores.push("Campo B debe tener al menos 8 caracteres");
      divResultado.textContent = `Validacion fallida: ${errores.join(" y ")}.`;
    }
  };

  document.getElementById("btnValidarCampos").addEventListener("click", validarCampos);
}

// Ejercicio 4
{
  const notificaciones = [];

  const renderizarNotificaciones = () => {
    const ul = document.getElementById("listaNotificaciones");
    ul.innerHTML = "";

    notificaciones.forEach((notif) => {
      const li = document.createElement("li");
      li.textContent = `[${notif.prioridad.toUpperCase()}] ${notif.mensaje}`;

      if (notif.prioridad === "alta") {
        li.classList.add("prioridad-alta");
      } else if (notif.prioridad === "media") {
        li.classList.add("prioridad-media");
      } else {
        li.classList.add("prioridad-baja");
      }

      ul.appendChild(li);
    });
  };

  const agregarNotificacion = () => {
    const mensaje = document.getElementById("mensaje").value.trim();
    const prioridad = document.getElementById("prioridad").value;

    if (!mensaje) return;

    notificaciones.push({ mensaje, prioridad });
    renderizarNotificaciones();
    document.getElementById("mensaje").value = "";
  };

  document.getElementById("btnAgregarNotif").addEventListener("click", agregarNotificacion);
}

// Ejercicio 5
{
  const resumirTexto = () => {
    const texto = document.getElementById("contenidoTextarea").value.trim();
    const limite = Number(document.getElementById("limiteInput").value);
    const divResultado = document.getElementById("resultadoResumen");

    const palabras = texto.length > 0 ? texto.split(/\s+/) : [];
    const totalPalabras = palabras.length;

    if (totalPalabras === 0) {
      divResultado.textContent = "Total de palabras: 0 | Resumen: (sin texto)";
      return;
    }

    const limiteValido = Number.isInteger(limite) && limite > 0 ? limite : totalPalabras;
    const resumen = palabras.slice(0, limiteValido).join(" ");

    divResultado.textContent = `Total de palabras: ${totalPalabras} | Resumen (${limiteValido} palabras): ${resumen}`;
  };

  document.getElementById("btnResumir").addEventListener("click", resumirTexto);
}

// Ejercicio 6
{
  const suscriptores = [{ email: "admin@dev.com", nombre: "Admin" }];

  const renderizarSuscriptores = () => {
    const ul = document.getElementById("listaSuscriptores");
    ul.innerHTML = "";

    suscriptores.forEach((sub) => {
      const li = document.createElement("li");
      li.textContent = sub.nombre ? `${sub.nombre} (${sub.email})` : sub.email;
      ul.appendChild(li);
    });
  };

  const registrarEmail = () => {
    const email = document.getElementById("emailInput").value.trim();
    const nombre = document.getElementById("nombreInput").value.trim();
    const divMensaje = document.getElementById("mensajeRegistro");

    if (!email) {
      divMensaje.textContent = "Error: debes ingresar un correo electronico.";
      return;
    }

    const existe = suscriptores.some(
      (sub) => sub.email.toLowerCase() === email.toLowerCase()
    );

    if (existe) {
      divMensaje.textContent = `Error: el correo "${email}" ya esta registrado.`;
      return;
    }

    suscriptores.push({ email, nombre });
    divMensaje.textContent = `Suscriptor "${email}" registrado con exito.`;
    renderizarSuscriptores();
    document.getElementById("emailInput").value = "";
    document.getElementById("nombreInput").value = "";
  };

  renderizarSuscriptores();
  document.getElementById("btnRegistrarEmail").addEventListener("click", registrarEmail);
}

// Ejercicio 7
{
  const generarEstructuraHtml = () => {
    const idValor = document.getElementById("elementId").value.trim() || "sin-id";
    const tagsRaw = document.getElementById("tags").value;
    const divResultado = document.getElementById("resultadoHtml");

    const clases = tagsRaw
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    const cadenaClases = clases.join(" ");
    const estructuraTexto = `<div id="${idValor}" class="${cadenaClases}">...</div>`;

    divResultado.textContent = `Estructura: ${estructuraTexto} | Clases Generadas: ${clases.join(", ")}`;
  };

  document.getElementById("btnGenerarHtml").addEventListener("click", generarEstructuraHtml);
}
