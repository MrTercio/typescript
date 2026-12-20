"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarReporte = generarReporte;
function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula activa. Asignaturas: ${estado.asignaturas.map(a => a.nombre).join(", ")}`;
        case "SUSPENDIDA":
            return `Matrícula suspendida. Motivo: ${estado.motivo}`;
        case "FINALIZADA":
            return `Matrícula finalizada. Nota media: ${estado.notaMedia}`;
    }
}
