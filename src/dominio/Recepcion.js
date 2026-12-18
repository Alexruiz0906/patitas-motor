const Cola = require("../estructuras/Cola");

// Dos colas: urgencias primero, y dentro de cada una por orden de llegada
class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    // O(1)
    registrarLlegada(turno) {
        if (turno.tipo === "urgencia") this.urgencias.encolar(turno);
        else this.generales.encolar(turno);
    }

    // O(1). Devuelve null si no hay nadie esperando.
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) return this.urgencias.desencolar();
        if (!this.generales.estaVacia()) return this.generales.desencolar();
        return null;
    }

    hayEsperando() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }

    enEspera() {
        return this.urgencias.tamanio() + this.generales.tamanio();
    }
}

module.exports = Recepcion;
