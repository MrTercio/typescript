import type { EstadoMatricula } from "./types/universidad";

export function generarReporte(estado: EstadoMatricula): string {

    switch (estado.tipo) {

        case "ACTIVA":
            return `Matrícula activa. Asignaturas: ${
                estado.asignaturas.map(a => a.nombre).join(", ")
            }`;

        case "SUSPENDIDA":
            return `Matrícula suspendida. Motivo: ${estado.motivo}`;

        case "FINALIZADA":
            return `Matrícula finalizada. Nota media: ${estado.notaMedia}`;

        default:
            const estadoDesconocido: never = estado;
            throw new Error(
                `Estado de matrícula desconocido: ${JSON.stringify(estadoDesconocido)}`
            );
    }
}
