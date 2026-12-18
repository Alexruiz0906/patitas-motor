# patitas-motor

Motor del nuevo sistema de Patitas, una clínica veterinaria de barrio en Envigado. Las estructuras de datos están hechas desde cero en JavaScript (Node.js), sin librerías.

**Versión v0.1:** historiales clínicos de cada mascota guardados en listas enlazadas.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) 18 o superior.

```bash
node src/reporte.js           # historiales de Lola, Toby y Mía
node pruebas/nodos.js         # nodos enlazados a mano (reto 1)
node pruebas/lista.js         # pruebas de inserción
node pruebas/correcciones.js  # pruebas de buscar, insertar y eliminar
```

## Estructuras

| archivo | qué es |
|---|---|
| `src/Nodo.js` | un nodo: `dato` y `siguiente` |
| `src/ListaEnlazada.js` | lista con `cabeza`, `cola` y `tamanio`: agregar al inicio/final, recorrer, buscar, insertar después, eliminar |
| `src/RegistroClinico.js` | un historial (lista enlazada) por mascota, guardados en un `Map` |
| `src/datos.js`, `src/cargar.js` | atenciones digitalizadas y carga al registro |
| `src/reporte.js` | reporte de historiales |
| `bitacora.md` | dibujos, casos borde y complejidades |
