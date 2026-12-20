// Interfaz que representa a un estudiante
export interface Estudiante {
    readonly id: number;
    nombre: string;
    apellido: string;
    correo: string;
}

// Interfaz que representa a una asignatura
export interface Asignatura {
    readonly id: number;
    nombre: string;
    creditos: number;
}
// Matrícula activa
export interface MatriculaActiva {
    tipo: "ACTIVA";
    asignaturas: Asignatura[];
}

// Matrícula suspendida
export interface MatriculaSuspendida {
    tipo: "SUSPENDIDA";
    motivo: string;
}

// Matrícula finalizada
export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number;
}

// Unión discriminada
export type EstadoMatricula =
    | MatriculaActiva
    | MatriculaSuspendida
    | MatriculaFinalizada;
    // Interfaz genérica para respuestas de una API
export interface RespuestaAPI<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T;
    errores?: string[];
}
    // Interfaz genérica para respuestas de una API
export interface RespuestaAPI<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T;
    errores?: string[];
}