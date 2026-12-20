import type { EstadoMatricula } from "./domain/types/universidad";
import { generarReporte } from "./domain/reporte";
import { apiEstudiantes, apiAsignaturas } from "./services/api-client";
// Matrícula activa
const matricula1: EstadoMatricula = {
    tipo: "ACTIVA",
    asignaturas: [
        { id: 1, nombre: "Programación", creditos: 6 },
        { id: 2, nombre: "Base de Datos", creditos: 4 }
    ]
};

// Matrícula suspendida
const matricula2: EstadoMatricula = {
    tipo: "SUSPENDIDA",
    motivo: "Falta de documentación"
};

// Matrícula finalizada
const matricula3: EstadoMatricula = {
    tipo: "FINALIZADA",
    notaMedia: 8.5
};

// Mostrar los reportes
console.log(generarReporte(matricula1));
console.log(generarReporte(matricula2));
console.log(generarReporte(matricula3));
// Función para probar las consultas a la API
async function probarAPI(): Promise<void> {

    console.log("\n--- CONSULTAS A LA API ---");

    // Consultar un estudiante existente
    const respuestaEstudiante =
        await apiEstudiantes.obtenerRecurso("/estudiantes/1");

    console.log("Consulta de estudiante:");
    console.log(respuestaEstudiante);

    // Consultar una asignatura existente
    const respuestaAsignatura =
        await apiAsignaturas.obtenerRecurso("/asignaturas/1");

    console.log("Consulta de asignatura:");
    console.log(respuestaAsignatura);

    // Consultar un estudiante inexistente
    const respuestaError =
        await apiEstudiantes.obtenerRecurso("/estudiantes/99");

    console.log("Consulta con error:");
    console.log(respuestaError);
}

// Ejecutar las pruebas
probarAPI().catch(console.error);