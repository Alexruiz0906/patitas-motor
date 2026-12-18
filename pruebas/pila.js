const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");
const cargarRegistro = require("../src/datos/cargar");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const { revisar, terminar } = require("./ayuda");

// --- Pila ---
const p = new Pila();
revisar("pila nueva vacía", p.estaVacia() && p.tamanio() === 0 && p.verTope() === null);
revisar("desapilar vacía → null sin error", p.desapilar() === null && p.tamanio() === 0);
p.apilar(1); p.apilar(2); p.apilar(3);
revisar("verTope muestra el último sin sacarlo", p.verTope() === 3 && p.tamanio() === 3);
revisar("sale al revés de como entró (LIFO)", [p.desapilar(), p.desapilar(), p.desapilar()].join() === "3,2,1" && p.estaVacia());

// --- Editor: secuencia del reto ---
const registro = new RegistroClinico();
const editor = new Editor(registro);
const A = { fecha: "01/06", motivo: "A - Consulta general", costo: 60000 };
const B = { fecha: "02/06", motivo: "B - Vacuna rabia", costo: 45000 };
const C = { fecha: "03/06", motivo: "C - Control", costo: 40000 };
const letra = (x) => x.motivo[0];
const accionTxt = (a) => (a.tipo === "agregar" ? "+" : "-") + letra(a.dato);

const estado = () => ({
    historial: registro.obtenerHistorial("Simón") ? registro.obtenerHistorial("Simón").aArreglo().map(letra).join(" ") || "(vacío)" : "(vacío)",
    deshacer: editor.pilaDeshacer.aArreglo().map(accionTxt).reverse().join(" ") || "-",
    rehacer: editor.pilaRehacer.aArreglo().map(accionTxt).reverse().join(" ") || "-",
});

const pasos = [
    ["agregar A", () => editor.agregar("Simón", A), "A"],
    ["agregar B", () => editor.agregar("Simón", B), "A B"],
    ["eliminar A", () => editor.eliminar("Simón", (d) => d === A), "B"],
    ["deshacer", () => editor.deshacer(), "A B"],
    ["deshacer", () => editor.deshacer(), "A"],
    ["rehacer", () => editor.rehacer(), "A B"],
    ["agregar C", () => editor.agregar("Simón", C), "A B C"],
    ["rehacer", () => editor.rehacer(), "A B C"],
];
const traza = [];
pasos.forEach(([nombre, fn, esperado], i) => {
    const r = fn();
    const e = estado();
    traza.push({ paso: `${i + 1}. ${nombre}`, ...e });
    revisar(`paso ${i + 1} (${nombre}) → historial [${e.historial}]`, e.historial === esperado);
    if (i === 7) revisar("el último rehacer no hace nada (devuelve null)", r === null);
});
console.table(traza);

// deshacer/rehacer con pilas vacías
const otro = new Editor(new RegistroClinico());
revisar("deshacer sin acciones → null sin error", otro.deshacer() === null);
revisar("rehacer sin acciones → null sin error", otro.rehacer() === null);

// deshacer un eliminar del medio devuelve la atención a su lugar
const reg = cargarRegistro();
const ed = new Editor(reg);
ed.eliminar("Lola", (a) => a.motivo === "Control de peso");
const sinControl = reg.obtenerHistorial("Lola").aArreglo().map((a) => a.fecha).join(" ");
ed.deshacer();
const restaurado = reg.obtenerHistorial("Lola").aArreglo().map((a) => a.fecha).join(" ");
revisar("deshacer eliminar del medio lo deja en su posición", sinControl === "02/02 20/05" && restaurado === "02/02 15/03 20/05" && reg.obtenerHistorial("Lola").tamanio === 3);
revisar("eliminar algo que no existe → null y no se guarda acción", ed.eliminar("Lola", () => false) === null && ed.pilaDeshacer.tamanio() === 0);

terminar();
