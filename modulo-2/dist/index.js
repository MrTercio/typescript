"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const reporte_1 = require("./domain/reporte");
const api_client_1 = require("./services/api-client");
// Matrícula activa
const matricula1 = {
    tipo: "ACTIVA",
    asignaturas: [
        { id: 1, nombre: "Programación", creditos: 6 },
        { id: 2, nombre: "Base de Datos", creditos: 4 }
    ]
};
// Matrícula suspendida
const matricula2 = {
    tipo: "SUSPENDIDA",
    motivo: "Falta de documentación"
};
// Matrícula finalizada
const matricula3 = {
    tipo: "FINALIZADA",
    notaMedia: 8.5
};
// Mostrar los reportes
console.log((0, reporte_1.generarReporte)(matricula1));
console.log((0, reporte_1.generarReporte)(matricula2));
console.log((0, reporte_1.generarReporte)(matricula3));
// Función para probar las consultas a la API
async function probarAPI() {
    console.log("\n--- CONSULTAS A LA API ---");
    // Consultar un estudiante existente
    const respuestaEstudiante = await api_client_1.apiEstudiantes.obtenerRecurso("/estudiantes/1");
    console.log("Consulta de estudiante:");
    console.log(respuestaEstudiante);
    // Consultar una asignatura existente
    const respuestaAsignatura = await api_client_1.apiAsignaturas.obtenerRecurso("/asignaturas/1");
    console.log("Consulta de asignatura:");
    console.log(respuestaAsignatura);
    // Consultar un estudiante inexistente
    const respuestaError = await api_client_1.apiEstudiantes.obtenerRecurso("/estudiantes/99");
    console.log("Consulta con error:");
    console.log(respuestaError);
}
// Ejecutar las pruebas
probarAPI().catch(console.error);
