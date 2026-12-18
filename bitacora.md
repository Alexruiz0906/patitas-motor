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

## Reto 5 — La sala de espera: una cola de turnos

Dibujo: encolar Lola, Toby y Mía, y desencolar una vez.

```
encolar Lola:   frente → [Lola] ← final
encolar Toby:   frente → [Lola] → [Toby] ← final
encolar Mía:    frente → [Lola] → [Toby] → [Mía] ← final
desencolar:     frente → [Toby] → [Mía] ← final        (sale Lola, frente = frente.siguiente)
```

Se entra por el `final` y se sale por el `frente`, así el primero que llega es el primero que sale (FIFO). Si al desencolar el frente queda null, también pongo el final en null, si no quedaría apuntando a un nodo que ya salió.

`src/Cola.js` usa la misma clase `Nodo` del reto 1: `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio`. Ninguna tiene ciclos.

Pruebas (`node pruebas/cola.js`) con 5 turnos `{ mascota, tutor, horaLlegada, motivo }`: salen Lola, Toby, Mía, Max, Kira, en el mismo orden que llegaron. Desencolar una cola vacía devuelve null y deja frente y final en null. Todo OK.

### Cola vs arreglo con push/shift
`node pruebas/medir-cola.js`, encolar y desencolar 100.000 turnos:

| implementación | tiempo |
|---|---:|
| Cola con nodos | ~36 ms |
| Arreglo con push + shift | ~538 ms |

El arreglo es como 15 veces más lento. Las dos dan el mismo orden (lo revisa el script).

| operación | Cola (nodos) | Arreglo |
|---|---|---|
| encolar | O(1): engancho al final | O(1): push |
| desencolar | O(1): muevo el frente | O(n): shift corre todos los elementos un puesto adelante |
| verFrente | O(1) | O(1): arr[0] |
| tamanio | O(1): contador | O(1): length |

La diferencia está en `shift()`: el arreglo guarda los elementos en posiciones seguidas, y al sacar el primero tiene que reacomodar todos los demás para que el nuevo primero quede en la posición 0. Con 100.000 turnos eso es muchísimo movimiento. En la cola con nodos nadie se mueve, solo cambia a quién apunta `frente`.

## Reto 6 — Urgencias primero

`src/Recepcion.js` tiene dos `Cola`: `urgencias` y `generales`. `registrarLlegada(turno)` mete el turno en la que le toca según `tipo`, y `llamarSiguiente()` saca de urgencias si hay alguien; si no, de generales; si no hay nadie, devuelve null. Como cada una es una cola, dentro de cada tipo se respeta el orden de llegada.

### Cálculo a mano (antes de programar)
Un consultorio, 20 min por atención. Paso las horas a minutos desde las 8:00: Toby 0, Max 5, Luna 10 (U), Simón 20, Kira 25 (U), Nala 40, Rocky 60 (U).

| hora libre | ¿quién está esperando? | atiendo | espera |
|---|---|---|---:|
| 8:00 | Toby | Toby (solo él llegó) | 0 |
| 8:20 | Max, Luna(U), Simón | Luna, es urgencia | 8:20 - 8:10 = 10 |
| 8:40 | Max, Simón, Kira(U), Nala | Kira, urgencia | 8:40 - 8:25 = 15 |
| 9:00 | Max, Simón, Nala, Rocky(U) | Rocky, llega justo a las 9:00 y es urgencia | 0 |
| 9:20 | Max, Simón, Nala | Max (llegó primero de los generales) | 9:20 - 8:05 = 75 |
| 9:40 | Simón, Nala | Simón | 9:40 - 8:20 = 80 |
| 10:00 | Nala | Nala | 10:00 - 8:40 = 80 |

Orden: Toby, Luna, Kira, Rocky, Max, Simón, Nala.
Promedio urgencias: (10 + 15 + 0) / 3 = 8.33 min. Promedio generales: (0 + 75 + 80 + 80) / 4 = 58.75 min.

Lo que más pensé fue lo de Rocky: llega a las 9:00 justo cuando se libera el consultorio. Decidí que en cada minuto primero se registran las llegadas y después se llama al siguiente, entonces Rocky ya está en la sala y pasa antes que Max. Toby se atiende primero aunque es general porque a las 8:00 no había nadie más (solo se atiende a quien ya llegó).

