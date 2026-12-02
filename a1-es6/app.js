// 1. const y let
const materia = "Desarrollo Web 2";
let actividadesHechas = 0;
actividadesHechas = actividadesHechas + 1;

// 2. Arrow functions
const saludar = (nombre) => `Hola, ${nombre}`;
const promedio = (notas) => {
  const suma = notas.reduce((total, nota) => total + nota, 0);
  return suma / notas.length;
};

// 3. Destructuring de un objeto
const estudiante = {
  nombre: "Shelly",
  carrera: "Ingeniería de Sistemas",
  notas: [80, 90, 85],
};
const { nombre, carrera, notas } = estudiante;

// 4. Spread para unir dos arrays
const frontend = ["HTML", "CSS"];
const programacion = ["JavaScript", "Git"];
const tecnologias = [...frontend, ...programacion];

// 5. Resultados con template literals
console.log(saludar(nombre));
console.log(`Carrera: ${carrera}`);
console.log(`Materia: ${materia}`);
console.log(`Actividades hechas: ${actividadesHechas}`);
console.log(`Promedio: ${promedio(notas)}`);
console.log(`Tecnologías: ${tecnologias.join(", ")}`);
