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
