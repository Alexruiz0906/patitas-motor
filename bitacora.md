# Bitácora — patitas-motor

## Reto 1 — La consulta cero: el repositorio y el nodo

Cada atención es un objeto `{ fecha, motivo, veterinario, costo }` y va dentro de un `Nodo` (`dato` + `siguiente`).

Historial de Lola enlazado a mano:

```
cabeza
  |
  v
+---------------------+     +---------------------+     +---------------------+
| 02/02 Vacunación    |     | 15/03 Control peso  |     | 20/05 Limpieza dent.|
| Dra. Ríos  85.000   |     | Dr. Gómez  40.000   |     | Dra. Ríos 150.000   |
| siguiente  ---------+---->| siguiente  ---------+---->| siguiente: null     |
+---------------------+     +---------------------+     +---------------------+
```

El recorrido es `while (actual !== null)` y en cada vuelta `actual = actual.siguiente`. No uso índices ni arreglos. `node pruebas/nodos.js` imprime las 3 atenciones en orden y el total: **$275.000**.

### Perder un enlace
Si hago `cabeza.siguiente = null`:

```
cabeza
  |
  v
+-----------------+          +-----------------+     +-----------------+
| 02/02 Vacunación|          | 15/03 Control   |---->| 20/05 Limpieza  |---> null
| siguiente: null |          +-----------------+     +-----------------+
+-----------------+               (nadie apunta aquí)
```

El recorrido imprime solo la vacunación y para, porque después de la cabeza el `siguiente` es null y el while termina. Las otras dos atenciones siguen existiendo en memoria, pero nadie las apunta, entonces desde la cabeza ya no se pueden alcanzar (es lo de la "hoja que se saca de la carpeta"). Como no hay índices, la única forma de llegar a un nodo es siguiendo las flechas desde la cabeza. Si se rompe una, se pierde todo lo que viene después. Si no hubiera guardado la referencia en otra variable, JavaScript las borraría con el recolector de basura.

## Reto 2 — El historial clínico como lista enlazada

Dibujos antes de programar (qué referencias cambian). `*` = lo que cambia.

**agregarAlFinal(X)**

```
Vacía:        cabeza=null cola=null         →  cabeza* → [X] ← cola*            (las dos apuntan al nuevo)
Un nodo:      cabeza → [A] ← cola           →  cabeza → [A] → [X] ← cola*      (A.siguiente* = X, cola* = X)
Varios:       cabeza → [A] → [B] ← cola     →  cabeza → [A] → [B] → [X] ← cola* (B.siguiente* = X, cola* = X)
```

**agregarAlInicio(X)**

```
Vacía:        cabeza=null cola=null         →  cabeza* → [X] ← cola*            (cola también, porque es el único)
Un nodo:      cabeza → [A] ← cola           →  cabeza* → [X] → [A] ← cola      (X.siguiente = A, cabeza* = X)
Varios:       cabeza → [A] → [B] ← cola     →  cabeza* → [X] → [A] → [B] ← cola
```

En los dos, la lista vacía es el caso especial: hay que poner cabeza y cola. Con 1 o más nodos agregar al final solo toca la cola y agregar al inicio solo toca la cabeza. Siempre `tamanio++`.

`src/ListaEnlazada.js` tiene `cabeza`, `cola` y `tamanio`. `pruebas/lista.js` prueba los 6 casos del dibujo y después de cada uno revisa con `estadoValido` (en `pruebas/ayuda.js`):
- que `aArreglo()` tenga el orden esperado
- que la cabeza sea el primero y la cola el último con `siguiente === null`
- que `tamanio` sea igual a los nodos que cuento siguiendo las flechas

Todo OK. Con un solo elemento cabeza y cola son el mismo nodo.

Complejidad:

| método | tiempo | por qué |
|---|---|---|
| agregarAlFinal | O(1) | uso `this.cola`, no recorro (no tiene ciclos) |
| agregarAlInicio | O(1) | solo cambio la cabeza |
| recorrer(callback) | O(n) | pasa por cada nodo una vez |
| aArreglo | O(n) | usa recorrer; además O(n) de memoria por el arreglo |
| estaVacia, obtenerTamanio | O(1) | leo `tamanio`, no cuento nodos |

Sin la referencia a la cola, agregar al final sería O(n) porque habría que caminar hasta el último.

## Reto 3 — Corregir el historial sin romper la cadena

Métodos nuevos en `ListaEnlazada`:
- `buscar(condicion)`: devuelve el primer dato que cumple, o null.
- `insertarDespuesDe(condicion, dato)`: busca el nodo y engancha el nuevo después. Si el encontrado era la cola, la cola pasa a ser el nuevo. Devuelve true/false.
- `eliminar(condicion)`: recorre con `anterior` y `actual`, saca el primer nodo que cumple y devuelve su dato, o null.

