const cargarRegistro = require("./datos/cargar");
const atenciones = require("./datos/atenciones");

const pesos = (n) => "$" + n.toLocaleString("es-CO");
const especie = (mascota) => atenciones.find((a) => a.mascota === mascota).especie;

function imprimirHistoriales(registro, especies = {}) {
    for (const mascota of registro.mascotas()) {
        const historial = registro.obtenerHistorial(mascota);
        const tipo = especies[mascota] ? ` (${especies[mascota]})` : "";
        console.log(`\n${mascota}${tipo}`);
        historial.recorrer((a) => {
            console.log(`  ${a.fecha.padEnd(6)}  ${a.motivo.padEnd(24)} ${a.veterinario.padEnd(10)} ${pesos(a.costo).padStart(9)}`);
        });
        const vacuna = historial.buscarUltimo((a) => a.motivo.toLowerCase().includes("vacuna"));
        console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
        console.log(`  Costo total: ${pesos(registro.costoTotal(mascota))}`);
        console.log(`  Última vacunación: ${vacuna ? vacuna.fecha : "sin registro"}`);
    }
}

module.exports = { imprimirHistoriales, pesos };

if (require.main === module) {
    const registro = cargarRegistro();
    const especies = {};
    for (const m of registro.mascotas()) especies[m] = especie(m);
    console.log("=== Patitas · Historiales clínicos v0.1 ===");
    imprimirHistoriales(registro, especies);
}
