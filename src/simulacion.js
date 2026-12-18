// Simulación de la mañana: un consultorio, 20 minutos por atención
const Recepcion = require("./Recepcion");
const llegadas = require("./manana");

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

if (require.main === module) {
    console.log("=== Patitas · Mañana del sábado ===");
    const { atendidos } = simular(llegadas);
    imprimirAtencion(atendidos);

    // comparo con el cálculo a mano de la bitácora
    const esperado = "Toby 8:00, Luna 8:20, Kira 8:40, Rocky 9:00, Max 9:20, Simón 9:40, Nala 10:00";
    const obtenido = atendidos.map((a) => `${a.mascota} ${hora(a.inicio)}`).join(", ");
    console.log(obtenido === esperado ? "OK coincide con el cálculo manual" : `NO coincide:\n  esperado: ${esperado}\n  obtenido: ${obtenido}`);
}
