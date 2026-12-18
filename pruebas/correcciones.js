const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { revisar, estadoValido, terminar } = require("./ayuda");

const crear = (...datos) => {
    const l = new ListaEnlazada();
    datos.forEach((d) => l.agregarAlFinal(d));
    return l;
};
const es = (x) => (d) => d === x;

// buscar
let l = crear("A", "B", "C", "B");
revisar("buscar encuentra el primero que cumple", l.buscar((d) => d === "B") === "B");
revisar("buscar algo que no existe → null", l.buscar(es("Z")) === null);
revisar("buscar en lista vacía → null", crear().buscar(es("A")) === null);

// casos borde de eliminar
l = crear();
revisar("eliminar en lista vacía → null y sigue vacía", l.eliminar(es("A")) === null && estadoValido(l, []));

l = crear("A");
revisar("eliminar el único nodo → cabeza y cola null", l.eliminar(es("A")) === "A" && estadoValido(l, []));

l = crear("A", "B", "C");
revisar("eliminar la cabeza → [B, C]", l.eliminar(es("A")) === "A" && estadoValido(l, ["B", "C"]));

l = crear("A", "B", "C");
revisar("eliminar la cola → [A, B], nueva cola con siguiente null", l.eliminar(es("C")) === "C" && estadoValido(l, ["A", "B"]) && l.cola.dato === "B" && l.cola.siguiente === null);

l = crear("A", "B", "C");
revisar("eliminar uno del medio → [A, C]", l.eliminar(es("B")) === "B" && estadoValido(l, ["A", "C"]));

l = crear("A", "B", "C");
revisar("eliminar algo que no existe → null y no cambia", l.eliminar(es("Z")) === null && estadoValido(l, ["A", "B", "C"]));

// insertar después
l = crear("A", "B");
l.insertarDespuesDe(es("B"), "C");
revisar("insertar después de la cola → [A, B, C] y cola = C", estadoValido(l, ["A", "B", "C"]) && l.cola.dato === "C");

l = crear("A", "C");
l.insertarDespuesDe(es("A"), "B");
revisar("insertar en medio → [A, B, C]", estadoValido(l, ["A", "B", "C"]));

l = crear("A", "B");
revisar("insertar después de algo que no existe → no cambia", l.insertarDespuesDe(es("Z"), "X") === false && estadoValido(l, ["A", "B"]));

// después de eliminar la cola, agregar al final debe seguir funcionando
l = crear("A", "B", "C");
l.eliminar(es("C"));
l.agregarAlFinal("D");
revisar("eliminar cola y luego agregar al final → [A, B, D]", estadoValido(l, ["A", "B", "D"]));

// caso real: Lola tiene la vacunación duplicada y falta una atención
const lola = new ListaEnlazada();
lola.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación anual" });
lola.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación anual" });
lola.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental" });
lola.eliminar((a) => a.motivo === "Vacunación anual");
lola.insertarDespuesDe((a) => a.fecha === "02/02", { fecha: "15/03", motivo: "Control de peso" });
revisar("historial de Lola corregido", lola.aArreglo().map((a) => a.fecha).join(" ") === "02/02 15/03 20/05" && lola.tamanio === 3);

terminar();
