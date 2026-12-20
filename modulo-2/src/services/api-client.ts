import type {
    RespuestaAPI,
    Estudiante,
    Asignatura
} from "../domain/types/universidad";

// Simulación de una base de datos
const estudiante: Estudiante = {
    id: 1,
    nombre: "Matías",
    apellido: "Meneghin",
    correo: "matias@example.com"
};

const asignatura: Asignatura = {
    id: 1,
    nombre: "Programación",
    creditos: 6
};

// Clase genérica para simular consultas
export class ApiClient<R extends RespuestaAPI<unknown>> {

    constructor(private consultar: (ruta: string) => R) {}

    async obtenerRecurso<T extends RespuestaAPI<unknown>>(
        this: ApiClient<T>,
        endpoint: string
    ): Promise<T> {

        await new Promise<void>(
            resolve => setTimeout(resolve, 1000)
        );

        return this.consultar(endpoint);
    }
}

// Función para crear los servicios
function crearCliente<D>(registros: Record<string, D>) {

    return new ApiClient<RespuestaAPI<D | null>>(ruta => {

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
export const apiEstudiantes = crearCliente<Estudiante>({
    "/estudiantes/1": estudiante
});

export const apiAsignaturas = crearCliente<Asignatura>({
    "/asignaturas/1": asignatura
});