// Historial de Lola (gata, 4 años) enlazado a mano
const Nodo = require("../src/estructuras/Nodo");

const vacunacion = new Nodo({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
const controlPeso = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const limpieza = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

// enlazo en orden de fecha
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpieza;
const cabeza = vacunacion;

const pesos = (n) => "$" + n.toLocaleString("es-CO");

console.log("Historial de Lola:");
let actual = cabeza;
while (actual !== null) {
    const a = actual.dato;
    console.log(`  ${a.fecha} - ${a.motivo} - ${a.veterinario} - ${pesos(a.costo)}`);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log("Costo total:", pesos(total));

// Pierdo el enlace del primero a propósito
const guardado = cabeza.siguiente;
cabeza.siguiente = null;
let contados = 0;
actual = cabeza;
while (actual !== null) {
    contados++;
    actual = actual.siguiente;
}
console.log(`\nCon cabeza.siguiente = null el recorrido solo ve ${contados} atención(es)`);
cabeza.siguiente = guardado; // lo vuelvo a enlazar
