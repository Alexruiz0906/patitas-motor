// Simulación de la mañana: un consultorio, 20 minutos por atención
const Recepcion = require("./dominio/Recepcion");
const llegadas = require("./datos/manana");

const DURACION = 20;
const INICIO_DIA = 8 * 60; // 8:00 en minutos

const hora = (min) => {
    const total = INICIO_DIA + min;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

// Recorre el tiempo minuto a minuto. alAtender(turno, inicio) se llama con cada atención.
function simular(llegadas, alAtender = () => {}) {
    const recepcion = new Recepcion();
    const pendientes = [...llegadas].sort((a, b) => a.horaLlegada - b.horaLlegada);
    const atendidos = [];
    let siguienteLlegada = 0;
    let libreEn = 0; // minuto en que el consultorio queda libre

    for (let t = 0; siguienteLlegada < pendientes.length || recepcion.hayEsperando(); t++) {
        // primero registro a los que llegan en este minuto
        while (siguienteLlegada < pendientes.length && pendientes[siguienteLlegada].horaLlegada === t) {
            recepcion.registrarLlegada(pendientes[siguienteLlegada]);
            siguienteLlegada++;
        }
        // si el consultorio está libre, llamo al siguiente
        if (t >= libreEn && recepcion.hayEsperando()) {
            const turno = recepcion.llamarSiguiente();
            const registro = { ...turno, inicio: t, espera: t - turno.horaLlegada };
            atendidos.push(registro);
            alAtender(registro);
            libreEn = t + DURACION;
        }
    }
    return { atendidos, recepcion };
}

function promedio(atendidos, tipo) {
    let suma = 0;
    let n = 0;
    for (const a of atendidos) {
        if (a.tipo === tipo) {
            suma += a.espera;
            n++;
        }
    }
    return n === 0 ? 0 : suma / n;
}

function imprimirAtencion(atendidos) {
    console.table(
        atendidos.map((a, i) => ({
            "#": i + 1,
            Mascota: a.mascota,
            Tipo: a.tipo,
            Llegada: hora(a.horaLlegada),
            Atención: hora(a.inicio),
            "Espera (min)": a.espera,
        }))
    );
    console.log(`Espera promedio urgencias: ${promedio(atendidos, "urgencia").toFixed(2)} min`);
    console.log(`Espera promedio generales: ${promedio(atendidos, "general").toFixed(2)} min`);
}

module.exports = { simular, promedio, imprimirAtencion, hora, DURACION };

// Si la sala está vacía muestra un mensaje en vez de fallar
function llamarConValidacion(recepcion) {
    const turno = recepcion.llamarSiguiente();
    if (turno === null) console.log("  No hay mascotas esperando en la sala.");
    return turno;
}

// Mañana completa: cada atención queda en el historial a través del Editor.
// Con la atención de Kira la recepcionista se equivoca de mascota y lo corrige con deshacer.
// log recibe los mensajes de las correcciones (por defecto console.log)
function mananaCompleta(editor, log = console.log) {
    const { tarifas } = llegadas;
    const resultado = simular(llegadas, (turno) => {
        const atencion = {
            fecha: "sábado",
            hora: hora(turno.inicio),
            motivo: turno.motivo,
            veterinario: "Dr. Gómez",
            costo: tarifas[turno.motivo],
        };
        if (turno.mascota === "Kira") {
            editor.agregar("Luna", atencion); // error: la mascota equivocada
            log(`  ${atencion.hora} se registró "${atencion.motivo}" en Luna, pero era de Kira`);
            const ultima = editor.pilaDeshacer.verTope();
            if (ultima.mascota !== turno.mascota) {
                editor.deshacer();
                log(`  ${atencion.hora} deshacer → se quitó de Luna`);
                editor.agregar(turno.mascota, atencion);
                log(`  ${atencion.hora} se registró bien en Kira`);
            }
        } else {
            editor.agregar(turno.mascota, atencion);
        }
    });
    return resultado;
}

module.exports.llamarConValidacion = llamarConValidacion;
module.exports.mananaCompleta = mananaCompleta;

if (require.main === module) {
    const cargarRegistro = require("./datos/cargar");
    const Editor = require("./dominio/Editor");
    const { imprimirHistoriales } = require("./reporte");

    const registro = cargarRegistro();
    const editor = new Editor(registro);

    console.log("=== Patitas · Mañana del sábado v0.2 ===");
    console.log("\nCorrecciones de la recepcionista:");
    const { atendidos, recepcion } = mananaCompleta(editor);

    console.log("\nReporte de atención:");
    imprimirAtencion(atendidos);

    // comparo con el cálculo a mano de la bitácora
    const esperado = "Toby 8:00, Luna 8:20, Kira 8:40, Rocky 9:00, Max 9:20, Simón 9:40, Nala 10:00";
    const obtenido = atendidos.map((a) => `${a.mascota} ${hora(a.inicio)}`).join(", ");
    console.log(obtenido === esperado ? "OK coincide con el cálculo manual" : `NO coincide:\n  esperado: ${esperado}\n  obtenido: ${obtenido}`);

    console.log("\nAl final de la mañana alguien llama al siguiente:");
    llamarConValidacion(recepcion);

    console.log("\nHistoriales de las mascotas atendidas:");
    const atendidas = new RegistroVista(registro, atendidos.map((a) => a.mascota));
    imprimirHistoriales(atendidas);
    console.log(`\nLuna tiene ${registro.obtenerHistorial("Luna").tamanio} atención(es) (la de Kira se quitó con deshacer)`);
}

// Muestra solo algunas mascotas del registro, en el orden en que se atendieron
function RegistroVista(registro, nombres) {
    return {
        mascotas: () => nombres,
        obtenerHistorial: (m) => registro.obtenerHistorial(m),
        costoTotal: (m) => registro.costoTotal(m),
    };
}
