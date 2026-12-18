// Cola con nodos vs arreglo con push/shift, 100.000 turnos
const Cola = require("../src/estructuras/Cola");
const N = 100000;
const turno = (i) => ({ mascota: `M${i}`, tutor: `T${i}`, horaLlegada: i, motivo: "consulta" });

function conCola() {
    const cola = new Cola();
    for (let i = 0; i < N; i++) cola.encolar(turno(i));
    while (!cola.estaVacia()) cola.desencolar();
}

function conArreglo() {
    const arr = [];
    for (let i = 0; i < N; i++) arr.push(turno(i));
    while (arr.length > 0) arr.shift();
}

// las dos versiones dan el mismo orden
const c = new Cola();
const a = [];
for (let i = 0; i < 1000; i++) { c.encolar(i); a.push(i); }
let igual = true;
while (!c.estaVacia()) if (c.desencolar() !== a.shift()) igual = false;
console.log(igual ? "OK mismo orden" : "DIFERENTE");

console.time("Cola (nodos)");
conCola();
console.timeEnd("Cola (nodos)");
console.time("Arreglo push/shift");
conArreglo();
console.timeEnd("Arreglo push/shift");