### Simulación
`src/simulacion.js` recorre el tiempo minuto a minuto: registra las llegadas de ese minuto y, si el consultorio está libre (`t >= libreEn`) y hay alguien, llama al siguiente y marca el consultorio ocupado 20 minutos. Para cada mascota muestra llegada, hora de atención y espera, y los dos promedios con acumuladores.

El resultado del programa **coincide con el cálculo a mano** (el script lo compara y dice OK). Revisando la tabla:
- nadie se atiende antes de llegar (todas las esperas son ≥ 0)
- Max, Simón y Nala esperan mientras hay urgencias en la sala
- Luna → Kira → Rocky y Toby → Max → Simón → Nala van en orden de llegada

Las urgencias esperan en promedio 8 min y las generales casi 1 hora: la política funciona para las urgencias, pero con un solo consultorio los generales se quedan mucho rato.

## Reto 7 — Deshacer y rehacer: la pila

`src/Pila.js`: `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`, todas O(1). La hice **con nodos** y no con arreglo:
- ya tenía `Nodo` y así las tres estructuras (lista, cola, pila) usan la misma pieza
- apilar es poner un nodo nuevo adelante del tope y desapilar es mover el tope al siguiente, nunca hay que mover nada
- con un arreglo también saldría O(1) usando push/pop (no shift), así que las dos opciones servían. Elegí nodos por lo de reutilizar y para no depender de cómo el arreglo crece por dentro.

`src/Editor.js` envuelve al `RegistroClinico` y tiene dos pilas: `pilaDeshacer` y `pilaRehacer`. Cada acción se guarda como un objeto:
- `{ tipo: "agregar", mascota, dato }` → para revertirla elimino ese mismo dato
- `{ tipo: "eliminar", mascota, dato, anterior }` → para revertirla lo vuelvo a meter después de `anterior` (o al inicio si `anterior` es null). Así vuelve a su posición, no al final.

Al deshacer la acción pasa a la pila de rehacer, y al rehacer vuelve a la de deshacer. Cualquier acción nueva (`agregar` o `eliminar`) vacía la pila de rehacer.

### Traza de la secuencia (`node pruebas/pila.js`)
Pilas escritas de abajo hacia el tope. `+A` = agregó A, `-A` = eliminó A.

| paso | historial | pila deshacer | pila rehacer |
|---|---|---|---|
| 1. agregar A | A | +A | - |
| 2. agregar B | A B | +A +B | - |
| 3. eliminar A | B | +A +B -A | - |
| 4. deshacer | A B | +A +B | -A |
| 5. deshacer | A | +A | -A +B |
| 6. rehacer | A B | +A +B | -A |
| 7. agregar C | A B C | +A +B +C | - (se vació) |
| 8. rehacer | A B C | +A +B +C | - |

- En el paso 4 se deshace "eliminar A" y A vuelve al inicio, que es donde estaba (su `anterior` era null).
- En el paso 7 la pila de rehacer tenía `-A`, pero como agregar C es una acción nueva se vacía. Por eso el rehacer del paso 8 no hace nada y devuelve null.

Otras pruebas, todas OK:
- deshacer y rehacer con las pilas vacías devuelven null sin error
- en el historial de Lola, eliminar el control de peso (que está en el medio) y deshacer lo deja otra vez entre la vacunación y la limpieza
- eliminar algo que no existe no guarda ninguna acción

## Reto 8 — Patitas v0.2: la recepción completa

`node src/simulacion.js` ahora hace todo junto:
- carga los historiales de Lola, Toby y Mía
- simula la mañana con la `Recepcion` (urgencias primero)
- cada atención se registra en el historial de su mascota con `editor.agregar(...)`, con hora, motivo, veterinario y costo del sábado
- con Kira la recepcionista se equivoca y la registra en Luna. Se detecta porque la última acción de la pila de deshacer es de una mascota distinta a la del turno, entonces se hace `deshacer()` (se quita de Luna) y se registra en Kira
- al final muestra el reporte de atención (orden, horas, esperas y promedios) y el historial de las 7 mascotas atendidas

Resultado: las 7 atenciones quedan en el historial correcto. Toby queda con 4 (sus 3 de antes + la del sábado) y Luna solo con la intoxicación.

Validación: al final se llama al siguiente con la sala vacía y sale "No hay mascotas esperando en la sala." en vez de un error (`llamarSiguiente` devuelve null y la simulación revisa eso).

### Estructuras del motor

