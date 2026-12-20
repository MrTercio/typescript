"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const math_utils_1 = require("./math-utils");
const datos = [10, 20, 30, 40, 50, 100];
console.log("Datos originales:", datos);
console.log("Media:", (0, math_utils_1.calcularMedia)(datos));
console.log("Mediana:", (0, math_utils_1.calcularMediana)(datos));
console.log("Sin atípicos:", (0, math_utils_1.filtrarAtipicos)(datos, 50));
// Pruebas con un array vacío
const vacio = [];
console.log("Media vacía:", (0, math_utils_1.calcularMedia)(vacio));
console.log("Mediana vacía:", (0, math_utils_1.calcularMediana)(vacio));
console.log("Filtro vacío:", (0, math_utils_1.filtrarAtipicos)(vacio, 50));
