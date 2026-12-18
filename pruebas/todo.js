// Pruebas finales: un caso normal y al menos un caso borde de cada estructura
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const cat = require("../src/dominio/catalogo");
const cargarRegistro = require("../src/datos/cargar");
const { simular } = require("../src/simulacion");
const llegadas = require("../src/datos/manana");
const { revisar, estadoValido, terminar } = require("./ayuda");

const lista = (...d) => {
    const l = new ListaEnlazada();
    d.forEach((x) => l.agregarAlFinal(x));
    return l;
};

console.log("--- Nodo ---");
const n1 = new Nodo("a");
const n2 = new Nodo("b");
n1.siguiente = n2;
revisar("normal: un nodo apunta al siguiente", n1.siguiente.dato === "b");
revisar("borde: un nodo nuevo tiene siguiente null", n2.siguiente === null);

console.log("--- ListaEnlazada ---");
let l = lista("A", "B");
l.agregarAlInicio("0");
revisar("normal: agregar al inicio y al final", estadoValido(l, ["0", "A", "B"]));
revisar("normal: buscar", l.buscar((x) => x === "A") === "A");
l = lista("A", "B", "C");
l.eliminar((x) => x === "C");
revisar("borde: eliminar la cola deja la nueva cola con siguiente null", estadoValido(l, ["A", "B"]));
l = lista("A");
revisar("borde: eliminar el único nodo deja la lista vacía", l.eliminar((x) => x === "A") === "A" && estadoValido(l, []));
revisar("borde: eliminar en lista vacía → null", new ListaEnlazada().eliminar(() => true) === null);
l = lista("A", "B");
l.insertarDespuesDe((x) => x === "B", "C");
revisar("borde: insertar después de la cola actualiza la cola", estadoValido(l, ["A", "B", "C"]));
const reg0 = cargarRegistro();
const toby = reg0.obtenerHistorial("Toby");
revisar("normal: versiones recursivas = iterativas", toby.tamanioRecursivo() === 3 && toby.costoTotalRecursivo() === toby.costoTotal() && toby.buscarRecursivo((a) => a.costo > 100000) === toby.buscar((a) => a.costo > 100000));
let grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) grande.agregarAlFinal({ costo: 1 });
let desborda = false;
try { grande.tamanioRecursivo(); } catch (e) { desborda = e instanceof RangeError; }
revisar("borde: recursiva con 100.000 nodos desborda la pila, la iterativa no", desborda && grande.tamanioIterativo() === 100000);

console.log("--- Cola ---");
const c = new Cola();
["Lola", "Toby", "Mía"].forEach((m) => c.encolar(m));
revisar("normal: FIFO", [c.desencolar(), c.desencolar(), c.desencolar()].join() === "Lola,Toby,Mía");
revisar("borde: desencolar vacía → null y frente/final null", c.desencolar() === null && c.frente === null && c.final === null && c.tamanio() === 0);

console.log("--- Pila ---");
const p = new Pila();
[1, 2, 3].forEach((x) => p.apilar(x));
revisar("normal: LIFO", [p.desapilar(), p.desapilar(), p.desapilar()].join() === "3,2,1");
revisar("borde: desapilar vacía → null", p.desapilar() === null && p.verTope() === null && p.estaVacia());

console.log("--- RegistroClinico ---");
const reg = cargarRegistro();
revisar("normal: totales Lola 275.000, Toby 265.000, Mía 280.000", reg.costoTotal("Lola") === 275000 && reg.costoTotal("Toby") === 265000 && reg.costoTotal("Mía") === 280000);
revisar("borde: mascota sin historial → null y costo 0", reg.obtenerHistorial("Firulais") === null && reg.costoTotal("Firulais") === 0);

console.log("--- Recepcion ---");
const r = new Recepcion();
r.registrarLlegada({ mascota: "G1", tipo: "general" });
r.registrarLlegada({ mascota: "U1", tipo: "urgencia" });
r.registrarLlegada({ mascota: "G2", tipo: "general" });
revisar("normal: urgencias primero y luego generales en orden", [r.llamarSiguiente(), r.llamarSiguiente(), r.llamarSiguiente()].map((t) => t.mascota).join() === "U1,G1,G2");
revisar("borde: llamar con la sala vacía → null", r.llamarSiguiente() === null);
const { atendidos } = simular(llegadas);
revisar("normal: simulación del sábado en el orden calculado a mano", atendidos.map((a) => a.mascota).join() === "Toby,Luna,Kira,Rocky,Max,Simón,Nala");
revisar("borde: nadie se atiende antes de llegar", atendidos.every((a) => a.inicio >= a.horaLlegada));

console.log("--- Editor ---");
const ed = new Editor(new RegistroClinico());
const A = { motivo: "A" }, B = { motivo: "B" }, C = { motivo: "C" };
ed.agregar("X", A); ed.agregar("X", B); ed.eliminar("X", (a) => a === A);
ed.deshacer(); ed.deshacer(); ed.rehacer(); ed.agregar("X", C);
revisar("normal: secuencia deshacer/rehacer deja [A, B, C]", ed.registro.obtenerHistorial("X").aArreglo().map((a) => a.motivo).join("") === "ABC");
revisar("borde: rehacer después de una acción nueva no hace nada", ed.rehacer() === null);
revisar("borde: deshacer/rehacer sin acciones → null", new Editor(new RegistroClinico()).deshacer() === null && new Editor(new RegistroClinico()).rehacer() === null);

console.log("--- Catálogo ---");
revisar("normal: 9 servicios, 3 niveles", cat.contarServicios(cat.catalogo) === 9 && cat.profundidad(cat.catalogo) === 3);
revisar("normal: ruta de Gata", cat.rutaDeServicio(cat.catalogo, "Gata").join(">") === "Patitas>Cirugías>Esterilización>Gata");
revisar("normal: paquete Cirugías 702.000", cat.precioPaquete(cat.buscarCategoria(cat.catalogo, "Cirugías")) === 702000);
revisar("normal: 5 servicios entre 80.000 y 150.000", cat.serviciosEnRango(cat.catalogo, 80000, 150000).length === 5);
revisar("borde: servicio que no existe → null", cat.buscarServicio(cat.catalogo, "Peluquería") === null && cat.rutaDeServicio(cat.catalogo, "Peluquería") === null);
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
revisar("borde: categoría vacía → 0 servicios, paquete 0, profundidad 1", cat.contarServicios(vacia) === 0 && cat.precioPaquete(vacia) === 0 && cat.profundidad(vacia) === 1);

terminar();