| estructura | principio | uso en Patitas | operaciones principales |
|---|---|---|---|
| Nodo | - | pieza de la lista, la cola y la pila | crear O(1) |
| ListaEnlazada | secuencial | historial clínico de cada mascota | agregarAlFinal O(1), agregarAlInicio O(1), recorrer O(n), buscar O(n), insertarDespuesDe O(n), eliminar O(n) |
| Cola | FIFO | sala de espera (generales y urgencias) | encolar O(1), desencolar O(1), verFrente O(1) |
| Pila | LIFO | deshacer y rehacer | apilar O(1), desapilar O(1), verTope O(1) |
| RegistroClinico (Map + listas) | por clave | un historial por mascota | registrarAtencion O(1), obtenerHistorial O(1), costoTotal O(n) |
| Recepcion (2 colas) | FIFO con prioridad | urgencias antes que generales | registrarLlegada O(1), llamarSiguiente O(1) |
| Editor (2 pilas) | LIFO | corregir errores de registro | agregar O(1), eliminar O(n), deshacer/rehacer O(1) si fue agregar, O(n) si fue eliminar (hay que buscar en la lista) |

## Reto 9 — El catálogo de servicios anidado

El catálogo está en `src/catalogo.js`. Cada categoría tiene `nombre`, `servicios` y `subcategorias`, y cada subcategoría tiene la misma forma, por eso sirve la recursión: para resolver una categoría resuelvo sus subcategorías con la misma función.

Diseño antes de programar:

| función | caso base | reducción | combinación |
|---|---|---|---|
| contarServicios(cat) | sin subcategorías: devuelve solo `cat.servicios.length` (el for no da vueltas) | llamar con cada subcategoría | servicios propios + suma de lo que devuelve cada subcategoría |
| listarCatalogo(cat, nivel) | sin subcategorías: imprime el nombre y sus servicios y termina | llamar con cada subcategoría y `nivel + 1` | no devuelve nada, cada llamada imprime su parte en orden (primero la categoría, después sus hijas) |
| profundidad(cat) | sin subcategorías: devuelve 1 | llamar con cada subcategoría | 1 + la mayor profundidad de las subcategorías |

El caso base es implícito: cuando `subcategorias` está vacío, el `for...of` no hace llamadas y la recursión se corta sola.

Resultados (`node pruebas/catalogo.js`, todo OK):
- `contarServicios(catalogo)` = **9**
- `profundidad(catalogo)` = **3** (Patitas → Consultas → Especializada, o Patitas → Cirugías → Esterilización)
- `listarCatalogo` imprime con 2 espacios por nivel (`"  ".repeat(nivel)`), los servicios un nivel más adentro que su categoría y con precio

Agregué "Oftalmología" (con "Examen de ojos" de $95.000) dentro de Especializada en una copia del catálogo, sin cambiar nada del código: ahora da **10** servicios, profundidad **4** y la lista la muestra en su lugar con más sangría. No hay ciclos anidados de profundidad fija; si mañana hay 10 niveles funciona igual.

### Traza de la pila de llamadas: contarServicios(Cirugías)

```
contarServicios(Cirugías)                  total = 0 servicios propios
│  └─ llama contarServicios(Esterilización)      ← pila: [Cirugías, Esterilización]
│        total = 2 (Gata, Perra), sin subcategorías → devuelve 2
│     (vuelve a Cirugías) total = 0 + 2 = 2
│  └─ llama contarServicios(Limpieza dental)     ← pila: [Cirugías, Limpieza dental]
│        total = 1 (Con anestesia), sin subcategorías → devuelve 1
│     (vuelve a Cirugías) total = 2 + 1 = 3
└─ devuelve 3                                    ← pila: []
```

La pila llega como máximo a 2 llamadas (Cirugías + una hija), porque la profundidad de Cirugías es 2.

## Reto 10 — Buscar en profundidad: rutas y paquetes

Funciones nuevas en `src/catalogo.js` (pruebas en `node pruebas/busquedas.js`, todo OK):

| función | caso base | reducción | combinación |
|---|---|---|---|
| buscarServicio(cat, nombre) | el servicio está en `cat.servicios` → lo devuelvo; sin subcategorías y no está → null | buscar en cada subcategoría | la primera que devuelva algo distinto de null, lo devuelvo de una (retorno temprano) |
| rutaDeServicio(cat, nombre) | el servicio está aquí → `[cat.nombre, servicio]` | buscar la ruta en cada subcategoría | si una hija devuelve ruta, le pongo adelante el nombre de esta categoría |
| sumarServicios(cat) (auxiliar) | sin subcategorías → suma de sus precios | sumar cada subcategoría | precios propios + sumas de las hijas |
| precioPaquete(cat) | - (no es recursiva) | usa sumarServicios | total × 0.9, una sola vez |
| serviciosEnRango(cat, min, max) | sin subcategorías → los suyos que están en el rango | buscar en cada subcategoría | los suyos + los de todas las hijas |

