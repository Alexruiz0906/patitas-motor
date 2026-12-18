const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { revisar, estadoValido, terminar } = require("./ayuda");

const crear = (...datos) => {
    const l = new ListaEnlazada();
    datos.forEach((d) => l.agregarAlFinal(d));
    return l;
};

// agregar al final
let l = crear();
l.agregarAlFinal("A");
revisar("final en lista vacía → [A], cabeza = cola", estadoValido(l, ["A"]) && l.cabeza === l.cola);

l = crear("A");
l.agregarAlFinal("B");
revisar("final con un nodo → [A, B]", estadoValido(l, ["A", "B"]));

l = crear("A", "B", "C");
l.agregarAlFinal("D");
revisar("final con varios → [A, B, C, D]", estadoValido(l, ["A", "B", "C", "D"]));

// agregar al inicio
l = crear();
l.agregarAlInicio("A");
revisar("inicio en lista vacía → [A], cabeza = cola", estadoValido(l, ["A"]) && l.cabeza === l.cola);

l = crear("B");
l.agregarAlInicio("A");
revisar("inicio con un nodo → [A, B]", estadoValido(l, ["A", "B"]));

l = crear("B", "C", "D");
l.agregarAlInicio("A");
revisar("inicio con varios → [A, B, C, D]", estadoValido(l, ["A", "B", "C", "D"]));

// otros métodos
l = crear();
revisar("lista nueva está vacía y tamaño 0", l.estaVacia() && l.obtenerTamanio() === 0 && l.aArreglo().length === 0);
l.agregarAlFinal("B");
l.agregarAlInicio("A");
l.agregarAlFinal("C");
const vistos = [];
l.recorrer((d) => vistos.push(d.toLowerCase()));
revisar("recorrer llama el callback en orden", vistos.join("") === "abc");
revisar("mezclando inicio y final → [A, B, C]", estadoValido(l, ["A", "B", "C"]) && !l.estaVacia() && l.obtenerTamanio() === 3);

terminar();
