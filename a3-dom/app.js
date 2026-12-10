// 1. Array de la Actividad 02 (8 cursos)
const cursos = [
  { id: 1, nombre: "HTML básico", categoria: "Web", precio: 100, activo: true },
  { id: 2, nombre: "CSS moderno", categoria: "Web", precio: 120, activo: true },
  { id: 3, nombre: "JavaScript ES6", categoria: "Programación", precio: 200, activo: true },
  { id: 4, nombre: "Git y GitHub", categoria: "Herramientas", precio: 80, activo: false },
  { id: 5, nombre: "Python inicial", categoria: "Programación", precio: 180, activo: true },
  { id: 6, nombre: "Bases de datos", categoria: "Datos", precio: 220, activo: false },
  { id: 7, nombre: "Diseño UX", categoria: "Diseño", precio: 150, activo: true },
  { id: 8, nombre: "React inicial", categoria: "Web", precio: 250, activo: true },
];

// 2. Buscar en la página los elementos que vamos a usar
const contenedor = document.getElementById("tarjetas");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");
const buscador = document.getElementById("buscador");
const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoCategoria = document.getElementById("categoria");
const campoPrecio = document.getElementById("precio");
const mensaje = document.getElementById("mensaje");

// 3. Convertir cada curso en una tarjeta con map y mostrarlas
const mostrarTarjetas = (lista) => {
  const tarjetas = lista.map((curso) => `
    <article class="card ${curso.activo ? "" : "inactivo"}">
      <span class="estrellitas">✦ ✦</span>
      <div class="cara">🐱</div>
      <h3>${curso.nombre}</h3>
      <p class="categoria">🐾 ${curso.categoria}</p>
      <p class="precio">Bs ${curso.precio}</p>
      <span class="estado">${curso.activo ? "ACTIVO" : "INACTIVO"}</span>
    </article>
  `);
  contenedor.innerHTML = tarjetas.join("");

  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="sin-resultados">😿 No se encontraron cursos</p>`;
  }
};

// 4. Flechas del carrusel: mueven la pista hacia los lados
botonAnterior.addEventListener("click", () => {
  contenedor.scrollBy({ left: -280, behavior: "smooth" });
});
botonSiguiente.addEventListener("click", () => {
  contenedor.scrollBy({ left: 280, behavior: "smooth" });
});

// 5. Buscador: se activa cada vez que escribes una letra (evento input)
buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase().trim();

  const filtrados = cursos.filter((curso) =>
    curso.nombre.toLowerCase().includes(texto) ||
    curso.categoria.toLowerCase().includes(texto)
  );

  mostrarTarjetas(filtrados);
});

// 6. Formulario: valida los campos y agrega una tarjeta sin recargar la página
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que la página se recargue

  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value.trim();
  const precio = Number(campoPrecio.value);

  // Marcar en rojo los campos vacíos
  campoNombre.classList.toggle("invalido", nombre === "");
  campoCategoria.classList.toggle("invalido", categoria === "");
  campoPrecio.classList.toggle("invalido", campoPrecio.value === "");

  if (nombre === "" || categoria === "" || campoPrecio.value === "") {
    mensaje.className = "error";
    mensaje.textContent = "⚠️ Completa todos los campos antes de agregar el curso.";
    return; // se detiene aquí: no agrega nada
  }

  if (precio <= 0) {
    campoPrecio.classList.add("invalido");
    mensaje.className = "error";
    mensaje.textContent = "⚠️ El precio debe ser mayor que 0.";
    return;
  }

  // Todo correcto: crear el curso nuevo y agregarlo al array
  const nuevoCurso = {
    id: cursos.length + 1,
    nombre: nombre,
    categoria: categoria,
    precio: precio,
    activo: true,
  };
  cursos.push(nuevoCurso);

  formulario.reset();
  buscador.value = "";
  mostrarTarjetas(cursos);
  contenedor.scrollTo({ left: contenedor.scrollWidth, behavior: "smooth" });

  mensaje.className = "error ok";
  mensaje.textContent = `✦ ¡Curso "${nuevoCurso.nombre}" agregado!`;
});

// 7. Al escribir en un campo, quitar el borde rojo
[campoNombre, campoCategoria, campoPrecio].forEach((campo) => {
  campo.addEventListener("input", () => campo.classList.remove("invalido"));
});

// 8. Mostrar todos los cursos al abrir la página
mostrarTarjetas(cursos);
