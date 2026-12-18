const ListaEnlazada = require("../estructuras/ListaEnlazada");

// Un historial (lista enlazada) por mascota
class RegistroClinico {
    constructor() {
        this.historiales = new Map(); // nombre -> ListaEnlazada
    }

    // O(1): buscar en el Map y agregar al final de la lista
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    mascotas() {
        return [...this.historiales.keys()];
    }

    // O(n) sobre el historial
    costoTotal(mascota) {
        const historial = this.obtenerHistorial(mascota);
        if (historial === null) return 0;
        let total = 0;
        historial.recorrer((a) => (total += a.costo));
        return total;
    }
}

module.exports = RegistroClinico;
