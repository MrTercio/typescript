import {
    calcularMedia,
    calcularMediana,
    filtrarAtipicos
} from "./math-utils";

const datos: number[] = [10, 20, 30, 40, 50, 100];

console.log("Datos originales:", datos);
console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Sin atípicos:", filtrarAtipicos(datos, 50));

// Pruebas con un array vacío
const vacio: number[] = [];

console.log("Media vacía:", calcularMedia(vacio));
console.log("Mediana vacía:", calcularMediana(vacio));
console.log("Filtro vacío:", filtrarAtipicos(vacio, 50));
