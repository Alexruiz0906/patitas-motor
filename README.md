# Patitas · Motor v1.0

Núcleo del nuevo sistema de **Patitas**, una clínica veterinaria de barrio en Envigado que atiende perros y gatos. Maneja los historiales clínicos, la sala de espera con urgencias, la corrección de errores con deshacer/rehacer y el catálogo de servicios con sus paquetes.

Todas las estructuras de datos (lista enlazada, cola y pila) están hechas desde cero en JavaScript, sin librerías.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) 18 o superior. No hay que instalar nada más.

```bash
git clone https://github.com/Alexruiz0906/patitas-motor.git
cd patitas-motor
node demo.js            # demostración completa (5 secciones)
node pruebas/todo.js    # todas las pruebas, cada una dice OK o FALLA
```

Otros comandos:

```bash
node src/simulacion.js        # solo la mañana del sábado
node src/reporte.js           # solo los historiales de Lola, Toby y Mía
node pruebas/medir-cola.js    # cola con nodos vs arreglo con shift (100.000 turnos)
node pruebas/recursion.js     # versiones recursivas de la lista y el desbordamiento con 100.000 nodos
```

También están las pruebas de cada reto: `nodos.js`, `lista.js`, `correcciones.js`, `cola.js`, `pila.js`, `catalogo.js`, `busquedas.js` (en `pruebas/`).

## Qué muestra la demostración

1. **Catálogo de servicios** con su jerarquía, número de servicios y niveles.
2. **Mañana del sábado**: 7 mascotas llegan, las urgencias pasan primero, con la hora de atención y la espera de cada una y los promedios.
3. **Correcciones**: una atención registrada en la mascota equivocada se arregla con deshacer, y un borrado por error se deshace y rehace.
4. **Historiales finales** de todas las mascotas.
5. **Búsqueda de un servicio** con su ruta en el catálogo y el precio del paquete de su categoría.

## Estructuras y su uso en Patitas

| estructura | principio | para qué se usa |
|---|---|---|
| `Nodo` | - | la pieza de las otras tres: un dato y una referencia al siguiente |
| `ListaEnlazada` | secuencial | el historial clínico de cada mascota, en orden de fecha |
| `Cola` | FIFO (el primero que llega sale primero) | la sala de espera |
| `Pila` | LIFO (el último que entra sale primero) | deshacer y rehacer |
| `RegistroClinico` | Map nombre → lista | un historial por mascota |
| `Recepcion` | dos colas | urgencias antes que generales, cada una en orden de llegada |
| `Editor` | dos pilas | guarda cada acción para revertirla o volverla a aplicar |
| `catalogo` | árbol (categorías dentro de categorías) | servicios, rutas y paquetes con funciones recursivas |

## Complejidad

n = elementos de la estructura (atenciones, turnos, acciones o servicios del catálogo).

| estructura | operación | tiempo | memoria extra |
|---|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) | O(1) |
| | obtenerTamanio, estaVacia | O(1) | O(1) |
| | recorrer, aArreglo | O(n) | O(1) / O(n) |
| | buscar, buscarUltimo | O(n) | O(1) |
| | insertarDespuesDe, eliminar | O(n) (buscar) + O(1) (enganchar) | O(1) |
| | tamanioRecursivo, costoTotalRecursivo, buscarRecursivo | O(n) | O(n) pila de llamadas |
| | imprimirAlReves (recursiva) | O(n) | O(n) pila de llamadas |
| Cola | encolar, desencolar, verFrente, tamanio | O(1) | O(1) |
| Pila | apilar, desapilar, verTope, tamanio | O(1) | O(1) |
| RegistroClinico | registrarAtencion, obtenerHistorial | O(1) | O(1) |
| | costoTotal | O(n) | O(1) |
| Recepcion | registrarLlegada, llamarSiguiente | O(1) | O(1) |
| Editor | agregar | O(1) | O(1) |
| | eliminar | O(n) | O(1) |
| | deshacer / rehacer | O(1) si fue agregar al final, O(n) si hay que buscar en la lista | O(1) |
| catalogo | contarServicios, listarCatalogo, profundidad, sumarServicios, precioPaquete | O(n) | O(profundidad) pila de llamadas |
| | buscarServicio, rutaDeServicio | O(n), para apenas lo encuentra | O(profundidad) |
| | serviciosEnRango | O(n) | O(n) en el peor caso (el resultado) |

## Estructura del proyecto

```
demo.js                  demostración final
src/
  estructuras/           Nodo, ListaEnlazada, Cola, Pila
  dominio/               RegistroClinico, Recepcion, Editor, catalogo
  datos/                 atenciones.js (historiales), manana.js (llegadas del sábado), cargar.js
  reporte.js             reporte de historiales
  simulacion.js          simulación de la mañana
pruebas/                 pruebas de cada reto y todo.js
bitacora.md              dibujos, trazas, decisiones y complejidades de cada reto
```
