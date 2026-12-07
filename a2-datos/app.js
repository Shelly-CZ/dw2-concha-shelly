// 1. Array de 8 objetos (cursos), cada uno con 5 propiedades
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

// 2. filter: solo los cursos activos
const activos = cursos.filter((curso) => curso.activo);

// 3. map: transformar cada curso activo a un texto con su precio
const etiquetas = activos.map((curso) => `${curso.nombre} - Bs ${curso.precio}`);

// 4. reduce: sumar el precio de todos los cursos activos
const total = activos.reduce((suma, curso) => suma + curso.precio, 0);

// 5. localStorage: guardar con JSON.stringify y leer con JSON.parse
localStorage.setItem("cursos", JSON.stringify(cursos));
const guardados = JSON.parse(localStorage.getItem("cursos"));

// 6. Resultados con console.log
console.log(`Cursos en total: ${cursos.length}`);
console.log(`Cursos activos: ${activos.length}`);
console.log(etiquetas);
console.log(`Total de cursos activos: Bs ${total}`);
console.log("Texto guardado en localStorage:", localStorage.getItem("cursos"));
console.log("Leídos con JSON.parse:", guardados);
console.log(`Primer curso leído: ${guardados[0].nombre}`);
