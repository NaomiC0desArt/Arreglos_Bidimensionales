/*Promedio de estudiantes
Una escuela registra las calificaciones de 4 estudiantes en 3 asignaturas.

Calcula el promedio de cada estudiante

Calcula el promedio de cada asignatura */

let calificaciones_Estudiantes = [
  [90, 95, 88],
  [76, 80, 82],
  [80, 86, 100],
  [81, 82, 75],
];

//calc promedio estudiantes
for (let i = 0; i < calificaciones_Estudiantes.length; i++) {
  let sum = 0;

  for (let j = 0; j < calificaciones_Estudiantes[i].length; j++) {
    sum += calificaciones_Estudiantes[i][j];
  }

  let promedio = (sum / calificaciones_Estudiantes[i].length).toFixed(2);
  console.log(`Promedio del estudiante No. ${i + 1}: ${promedio}`);
}

//calc promedio por asignatura
for (let j = 0; j < calificaciones_Estudiantes[0].length; j++) {
  let sum = 0;
  for (let i = 0; i < calificaciones_Estudiantes.length; i++) {
    sum += calificaciones_Estudiantes[i][j];
  }
  let promedio = (sum / calificaciones_Estudiantes.length).toFixed(2);
  console.log(`Promedio asignatura No. ${j + 1}: ${promedio}`);
}
