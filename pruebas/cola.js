const Cola = require("../src/estructuras/Cola");
const { revisar, terminar } = require("./ayuda");

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Control de peso" },
    { mascota: "Toby", tutor: "Carlos", horaLlegada: "8:05", motivo: "Vacunación" },
    { mascota: "Mía", tutor: "Sofía", horaLlegada: "8:15", motivo: "Control posquirúrgico" },
    { mascota: "Max", tutor: "Julián", horaLlegada: "8:20", motivo: "Revisión de piel" },
    { mascota: "Kira", tutor: "Laura", horaLlegada: "8:30", motivo: "Corte de uñas" },
];

const cola = new Cola();
revisar("cola nueva vacía", cola.estaVacia() && cola.tamanio() === 0 && cola.verFrente() === null);
revisar("desencolar vacía → null sin error", cola.desencolar() === null && cola.frente === null && cola.final === null && cola.tamanio() === 0);

turnos.forEach((t) => cola.encolar(t));
revisar("5 turnos en la cola", cola.tamanio() === 5);
revisar("verFrente muestra a Lola sin sacarla", cola.verFrente().mascota === "Lola" && cola.tamanio() === 5);

const orden = [];
while (!cola.estaVacia()) orden.push(cola.desencolar().mascota);
console.log("  orden de salida:", orden.join(", "));
revisar("salen en el orden en que llegaron", orden.join() === "Lola,Toby,Mía,Max,Kira");
revisar("al quedar vacía frente y final son null", cola.frente === null && cola.final === null && cola.tamanio() === 0);
revisar("desencolar otra vez → null", cola.desencolar() === null);

cola.encolar(turnos[0]);
revisar("se puede volver a usar después de vaciarla", cola.verFrente().mascota === "Lola" && cola.frente === cola.final);

terminar();
