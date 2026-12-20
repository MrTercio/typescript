"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiAsignaturas = exports.apiEstudiantes = exports.ApiClient = void 0;
// Simulación de una base de datos
const estudiante = {
    id: 1,
    nombre: "Matías",
    apellido: "Meneghin",
    correo: "matias@example.com"
};
const asignatura = {
    id: 1,
    nombre: "Programación",
    creditos: 6
};
// Clase genérica para simular consultas
class ApiClient {
    consultar;
    constructor(consultar) {
        this.consultar = consultar;
    }
    async obtenerRecurso(endpoint) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return this.consultar(endpoint);
    }
}
exports.ApiClient = ApiClient;
// Función para crear los servicios
function crearCliente(registros) {
    return new ApiClient(ruta => {
        if (Object.hasOwn(registros, ruta)) {
            return {
                codigoEstado: 200,
                exito: true,
                datos: registros[ruta]
            };
        }
        return {
            codigoEstado: 404,
            exito: false,
            datos: null,
            errores: ["Recurso no encontrado"]
        };
    });
}
// Creación de los servicios
exports.apiEstudiantes = crearCliente({
    "/estudiantes/1": estudiante
});
exports.apiAsignaturas = crearCliente({
    "/asignaturas/1": asignatura
});
