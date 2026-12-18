const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const cargarRegistro = require("../src/datos/cargar");
const { revisar, terminar } = require("./ayuda");

const registro = cargarRegistro();
for (const mascota of registro.mascotas()) {
    const h = registro.obtenerHistorial(mascota);
    revisar(`${mascota}: tamaño recursivo = iterativo (${h.tamanioRecursivo()})`, h.tamanioRecursivo() === h.tamanioIterativo() && h.tamanioRecursivo() === h.tamanio);
    revisar(`${mascota}: costo recursivo = iterativo ($${h.costoTotalRecursivo()})`, h.costoTotalRecursivo() === h.costoTotal());
    for (const cond of [(a) => a.motivo.includes("Vacuna"), (a) => a.costo === 0, (a) => a.veterinario === "Dr. Gómez", () => false]) {
        revisar(`${mascota}: buscarRecursivo = buscar`, h.buscarRecursivo(cond) === h.buscar(cond));
    }
    const alReves = [];
    h.imprimirAlReves((a) => alReves.push(a));
    revisar(`${mascota}: imprimirAlReves da el orden inverso`, JSON.stringify(alReves) === JSON.stringify(h.aArreglo().reverse()));
}
const vacia = new ListaEnlazada();
revisar("lista vacía: tamaño 0, costo 0, buscar null", vacia.tamanioRecursivo() === 0 && vacia.costoTotalRecursivo() === 0 && vacia.buscarRecursivo(() => true) === null);

console.log("\nHistorial de Toby, del más reciente al más antiguo:");
registro.obtenerHistorial("Toby").imprimirAlReves((a) => console.log(`  ${a.fecha} ${a.motivo}`));

// lista grande
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) grande.agregarAlFinal({ fecha: "01/01", motivo: "Atención " + i, costo: 1000 });
console.log("\nLista de 100.000 atenciones");
console.log("  tamanioIterativo:", grande.tamanioIterativo());
try {
    console.log("  tamanioRecursivo:", grande.tamanioRecursivo());
} catch (e) {
    console.log(`  tamanioRecursivo: ${e.name}: ${e.message}`);
}

// ¿hasta cuántos nodos aguanta la recursiva?
let ok = 0;
let falla = 100000;
const listaDe = (n) => {
    const l = new ListaEnlazada();
    for (let i = 0; i < n; i++) l.agregarAlFinal({ costo: 1 });
    return l;
};
while (falla - ok > 100) {
    const medio = Math.floor((ok + falla) / 2);
    try {
        listaDe(medio).tamanioRecursivo();
        ok = medio;
    } catch {
        falla = medio;
    }
}
console.log(`  la recursiva aguanta hasta unos ${ok.toLocaleString("es-CO")} nodos en este equipo`);

terminar();