Dibujos de eliminar (antes de programar):

**Eliminar la cabeza (A)**
```
antes:   cabeza → [A] → [B] → [C] ← cola
después: cabeza* → [B] → [C] ← cola          cabeza = A.siguiente
```

**Eliminar uno del medio (B)** (anterior = A)
```
antes:   cabeza → [A] → [B] → [C] ← cola
después: cabeza → [A] ─────→ [C] ← cola      A.siguiente* = B.siguiente
```

**Eliminar la cola (C)** (anterior = B)
```
antes:   cabeza → [A] → [B] → [C] ← cola
después: cabeza → [A] → [B] ← cola*          B.siguiente* = null, cola* = B
                         └→ null
```

Si se elimina el único nodo, pasa la cabeza y la cola a la vez: las dos quedan en null. Si no se encuentra nada no se toca la lista.

Pruebas (`node pruebas/correcciones.js`), todas OK y revisando cabeza, cola y tamanio después de cada una:
- eliminar en lista vacía → null, sigue vacía
- eliminar el único nodo → cabeza y cola null, tamanio 0
- eliminar la cabeza
- eliminar la cola → la nueva cola tiene siguiente null
- eliminar algo que no existe → null y la lista igual
- insertar después de la cola → la cola se actualiza
- además: eliminar del medio, insertar en medio, eliminar la cola y luego agregar al final (para ver que la cola quedó bien), y el caso de Lola con la vacunación duplicada y el control de peso olvidado.

`contarNodos` sigue las flechas desde la cabeza, así compruebo que no quedan nodos sueltos y que `tamanio` coincide.

Complejidad:

| método | tiempo |
|---|---|
| buscar | O(n), en el peor caso no está o es el último |
| insertarDespuesDe | O(n) para encontrar el nodo, enganchar es O(1) |
| eliminar | O(n) para encontrar el nodo, desenganchar es O(1) |
| eliminar la cabeza | O(1), se encuentra de una |

¿Por qué eliminar la cola necesita recorrer? Porque para sacar la cola tengo que cambiar el `siguiente` del penúltimo a null y volverlo la cola nueva. Pero los nodos solo apuntan hacia adelante: desde la cola no hay forma de volver al penúltimo. Tener `this.cola` me sirve para agregar al final, pero no para quitar, entonces toca caminar desde la cabeza hasta el penúltimo: O(n). Con una lista doblemente enlazada (cada nodo con `anterior`) sí sería O(1).

## Reto 4 — Patitas v0.1: historiales completos

- `src/RegistroClinico.js`: un `Map` donde la clave es el nombre de la mascota y el valor es su `ListaEnlazada`. `registrarAtencion(mascota, atencion)` crea el historial si no existe y agrega al final (O(1)).
- `src/datos.js` tiene la tabla de atenciones y `src/cargar.js` las mete al registro.
- `node src/reporte.js` muestra cada historial en orden, cuántas atenciones tiene, el costo total y la última vacunación.

Resultados: Lola $275.000, Toby $265.000, Mía $280.000. Mía no tiene vacunación → "sin registro".

Para la última vacunación agregué `buscarUltimo(condicion)` a la lista: es igual que `buscar` pero no para en la primera, recorre todo y se queda con la última que cumple. Así, si Toby se vacuna otra vez, sale la más reciente y no la primera. No uso índices, solo la condición `motivo incluye "vacuna"`.

### Lista enlazada vs arreglo

| operación | ListaEnlazada | Arreglo | por qué |
|---|---|---|---|
| agregar al final | O(1) | O(1) (push, amortizado) | la lista tiene `cola`; el arreglo escribe en la siguiente posición |
| agregar al inicio | O(1) | O(n) (unshift) | la lista solo cambia la cabeza; el arreglo corre todos los elementos un puesto |
| acceder a la atención k | O(n) | O(1) | la lista tiene que caminar k nodos desde la cabeza; el arreglo va directo a `arr[k]` |
| buscar | O(n) | O(n) | los dos revisan uno por uno |
| eliminar la primera | O(1) | O(n) (shift) | la lista mueve la cabeza; el arreglo corre todos hacia adelante |

La lista gana cuando se agrega o se quita al inicio (por ejemplo, digitalizar atenciones viejas desde papel), y el arreglo gana cuando hay que saltar a una posición. Para un historial que casi siempre se lee completo y se le agrega al final, las dos sirven, pero la lista no tiene que mover nada.
