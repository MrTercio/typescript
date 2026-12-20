# Arquitectura y modelo de datos

## 1. Introducción

Este proyecto simula un sistema de gestión universitaria
utilizando TypeScript, aplicando tipado estricto, interfaces,
uniones discriminadas y genéricos.

## 2. Interfaces

Se utilizaron interfaces para representar dos entidades:

- Estudiante: contiene id, nombre, apellido y correo.
- Asignatura: contiene id, nombre y créditos.

Se eligieron interfaces porque permiten definir la estructura
de los objetos, facilitan su reutilización y permiten extender
sus propiedades en el futuro.

## 3. Uso de readonly

Los identificadores utilizan readonly para evitar que sean
modificados accidentalmente después de crear un objeto.

Esto permite mantener la identidad de cada entidad.

## 4. Uniones discriminadas

Se utilizó un type llamado EstadoMatricula para representar
tres posibles estados:

- ACTIVA: contiene las asignaturas cursadas.
- SUSPENDIDA: contiene el motivo de suspensión.
- FINALIZADA: contiene la nota media.

Se utilizó type porque permite unir diferentes interfaces
mediante el operador |.

La propiedad tipo permite distinguir cada estado y acceder
de forma segura a sus propiedades específicas.

## 5. Uso de genéricos

Se implementó la interfaz RespuestaAPI<T> para representar
respuestas de diferentes tipos de datos.

También se implementó la clase ApiClient<T>, que permite
reutilizar la lógica de consulta para estudiantes y asignaturas.

Los genéricos permiten reducir la duplicación de código
manteniendo la seguridad de tipos.

## 6. Programación asíncrona

Se utilizaron promesas, async, await y setTimeout para simular
el comportamiento de una consulta a una base de datos.

El tiempo de espera simulado es de un segundo por consulta.

## 7. Manejo de errores

Se implementaron dos códigos de respuesta:

- 200: recurso encontrado correctamente.
- 404: recurso no encontrado.

Cuando un recurso no existe, se devuelve null junto con
un mensaje de error descriptivo.

## 8. Conclusión

El uso de TypeScript permite detectar errores durante el
desarrollo, mejorar la organización del código y facilitar
el mantenimiento y la escalabilidad del sistema.