Pruebas con uno del primer nivel, el más profundo y uno que no existe:
- buscarServicio: "Consulta general" → $60.000, "Gata" → $280.000, "Peluquería" → null
- rutaDeServicio: "Rabia" → Patitas › Vacunas › Rabia, "Gata" → **Patitas › Cirugías › Esterilización › Gata**, "Cardiología" → Patitas › Consultas › Especializada › Cardiología, "Peluquería" → **null**
- precioPaquete: Vacunas → $117.000, Especializada → $216.000, **Cirugías → $702.000** (suma $780.000), categoría vacía → 0
- serviciosEnRango(80.000, 150.000) → **Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina** (5). Entre 300.000 y 400.000 solo sale Perra, que está en el nivel más profundo.

Para comprobar que buscarServicio para apenas lo encuentra le paso un contador opcional de categorías visitadas: buscando "Consulta general" visita 2 (Patitas y Consultas) y no sigue con Especializada, Cirugías ni Vacunas. Buscando algo que no existe visita las 7.

### El error del descuento repetido
Si el `× 0.9` se pone dentro de la función recursiva, cada categoría le aplica el descuento a lo que devolvieron sus hijas, que ya venía con descuento:

```
Esterilización:   (280.000 + 350.000) × 0.9 = 567.000
Limpieza dental:  150.000 × 0.9             = 135.000
Cirugías:         (0 + 567.000 + 135.000) × 0.9 = 631.800   ✗
Correcto:         780.000 × 0.9             = 702.000       ✓
```

Los servicios de Esterilización terminan con 0.9 × 0.9 = 0.81, o sea un 19% de descuento en vez del 10%. Mientras más profunda la categoría más descuento le cae. Con el catálogo completo (Patitas) da $970.380 en vez de $1.170.000, la clínica perdería casi $200.000 en un paquete. Por eso separé la suma recursiva (`sumarServicios`) del descuento (`precioPaquete`), que se aplica una sola vez al final.

## Reto 11 — El historial, de forma recursiva

La idea: una lista es un nodo seguido de otra lista más pequeña (la que empieza en `nodo.siguiente`), y la lista vacía es `null`. Cada método usa una función auxiliar que recibe un nodo:

| método | caso base | caso recursivo |
|---|---|---|
| tamanioRecursivo | nodo null → 0 | 1 + contar(nodo.siguiente) |
| costoTotalRecursivo | nodo null → 0 | nodo.dato.costo + sumar(nodo.siguiente) |
| buscarRecursivo(cond) | nodo null → null; cumple → nodo.dato | buscarDesde(nodo.siguiente) |
| imprimirAlReves | nodo null → no hace nada | primero desde(nodo.siguiente), después imprime nodo.dato |

Para comparar agregué las iterativas `tamanioIterativo()` (cuenta caminando, sin usar `this.tamanio`) y `costoTotal()`. `buscar` ya era iterativa.

`node pruebas/recursion.js`: con los historiales de Lola, Toby y Mía las recursivas dan lo mismo que las iterativas (tamaño, costo y 4 búsquedas distintas en cada una, incluida una que no encuentra nada). Todo OK.

### imprimirAlReves
Imprime Toby así: 05/04 Vacunación, 12/01 Radiografía, 10/01 Consulta. No uso arreglos ni pilas. La función primero se llama con el siguiente y **después** imprime el suyo. Entonces baja hasta el final sin imprimir nada:

```
desde(Consulta)            espera
  desde(Radiografía)       espera
    desde(Vacunación)      espera
      desde(null)          caso base, vuelve
    imprime Vacunación     ← la última llamada es la primera en terminar
  imprime Radiografía
imprime Consulta
```

Cada llamada que espera queda guardada en la pila de llamadas con su nodo. Como la pila es LIFO, se terminan en orden contrario a como empezaron, y eso es justo el orden inverso. La pila del reto 7 la está haciendo JavaScript por mí.

### 100.000 atenciones
`tamanioIterativo()` → 100000 sin problema.
`tamanioRecursivo()` → **RangeError: Maximum call stack size exceeded**.

