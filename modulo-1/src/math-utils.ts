// Calcula la media aritmética
export function calcularMedia(array: number[]): number | null {
    if (array.length === 0) {
        return null;
    }

    const suma = array.reduce((acumulador, numero) => {
        return acumulador + numero;
    }, 0);

    return suma / array.length;
}

// Calcula la mediana
export function calcularMediana(array: number[]): number | null {
    if (array.length === 0) {
        return null;
    }

    const ordenado = [...array].sort((a, b) => a - b);
    const mitad = Math.floor(ordenado.length / 2);

    if (ordenado.length % 2 === 0) {
        return (ordenado[mitad - 1] + ordenado[mitad]) / 2;
    }

    return ordenado[mitad];
}

// Filtra los valores que superan el límite
export function filtrarAtipicos(array: number[], limite: number): number[] {
    return array.filter(numero => numero <= limite);
}