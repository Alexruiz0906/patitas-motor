# patitas-motor

Motor del nuevo sistema de Patitas, una clínica veterinaria de barrio en Envigado. Las estructuras de datos están hechas desde cero en JavaScript (Node.js), sin librerías.

**Versión v0.2:** historiales clínicos en listas enlazadas, sala de espera con colas (urgencias primero) y deshacer/rehacer con pilas, todo junto en una simulación de una mañana de atención.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) 18 o superior.

```bash
node src/simulacion.js        # simulación de la mañana del sábado (recepción + historiales + deshacer)
node src/reporte.js           # historiales de Lola, Toby y Mía
node pruebas/nodos.js         # nodos enlazados a mano (reto 1)
node pruebas/lista.js         # pruebas de inserción
node pruebas/correcciones.js  # pruebas de buscar, insertar y eliminar
node pruebas/cola.js          # pruebas de la cola
node pruebas/medir-cola.js    # cola con nodos vs arreglo con shift (100.000 turnos)
node pruebas/pila.js          # pruebas de la pila y del deshacer/rehacer
```

## Estructuras

| archivo | qué es |
|---|---|
| `src/Nodo.js` | un nodo: `dato` y `siguiente` |
| `src/ListaEnlazada.js` | lista con `cabeza`, `cola` y `tamanio`: agregar al inicio/final, recorrer, buscar, insertar después, eliminar |
| `src/Cola.js` | cola FIFO con nodos: encolar, desencolar, verFrente |
| `src/Pila.js` | pila LIFO con nodos: apilar, desapilar, verTope |
| `src/RegistroClinico.js` | un historial (lista enlazada) por mascota, guardados en un `Map` |
| `src/datos.js`, `src/cargar.js` | atenciones digitalizadas y carga al registro |
| `src/reporte.js` | reporte de historiales |
| `src/Recepcion.js` | dos colas: urgencias y generales |
| `src/Editor.js` | agregar/eliminar atenciones con deshacer y rehacer (dos pilas) |
| `src/manana.js`, `src/simulacion.js` | llegadas del sábado y simulación minuto a minuto |
| `bitacora.md` | dibujos, trazas, casos borde y complejidades |