Cada llamada recursiva ocupa un espacio en la pila de llamadas hasta que llega al null, y para 100.000 nodos son 100.000 llamadas abiertas a la vez. O sea la recursión usa memoria O(n), y la pila de llamadas tiene un tamaño fijo y pequeño. Probé dónde se rompe y en este equipo aguanta más o menos hasta **10.800 nodos**. La iterativa usa una sola variable `actual`, memoria O(1), y no tiene límite.

### Comparación

| operación | iterativa tiempo | iterativa memoria | recursiva tiempo | recursiva memoria |
|---|---|---|---|---|
| tamaño | O(n) (o O(1) con el contador `tamanio`) | O(1) | O(n) | O(n) pila de llamadas |
| costo total | O(n) | O(1) | O(n) | O(n) |
| buscar | O(n) | O(1) | O(n) | O(n) en el peor caso (hasta encontrarlo) |
| imprimir al revés | O(n) | O(n) (necesita una pila o arreglo auxiliar) | O(n) | O(n) |

### Qué dejo como oficial
- **tamaño:** ni una ni otra, el oficial es `obtenerTamanio()` con el contador, que es O(1). Si hace falta contar caminando, la iterativa.
- **costo total y buscar:** la iterativa. Hace lo mismo en el mismo tiempo, pero sin riesgo de romperse con historiales grandes (la clínica va a ir sumando atenciones años y años) y sin gastar memoria de más.
- **imprimir al revés:** la recursiva. Al revés no se puede ir en una lista simple sin guardar los nodos en algún lado, así que la iterativa también gasta O(n) con una pila. La recursiva es más corta y se entiende mejor. El historial de una mascota no va a tener 10.000 atenciones, pero dejo anotado ese límite.

## Reto 12 — Patitas v1.0

- `demo.js` en la raíz con 5 secciones: catálogo, mañana del sábado, correcciones con deshacer y rehacer, historiales finales y búsqueda de un servicio con ruta y paquete. Corre sin errores.
- Reorganicé `src/` en `estructuras/` (Nodo, ListaEnlazada, Cola, Pila), `dominio/` (RegistroClinico, Recepcion, Editor, catalogo) y `datos/` (atenciones, llegadas del sábado y la carga). Tocó arreglar los `require` de todos los archivos, y después volví a correr todas las pruebas.
- `pruebas/todo.js` revisa un caso normal y al menos un caso borde de cada estructura y dice OK o FALLA. Todo OK.
- El README ahora es la documentación del producto, con la tabla de complejidades.

## Resumen de la semana

| reto | qué construí | estructura que elegí y por qué |
|---|---|---|
| 1 | Nodo y el historial de Lola enlazado a mano | nodo: es la pieza mínima, y perder un enlace mostró por qué hay que cuidar las referencias |
| 2 | ListaEnlazada con cabeza, cola y tamaño | lista con referencia a la cola: agregar al final en O(1) sin importar el tamaño del historial |
| 3 | buscar, insertar después y eliminar | recorrido con anterior/actual para no dejar la cadena cortada; cuidar cabeza, cola y tamaño |
| 4 | RegistroClinico y reporte v0.1 | Map nombre → lista: encontrar el historial de una mascota de una vez |
| 5 | Cola de turnos | cola con nodos: desencolar en O(1); el arreglo con shift fue unas 15 veces más lento con 100.000 |
| 6 | Recepción con urgencias y simulación | dos colas: la prioridad la da el orden en que las reviso y el orden de llegada lo da cada cola |
| 7 | Pila y Editor con deshacer/rehacer | dos pilas: la última acción es la primera que se deshace (LIFO) |
| 8 | Simulación completa v0.2 | juntar todo: la recepción entrega las atenciones al editor y el editor las guarda en los historiales |
| 9 | Catálogo recursivo | recursión: las subcategorías tienen la misma forma que la categoría, sirve para cualquier profundidad |
| 10 | Búsquedas, rutas y paquetes | recursión con retorno temprano; separar la suma recursiva del descuento para aplicarlo una vez |
| 11 | Lista recursiva y su costo | dejé las iterativas como oficiales porque la recursiva se desborda con ~10.800 nodos; la recursiva solo para imprimir al revés |
| 12 | Demo, pruebas finales y documentación v1.0 | organizar por carpetas: estructuras genéricas por un lado y lo de la clínica por otro |

Lo que me quedó: casi todo sale del mismo `Nodo`. Lo que cambia entre lista, cola y pila es por dónde se entra y por dónde se sale, y eso es lo que define para qué sirve cada una.
